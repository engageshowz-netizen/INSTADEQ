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
  Languages,
  Sparkles,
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
  budget?: string;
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
  budget = '',
  requirementsText,
  onChangeText,
}: EventAgentChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);
  const [language, setLanguage] = useState<'en' | 'hinglish'>('en');
  const [mounted, setMounted] = useState(false);

  const chatMessagesContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const streamTimerRef = useRef<NodeJS.Timeout | null>(null);
  const prevOccasionRef = useRef<string>(occasion);
  const isInitialMountRef = useRef<boolean>(true);

  // Mount detection for clean SSR hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    };
  }, []);

  // Auto-scroll ONLY inside the internal chat messages box — NEVER scrolls the entire page!
  useEffect(() => {
    if (chatMessagesContainerRef.current) {
      chatMessagesContainerRef.current.scrollTop = chatMessagesContainerRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Stream text character-by-character into the editor with high-speed fluid typing
  const streamText = (fullText: string) => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    setIsStreaming(true);
    onChangeText('');
    let idx = 0;
    const len = fullText.length;
    const step = Math.max(10, Math.floor(len / 15));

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
    }, 15);
  };

  // Trigger agent response and checklist update
  const triggerAgent = async (
    targetOccasion: string,
    targetGuests: string,
    targetVenueStatus: 'have_venue' | 'need_venue',
    userMessageText: string = '',
    overrideLanguage?: 'en' | 'hinglish',
    existingHistory?: ChatMessage[]
  ) => {
    setIsTyping(true);
    const activeLang = overrideLanguage || language;
    const historySource = existingHistory || messages;

    try {
      const historyPayload = historySource.map((m) => ({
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
          budget,
          currentQuotation: requirementsText,
          userPrompt: userMessageText,
          chatHistory: historyPayload,
          language: activeLang,
        }),
      });

      const data = await res.json();
      if (data.success) {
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
      currentQuotation: requirementsText,
      language: activeLang,
    });

    const reply = userMessageText
      ? (activeLang === 'hinglish'
          ? `Theek hai, "${userMessageText}" add kar diya hai.`
          : `Got it! Added "${userMessageText}" to your checklist.`)
      : (activeLang === 'hinglish'
          ? `${targetOccasion} ke liye zaroori setup points ready hain.`
          : `Setup checklist ready for ${targetOccasion}.`);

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

  // Initial Formulation when entering Step 2
  useEffect(() => {
    if (!mounted) return;

    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      prevOccasionRef.current = occasion;

      const initialWelcome =
        language === 'hinglish'
          ? `Namaste! Main aapka InstaDeq Event Assistant hoon Nagpur mein. Aapke "${occasion}" (${guestCount}, ${venueStatus === 'need_venue' ? 'Venue chahiye' : locality + ' mein venue hai'}${budget ? ', Budget: ' + budget : ''}) ke liye initial AI checklist ready ki hai. Kuch bhi change ya customize karna ho to neeche chat karein!`
          : `Hello! I'm your InstaDeq Event Assistant. Here is your initial AI-crafted setup checklist for "${occasion}" (${guestCount}, ${venueStatus === 'need_venue' ? 'Need Venue' : 'Have Venue in ' + locality}${budget ? ', Budget: ' + budget : ''}). Chat with me below to customize or add anything!`;

      const welcomeMsg: ChatMessage = {
        id: `initial_welcome_${Date.now()}`,
        role: 'agent',
        text: initialWelcome,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages([welcomeMsg]);
      triggerAgent(occasion, guestCount, venueStatus, '', language, [welcomeMsg]);
      return;
    }

    if (prevOccasionRef.current !== occasion) {
      prevOccasionRef.current = occasion;
      const occasionNotice: ChatMessage = {
        id: `occ_change_${Date.now()}`,
        role: 'agent',
        text:
          language === 'hinglish'
            ? `Occasion badal kar "${occasion}" kar diya gaya hai. Iske hisaab se checklist update kar raha hoon.`
            : `Occasion updated to "${occasion}". Formulating new checklist now.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, occasionNotice]);
      triggerAgent(occasion, guestCount, venueStatus, '', language);
    }
  }, [mounted, occasion]);

  const handleLanguageSwitch = (newLang: 'en' | 'hinglish') => {
    if (newLang === language) return;
    setLanguage(newLang);

    const switchMsg: ChatMessage = {
      id: `lang_switch_${Date.now()}`,
      role: 'agent',
      text:
        newLang === 'hinglish'
          ? `Language Hinglish / हिंदी ho gayi hai. Normal Hindi ya Hinglish mein batayein, kya change karna hai?`
          : `Switched to English. Tell me what you'd like to change or add.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, switchMsg]);
    triggerAgent(occasion, guestCount, venueStatus, '', newLang);
  };

  const handleSendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}_user`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputText('');

    triggerAgent(occasion, guestCount, venueStatus, trimmed, language, nextHistory);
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
                ? `${occasion} ke liye setup checklist`
                : `Setup requirements for ${occasion}`}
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
            <span className="hidden md:inline">Regenerate</span>
          </button>
        </div>
      </div>

      {/* 2. Real-Time Synchronized Editable Checklist (Shown at TOP of AI Step) */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#E23744]" />
              <span>AI-Made Requirement Checklist</span>
            </label>
            {isStreaming && (
              <span className="text-[10px] text-[#E23744] font-bold animate-pulse">
                • Streaming AI Plan...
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
                <span className="text-emerald-600 font-bold">Copied</span>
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
            rows={7}
            value={requirementsText}
            onChange={(e) => onChangeText(e.target.value)}
            placeholder={`• Decor: ...\n• Seating: ...\n• Food: ...\n• Sound: ...\n• Staff: ...`}
            className="w-full text-xs sm:text-[13px] leading-relaxed p-4 rounded-2xl border border-stone-300 bg-white text-stone-900 focus:outline-none focus:border-black font-sans resize-y shadow-xs"
          />
        </div>

        <p className="text-[10px] text-stone-500 leading-normal flex items-center gap-1">
          <Edit3 className="w-3 h-3 text-stone-400" />
          <span>
            {language === 'hinglish'
              ? 'Aap direct is box mein edit kar sakte hain ya neeche chat karke changes mang sakte hain.'
              : 'You can directly edit this checklist above, or chat with the AI below to customize.'}
          </span>
        </p>
      </div>

      {/* 3. Interactive Chat with AI to Perfect the Checklist */}
      <div className="rounded-2xl border border-stone-200 bg-white shadow-2xs overflow-hidden flex flex-col mt-3">
        <div className="px-3.5 py-2 bg-stone-100 border-b border-stone-200 text-xs font-bold text-stone-800 flex items-center gap-1.5">
          <Bot className="w-3.5 h-3.5 text-emerald-600" />
          <span>Chat with AI to make your checklist perfect:</span>
        </div>

        {/* Messages Scroll Area — strictly scrolls inside this div */}
        <div
          ref={chatMessagesContainerRef}
          className="p-3.5 sm:p-4 max-h-56 overflow-y-auto space-y-3 bg-[#FAFBFD]"
        >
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
                <p className="whitespace-pre-line">{msg.text}</p>
                {mounted && (
                  <span
                    className={`block text-[9px] mt-1 text-right ${
                      msg.role === 'user' ? 'text-stone-300' : 'text-stone-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-stone-500 italic py-1">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-stone-700" />
              <span>
                {language === 'hinglish'
                  ? 'AI checklist update kar raha hai...'
                  : 'AI is updating checklist...'}
              </span>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3.5 py-2 bg-stone-50 border-t border-stone-100 flex flex-wrap gap-1.5 overflow-x-auto">
          {quickPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isTyping}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleSendMessage(prompt);
              }}
              className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 transition-all cursor-pointer shadow-2xs disabled:opacity-50 hover:border-stone-400 whitespace-nowrap"
            >
              + {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar - Uses DIV (NOT FORM) to prevent parent form submission */}
        <div className="p-2 sm:p-2.5 bg-white border-t border-stone-200 flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                e.stopPropagation();
                handleSendMessage(inputText);
              }
            }}
            placeholder={
              language === 'hinglish'
                ? `Kuch add ya change karna hai to likhein (e.g. "2 bouncers", "live chaat", "budget kam karo")...`
                : `Type to customize (e.g. "add 2 bouncers", "100% pure veg", "keep under 25k")...`
            }
            className="flex-1 text-xs px-3.5 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-medium"
          />
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleSendMessage(inputText);
            }}
            disabled={isTyping || !inputText.trim()}
            className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-black text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-xs disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
