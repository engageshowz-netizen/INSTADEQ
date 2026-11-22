'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Bot,
  Send,
  RotateCcw,
  Copy,
  Check,
  Edit3,
  RefreshCw,
  Languages
} from 'lucide-react';
import { generateAITextPlan } from '@/lib/data/aiTextCurator';

interface ChatMessage {
  id: string;
  role: 'agent' | 'user';
  text: string;
  timestamp: string;
}

interface EventAgentChatbotProps {
  occasion: string;
  guestCount: string;
  locality?: string;
  venueStatus?: 'have_venue' | 'need_venue';
  requirementsText: string;
  onChangeText: (newText: string) => void;
}

const QUICK_PROMPTS_EN = [
  'Add 2 bouncers & entry security',
  '100% Pure Veg / Jain',
  'Add Live Chaat Counter',
  'No Food (Decor & Sound Only)',
  'Keep budget under ₹25,000',
  'Grand Luxury VIP Setup',
];

const QUICK_PROMPTS_HINGLISH = [
  '2 Bouncers add karo',
  '100% Pure Veg khana',
  'Live Chaat counter chahiye',
  'Khana nahi chahiye (Sirf Decor & Sound)',
  'Budget ₹25,000 ke andar',
  'Grand Luxury VIP Setup',
];

export default function EventAgentChatbot({
  occasion,
  guestCount,
  locality = 'Nagpur',
  venueStatus = 'have_venue',
  requirementsText,
  onChangeText,
}: EventAgentChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);
  const [language, setLanguage] = useState<'en' | 'hinglish'>('en');

  const chatBottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const streamTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    };
  }, []);

  // Auto-scroll chat
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Stream text character-by-character into the editor
  const streamText = (fullText: string) => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    setIsStreaming(true);
    onChangeText('');
    let idx = 0;
    const len = fullText.length;
    const step = Math.max(3, Math.floor(len / 35));

    streamTimerRef.current = setInterval(() => {
      idx += step;
      if (idx >= len) {
        if (streamTimerRef.current) clearInterval(streamTimerRef.current);
        onChangeText(fullText);
        setIsStreaming(false);
        setIsTyping(false);
      } else {
        onChangeText(fullText.slice(0, idx));
      }
    }, 20);
  };

  // Trigger agent response and checklist update
  const triggerAgent = async (
    targetOccasion: string,
    targetGuests: string,
    targetVenueStatus: 'have_venue' | 'need_venue',
    userMessageText: string = '',
    overrideLanguage?: 'en' | 'hinglish'
  ) => {
    setIsTyping(true);
    const activeLang = overrideLanguage || language;

    try {
      const historyPayload = messages.map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.text,
      }));

      const res = await fetch('/api/ai-curate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          occasion: targetOccasion,
          guestCount: targetGuests,
          locality,
          venueStatus: targetVenueStatus,
          userPrompt: userMessageText,
          chatHistory: historyPayload,
          language: activeLang,
        }),
      });

      const data = await res.json();
      if (data.success) {
        // Add Agent message to chat
        const replyText =
          data.botReply ||
          (activeLang === 'hinglish'
            ? `Aapke ${targetOccasion} (${targetGuests}) ke liye checklist update kar di hai.`
            : `I've tailored your checklist for ${targetOccasion} (${targetGuests}).`);

        setMessages((prev) => [
          ...prev,
          {
            id: `msg_${Date.now()}_agent`,
            role: 'agent',
            text: replyText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);

        if (data.textPlan) {
          streamText(data.textPlan);
        } else {
          setIsTyping(false);
        }
      } else {
        fallbackToLocalAgent(targetOccasion, targetGuests, targetVenueStatus, userMessageText, activeLang);
      }
    } catch {
      fallbackToLocalAgent(targetOccasion, targetGuests, targetVenueStatus, userMessageText, activeLang);
    }
  };

  const fallbackToLocalAgent = (
    targetOccasion: string,
    targetGuests: string,
    targetVenueStatus: 'have_venue' | 'need_venue',
    userMessageText: string,
    activeLang: 'en' | 'hinglish'
  ) => {
    const plan = generateAITextPlan({
      occasion: targetOccasion,
      guestCount: targetGuests,
      locality,
      venueStatus: targetVenueStatus,
      userPrompt: userMessageText,
    });

    const reply = userMessageText
      ? (activeLang === 'hinglish'
          ? `Aapke ${targetOccasion} ke liye "${userMessageText}" add kar diya gaya hai.`
          : `Updated your checklist with "${userMessageText}" for ${targetOccasion}.`)
      : (activeLang === 'hinglish'
          ? `${targetOccasion} (${targetGuests}) ke liye 5 zaroori setup items taiyar hain.`
          : `Shortlisted setup items for ${targetOccasion} (${targetGuests}).`);

    setMessages((prev) => [
      ...prev,
      {
        id: `msg_${Date.now()}_agent`,
        role: 'agent',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    streamText(plan);
  };

  // Initial welcome message and generation on load or spec switch
  useEffect(() => {
    const initialWelcome =
      language === 'hinglish'
        ? `Namaste! Main aapka InstaDeq Event Planning Assistant hoon Nagpur mein. Aapke "${occasion}" (${guestCount}, ${venueStatus === 'need_venue' ? 'Venue arrange karna hai' : locality + ' mein venue hai'}) ke liye plan taiyar hai. Isme kya add ya change karna chahenge?`
        : `Hello! I'm your InstaDeq Event Planning Assistant. I see you're organizing a "${occasion}" for ${guestCount} (${venueStatus === 'need_venue' ? 'Need Venue' : 'Have Venue in ' + locality}). How would you like to customize your setup?`;

    setMessages([
      {
        id: `initial_welcome_${Date.now()}`,
        role: 'agent',
        text: initialWelcome,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    triggerAgent(occasion, guestCount, venueStatus, '', language);
  }, [occasion, guestCount, venueStatus]);

  const handleLanguageSwitch = (newLang: 'en' | 'hinglish') => {
    if (newLang === language) return;
    setLanguage(newLang);

    const switchMsg =
      newLang === 'hinglish'
        ? `Namaste! Language switch kar di gayi hai (Hinglish / हिंदी). Aap Hindi, Hinglish ya English mein batayein, main samajh jaunga. Setup mein kya badalna hai?`
        : `Switched to English. Tell me how you'd like to refine your event checklist!`;

    setMessages((prev) => [
      ...prev,
      {
        id: `lang_switch_${Date.now()}`,
        role: 'agent',
        text: switchMsg,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    triggerAgent(occasion, guestCount, venueStatus, '', newLang);
  };

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    // Add user message to chat
    setMessages((prev) => [
      ...prev,
      {
        id: `msg_${Date.now()}_user`,
        role: 'user',
        text: textToSend.trim(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    setInputText('');
    triggerAgent(occasion, guestCount, venueStatus, textToSend.trim(), language);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(requirementsText);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const quickPrompts = language === 'hinglish' ? QUICK_PROMPTS_HINGLISH : QUICK_PROMPTS_EN;

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-4">
      {/* 1. Agent Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-200 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-stone-900 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
            <Bot className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-stone-900">
                InstaDeq Event Assistant
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>AI Online</span>
              </span>
            </div>
            <p className="text-[11px] text-stone-500 mt-0.5">
              {language === 'hinglish'
                ? `${occasion} ke liye setup checklist taiyar ho rahi hai`
                : `Formulating setup requirements for ${occasion}`}
            </p>
          </div>
        </div>

        {/* Header Actions: Language Switcher & Reset */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Language Toggle: English & Hinglish */}
          <div className="flex items-center p-0.5 rounded-xl bg-stone-200/80 border border-stone-300/60 shadow-2xs">
            <button
              type="button"
              onClick={() => handleLanguageSwitch('en')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                language === 'en'
                  ? 'bg-white text-stone-900 shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => handleLanguageSwitch('hinglish')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                language === 'hinglish'
                  ? 'bg-white text-stone-900 shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Languages className="w-3 h-3 text-stone-700" />
              <span>Hinglish / हिंदी</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => triggerAgent(occasion, guestCount, venueStatus, '', language)}
            disabled={isTyping}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-stone-700 hover:text-black bg-white hover:bg-stone-50 border border-stone-300 px-3 py-1.5 rounded-xl transition-all cursor-pointer shadow-2xs disabled:opacity-50"
            title="Reset to default plan"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isTyping ? 'animate-spin' : ''}`} />
            <span className="hidden md:inline">Reset</span>
          </button>
        </div>
      </div>

      {/* 2. Chat Conversation Box */}
      <div className="rounded-2xl border border-stone-200 bg-white shadow-2xs overflow-hidden flex flex-col">
        {/* Messages Scroll Area */}
        <div className="p-3.5 sm:p-4 max-h-56 overflow-y-auto space-y-3 bg-[#FAFBFD]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'agent' && (
                <div className="w-6 h-6 rounded-full bg-stone-900 text-white flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">
                  AI
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed shadow-2xs ${
                  msg.role === 'user'
                    ? 'bg-stone-900 text-white rounded-tr-xs'
                    : 'bg-white text-stone-800 border border-stone-200/80 rounded-tl-xs'
                }`}
              >
                <p>{msg.text}</p>
                <span
                  className={`block text-[9px] mt-1 text-right ${
                    msg.role === 'user' ? 'text-stone-300' : 'text-stone-400'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-stone-500 italic py-1">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-stone-700" />
              <span>
                {language === 'hinglish'
                  ? 'Assistant checklist taiyar kar raha hai...'
                  : 'Assistant is formulating checklist...'}
              </span>
            </div>
          )}
          <div ref={chatBottomRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3.5 py-2 bg-stone-50 border-t border-stone-100 flex flex-wrap gap-1.5 overflow-x-auto">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isTyping}
              onClick={() => handleSendMessage(prompt)}
              className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 transition-all cursor-pointer shadow-2xs disabled:opacity-50 hover:border-stone-400 whitespace-nowrap"
            >
              + {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText);
          }}
          className="p-2 sm:p-2.5 bg-white border-t border-stone-200 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isTyping}
            placeholder={
              language === 'hinglish'
                ? `Assistant ko batayein kya customize karna hai (jaise "pure veg khana aur 2 bouncers", "no food")...`
                : `Tell assistant what to customize (e.g. "pure veg with 2 bouncers", "no food")...`
            }
            className="flex-1 text-xs px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-medium disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isTyping || !inputText.trim()}
            className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-black text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-xs disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>

      {/* 3. Real-Time Synchronized Editable Checklist */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
              <Edit3 className="w-3.5 h-3.5 text-[#E23744]" />
              <span>Event Requirements Checklist (AI Written — Click to Edit)</span>
            </label>
            {isStreaming && (
              <span className="text-[10px] text-[#E23744] font-bold animate-pulse">
                • Streaming from AI...
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-600 hover:text-black transition-colors cursor-pointer"
          >
            {hasCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Checklist</span>
              </>
            )}
          </button>
        </div>

        <div className="relative">
          <textarea
            ref={textareaRef}
            rows={6}
            value={requirementsText}
            onChange={(e) => onChangeText(e.target.value)}
            placeholder={`• Decor: ...\n• Seating: ...\n• Food: ...\n• Sound: ...\n• Staff: ...`}
            className="w-full text-xs sm:text-[13px] leading-relaxed p-3.5 rounded-2xl border border-stone-300 bg-white text-stone-900 focus:outline-none focus:border-black font-sans resize-y shadow-xs"
          />
        </div>

        <p className="text-[10px] text-stone-500 leading-normal">
          {language === 'hinglish'
            ? 'Assistant ke sath chat karke badlav karein, ya sidhe is box mein text edit karein. Nagpur ke verified organisers isi ke aadhar par quotation denge.'
            : 'Chat with the assistant above to customize, or edit any line in this checklist. Certified organisers in Nagpur will formulate their quotations based strictly on this text.'}
        </p>
      </div>
    </div>
  );
}
