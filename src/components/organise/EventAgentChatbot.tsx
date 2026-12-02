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
  Sparkles,
  Mic,
  MicOff,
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

const QUICK_PROMPTS = [
  'Add Sangeet Choreographer',
  'Add 360 Video Booth',
  'Add Bridal & Guest Mehendi Artist',
  'Designer Lehenga & Sherwani Styling',
  'HD / Airbrush Bridal Makeup',
  'Flair Bartender & Cocktail Bar',
  'Cold Pyro & Dry Ice Smoke FX',
  'DJ, Sound & Moving Heads',
  'Pure Veg Buffet + Live Chaat',
  'Nagpur Saoji Non-Veg Buffet',
  'Add 2 Bouncers & Security',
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
  const [mounted, setMounted] = useState(false);

  // Voice features state
  const [isListening, setIsListening] = useState(false);

  const chatMessagesContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const streamTimerRef = useRef<NodeJS.Timeout | null>(null);
  const recognitionRef = useRef<any>(null);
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
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch {}
      }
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

  // Trigger agent response and checklist update (AI automatically speaks in user's language)
  const triggerAgent = async (
    targetOccasion: string,
    targetGuests: string,
    targetVenueStatus: 'have_venue' | 'need_venue',
    userMessageText: string = '',
    existingHistory?: ChatMessage[]
  ) => {
    setIsTyping(true);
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
        }),
      });

      const data = await res.json();
      if (data.success) {
        const replyText =
          data.botReply || `I've tailored your setup checklist for ${targetOccasion} (${targetGuests}).`;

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
      currentQuotation: requirementsText,
    });

    const reply = userMessageText
      ? `Got it! Updated your checklist according to "${userMessageText}".`
      : `Setup checklist ready for ${targetOccasion} (${targetGuests}).`;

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

      const initialWelcome = `Hello! I'm your InstaDeq Event Assistant. Here is your initial AI-crafted setup checklist for "${occasion}" (${guestCount}, ${venueStatus === 'need_venue' ? 'Need Venue' : 'Have Venue'}${budget ? ', Budget: ' + budget : ''}). You can text or speak in any language (English, Hindi, Hinglish, Marathi) to customize anything!`;

      const welcomeMsg: ChatMessage = {
        id: `initial_welcome_${Date.now()}`,
        role: 'agent',
        text: initialWelcome,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages([welcomeMsg]);
      triggerAgent(occasion, guestCount, venueStatus, '', [welcomeMsg]);
      return;
    }

    if (prevOccasionRef.current !== occasion) {
      prevOccasionRef.current = occasion;
      const occasionNotice: ChatMessage = {
        id: `occ_change_${Date.now()}`,
        role: 'agent',
        text: `Occasion updated to "${occasion}". Formulating new checklist now.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, occasionNotice]);
      triggerAgent(occasion, guestCount, venueStatus, '');
    }
  }, [mounted, occasion]);

  // Handle Speech Recognition Mic Toggle
  const toggleListening = () => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech-to-text dictation is supported in Google Chrome, Edge, and Safari.');
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch {}
      }
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-IN'; // Transcribes Indian English, Hindi & Hinglish seamlessly

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        setInputText(transcript);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleSendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    if (isListening && recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch {}
      setIsListening(false);
    }

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}_user`,
      role: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputText('');

    triggerAgent(occasion, guestCount, venueStatus, trimmed, nextHistory);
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
    <div className="p-4 sm:p-5 rounded-2xl bg-[#160810] border border-white/10 space-y-4">
      {/* 1. Agent Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#EE136B]/20 border border-[#EE136B]/30 text-white flex items-center justify-center flex-shrink-0">
            <Bot className="w-5 h-5 text-[#EE136B]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">
                InstaDeq Event Assistant
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EE136B]/15 text-[#FF4F93] border border-[#EE136B]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EE136B] animate-pulse" />
                <span>AI Online</span>
              </span>
            </div>
            <p className="text-[11px] text-white/55 mt-0.5">
              Multilingual AI • Type or speak in any language
            </p>
          </div>
        </div>

        {/* Header Actions: Regenerate */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => triggerAgent(occasion, guestCount, venueStatus, '')}
            disabled={isTyping}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/85 hover:text-white bg-white/5 hover:bg-white/10 border border-white/15 px-3 py-1.5 rounded-xl transition-all cursor-pointer disabled:opacity-50"
            title="Regenerate default plan"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${isTyping ? 'animate-spin' : ''}`} />
            <span className="hidden md:inline">Regenerate</span>
          </button>
        </div>
      </div>

      {/* 2. Real-Time Synchronized Editable Checklist */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#EE136B]" />
              <span>AI-Made Requirement Checklist</span>
            </label>
            {isStreaming && (
              <span className="text-[10px] text-[#FF4F93] font-bold animate-pulse">
                • Streaming AI Plan...
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            {hasCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#EE136B]" />
                <span className="text-[#FF4F93] font-bold">Copied</span>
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
            className="w-full text-xs sm:text-[13px] leading-relaxed p-4 rounded-xl border border-white/15 bg-[#11060C] text-white placeholder-white/30 focus:outline-none focus:border-[#EE136B] font-sans resize-y"
          />
        </div>

        <p className="text-[10px] text-white/45 leading-normal flex items-center gap-1">
          <Edit3 className="w-3 h-3 text-white/40" />
          <span>You can directly edit this checklist or chat/speak with the AI below to customize.</span>
        </p>
      </div>

      {/* 3. Interactive Chat with AI to Perfect the Checklist */}
      <div className="rounded-2xl border border-white/10 bg-[#11060C] overflow-hidden flex flex-col mt-3">
        <div className="px-3.5 py-2 bg-[#1A0912] border-b border-white/10 text-xs font-bold text-white flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Bot className="w-3.5 h-3.5 text-[#EE136B]" />
            <span>Chat or Speak with AI:</span>
          </div>
          <span className="text-[10px] text-white/50 font-normal hidden sm:inline">
            Understands English, Hindi, Hinglish, Marathi
          </span>
        </div>

        {/* Messages Scroll Area — strictly scrolls inside this div */}
        <div
          ref={chatMessagesContainerRef}
          className="p-3.5 sm:p-4 max-h-56 overflow-y-auto space-y-3 bg-[#0D0409]"
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {msg.role === 'agent' && (
                <div className="w-6 h-6 rounded-full bg-[#EE136B] text-white flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5">
                  AI
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-br from-[#F31670] to-[#B0074B] text-white rounded-tr-xs'
                    : 'bg-[#1A0A13] text-white/90 border border-white/10 rounded-tl-xs'
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>
                {mounted && (
                  <span
                    className={`block text-[9px] mt-1 text-right ${
                      msg.role === 'user' ? 'text-white/75' : 'text-white/40'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-white/60 italic py-1">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#EE136B]" />
              <span>AI is updating your checklist...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-3.5 py-2 bg-[#160810] border-t border-white/10 flex flex-wrap gap-1.5 overflow-x-auto">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isTyping}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                handleSendMessage(prompt);
              }}
              className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/5 hover:bg-[#EE136B]/20 text-white/80 hover:text-white border border-white/10 hover:border-[#EE136B]/40 transition-all cursor-pointer disabled:opacity-50 whitespace-nowrap"
            >
              + {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar with Mic Button */}
        <div className="p-2 sm:p-2.5 bg-[#160810] border-t border-white/10 flex items-center gap-2">
          {/* Mic Button for Speech-to-Text */}
          <button
            type="button"
            onClick={toggleListening}
            className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center flex-shrink-0 ${
              isListening
                ? 'bg-[#EE136B] text-white border-[#FF4F93] animate-pulse ring-2 ring-[#EE136B]/40'
                : 'bg-white/5 hover:bg-white/10 text-white/80 border-white/15'
            }`}
            title={isListening ? 'Listening... click to stop' : 'Click to speak via Mic'}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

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
              isListening
                ? 'Listening... Speak in any language now'
                : 'Type or speak in any language...'
            }
            className="flex-1 text-xs px-3.5 py-2 rounded-xl border border-white/15 bg-[#11060C] text-white placeholder-white/35 focus:outline-none focus:border-[#EE136B] font-medium"
          />

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleSendMessage(inputText);
            }}
            disabled={isTyping || !inputText.trim()}
            className="inline-flex items-center gap-1.5 bg-[#EE136B] hover:bg-[#FF2A7D] text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </div>
      </div>
    </div>
  );
}
