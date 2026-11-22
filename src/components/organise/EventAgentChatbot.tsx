'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Bot,
  Send,
  Sparkles,
  Key,
  Check,
  RotateCcw,
  Copy,
  Edit3,
  X,
  ExternalLink,
  ShieldCheck,
  RefreshCw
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

const QUICK_PROMPTS = [
  'Add 2 bouncers & entry security',
  '100% Pure Veg / Jain',
  'Add Live Chaat Counter',
  'No Food (Decor & Sound Only)',
  'Keep budget under ₹25,000',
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
  const [activeModel, setActiveModel] = useState<string>('Google Gemini 3.5 Flash');
  const [isRealLLM, setIsRealLLM] = useState<boolean>(true);

  // Gemini API Key Modal
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [customKeyInput, setCustomKeyInput] = useState('');
  const [savedKey, setSavedKey] = useState<string>('');

  const chatBottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const streamTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Load saved Gemini key from localStorage if present
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('instadeq_gemini_key') || '';
      if (stored) {
        setSavedKey(stored);
        setCustomKeyInput(stored);
        setActiveModel('Google Gemini 1.5 Flash');
        setIsRealLLM(true);
      }
    }
  }, []);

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
    }, 22);
  };

  // Trigger agent response and checklist update
  const triggerAgent = async (
    targetOccasion: string,
    targetGuests: string,
    targetVenueStatus: 'have_venue' | 'need_venue',
    userMessageText: string = ''
  ) => {
    setIsTyping(true);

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
          customApiKey: savedKey || undefined,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setActiveModel(data.agent || 'AI Event Agent');
        setIsRealLLM(Boolean(data.isRealLLM));

        // Add Agent message to chat
        const replyText =
          data.botReply ||
          `I've tailored your checklist for ${targetOccasion} (${targetGuests}).`;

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
        fallbackToLocalAgent(targetOccasion, targetGuests, targetVenueStatus, userMessageText);
      }
    } catch {
      fallbackToLocalAgent(targetOccasion, targetGuests, targetVenueStatus, userMessageText);
    }
  };

  const fallbackToLocalAgent = (
    targetOccasion: string,
    targetGuests: string,
    targetVenueStatus: 'have_venue' | 'need_venue',
    userMessageText: string
  ) => {
    const plan = generateAITextPlan({
      occasion: targetOccasion,
      guestCount: targetGuests,
      locality,
      venueStatus: targetVenueStatus,
      userPrompt: userMessageText,
    });

    const reply = userMessageText
      ? `Updated your checklist with "${userMessageText}" for ${targetOccasion}.`
      : `Shortlisted setup items for ${targetOccasion} (${targetGuests}).`;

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
    const initialWelcome = `Hello! I'm your InstaDeq Event Planning Agent in Nagpur. I see you're organizing a "${occasion}" for ${guestCount} (${venueStatus === 'need_venue' ? 'Need Venue' : 'Have Venue in ' + locality}). How would you like to customize your setup?`;

    setMessages([
      {
        id: 'initial_welcome',
        role: 'agent',
        text: initialWelcome,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);

    triggerAgent(occasion, guestCount, venueStatus, '');
  }, [occasion, guestCount, venueStatus]);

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
    triggerAgent(occasion, guestCount, venueStatus, textToSend.trim());
  };

  const handleSaveKey = () => {
    if (customKeyInput.trim()) {
      localStorage.setItem('instadeq_gemini_key', customKeyInput.trim());
      setSavedKey(customKeyInput.trim());
      setActiveModel('Google Gemini 1.5 Flash');
      setIsRealLLM(true);
      setShowKeyModal(false);
      triggerAgent(occasion, guestCount, venueStatus, 'Connected Gemini API key. Please refresh checklist.');
    } else {
      localStorage.removeItem('instadeq_gemini_key');
      setSavedKey('');
      setIsRealLLM(false);
      setShowKeyModal(false);
    }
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

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-4">
      {/* 1. Agent Header with Model Info and Key Connector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-stone-900 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
            <Bot className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-stone-900">
                InstaDeq Event Agent
              </span>
              <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                isRealLLM
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-stone-100 text-stone-700 border border-stone-200'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isRealLLM ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`} />
                <span>{activeModel}</span>
              </span>
            </div>
            <p className="text-[11px] text-stone-500 mt-0.5">
              Live conversational agent formulating requirements for {occasion}
            </p>
          </div>
        </div>

        {/* Connect Real Gemini API Key Button */}
        <button
          type="button"
          onClick={() => setShowKeyModal(true)}
          className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-stone-700 hover:text-black bg-white hover:bg-stone-50 border border-stone-300 px-3 py-1.5 rounded-xl transition-all cursor-pointer shadow-2xs self-start sm:self-auto"
        >
          <Key className="w-3.5 h-3.5 text-amber-500" />
          <span>{savedKey ? 'Gemini Key Connected' : 'Connect Real AI Key'}</span>
        </button>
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
                <span className={`block text-[9px] mt-1 text-right ${
                  msg.role === 'user' ? 'text-stone-300' : 'text-stone-400'
                }`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-stone-500 italic py-1">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-stone-700" />
              <span>Agent is thinking &amp; drafting checklist...</span>
            </div>
          )}
          <div ref={chatBottomRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3.5 py-2 bg-stone-50 border-t border-stone-100 flex flex-wrap gap-1.5 overflow-x-auto">
          {QUICK_PROMPTS.map((prompt) => (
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
            placeholder={`Tell agent what to change (e.g. "pure veg with 2 bouncers", "no food")...`}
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
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-600 hover:text-stone-900 cursor-pointer"
          >
            {hasCopied ? (
              <>
                <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
                <span className="text-emerald-700 font-bold">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-stone-400" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Compact Textarea */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            rows={6}
            value={requirementsText}
            onChange={(e) => onChangeText(e.target.value)}
            disabled={isStreaming}
            placeholder="AI is formulating your setup checklist..."
            className="w-full text-xs font-mono leading-relaxed p-3.5 rounded-2xl border-2 border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 shadow-inner resize-y transition-all"
          />
        </div>

        <p className="text-[10px] text-stone-500 leading-normal">
          Chat with the agent above to refine, or directly edit any line in this checklist. Certified organisers in Nagpur will formulate their quotations based strictly on this text.
        </p>
      </div>

      {/* 4. Gemini API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-2xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-amber-500" />
                <h3 className="text-sm font-bold text-stone-900">
                  Connect Real Google Gemini API Key
                </h3>
              </div>
              <button
                onClick={() => setShowKeyModal(false)}
                className="p-1 rounded-full text-stone-400 hover:text-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              To have your event checklist written by a 100% real live neural model, connect your free Google Gemini API key.
            </p>

            <div className="p-3 bg-stone-50 rounded-2xl border border-stone-200 space-y-1.5 text-[11px] text-stone-600">
              <div className="font-semibold text-stone-800 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>How to get your free key (10 seconds, zero credit card):</span>
              </div>
              <ol className="list-decimal pl-4 space-y-1 text-stone-600">
                <li>Go to <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-[#E23744] font-bold underline inline-flex items-center gap-0.5">Google AI Studio <ExternalLink className="w-2.5 h-2.5" /></a></li>
                <li>Sign in with any standard Google account.</li>
                <li>Click <strong>&ldquo;Create API key&rdquo;</strong> and copy it here.</li>
              </ol>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] font-bold text-stone-700 uppercase">
                Your Gemini API Key
              </label>
              <input
                type="password"
                value={customKeyInput}
                onChange={(e) => setCustomKeyInput(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-mono"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              {savedKey && (
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem('instadeq_gemini_key');
                    setSavedKey('');
                    setCustomKeyInput('');
                    setActiveModel('InstaDeq Agent');
                    setIsRealLLM(false);
                    setShowKeyModal(false);
                  }}
                  className="text-xs font-semibold text-red-600 hover:text-red-700 px-3 py-2 cursor-pointer"
                >
                  Disconnect Key
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowKeyModal(false)}
                className="text-xs font-semibold text-stone-600 px-3 py-2 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveKey}
                className="text-xs font-bold bg-stone-900 hover:bg-black text-white px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
              >
                Save &amp; Connect Key
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
