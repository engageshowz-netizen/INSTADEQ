'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bot,
  Send,
  RotateCcw,
  Copy,
  Check,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Calendar,
  Users,
  CheckCircle2,
  Share2,
  FileText,
  Zap,
  Globe,
  CornerDownLeft,
} from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';
import { useAuth } from '@/lib/auth/authContext';
import BottomNav from '@/components/navigation/BottomNav';

interface Message {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  checklist?: string;
  occasion?: string;
  guestCount?: string;
  timestamp: string;
}

const QUICK_STARTERS_EN = [
  {
    title: '🎂 Birthday Party',
    desc: '30 guests, Dharampeth, under ₹25k',
    prompt: 'Plan a birthday party for 30 guests in Dharampeth, Nagpur with theme balloons, sound setup, and live snack counter within ₹25,000 budget.',
    occasion: 'Birthday Party',
  },
  {
    title: '🎉 House Party',
    desc: 'Intimate terrace hangout, DJ & food',
    prompt: 'I want to host a house party for 25 friends on my terrace in Sadar. Need JBL party sound, mood lighting, and BBQ / finger food setup.',
    occasion: 'House Party',
  },
  {
    title: '💍 Wedding Sangeet',
    desc: 'Stage decor, DJ arrays & ambient lights',
    prompt: 'Need setup for Wedding Sangeet with 150 guests in Wardha Road: truss lighting, DJ with Punjabi & Bollywood tracks, and floral photobooth.',
    occasion: 'Wedding & Reception',
  },
  {
    title: '🍛 Pure Veg Catering',
    desc: 'Live chaat + buffet dinner for 50',
    prompt: 'Provide pure vegetarian catering for 50 guests in Ramdaspeth with live pani puri, pav bhaji counter, and North Indian buffet.',
    occasion: 'Anniversary Dinner',
  },
  {
    title: '💼 Corporate Seminar',
    desc: 'LED wall, lapel mics & lunch',
    prompt: 'Corporate conference for 70 delegates in Civil Lines with 8x12 LED video wall, cordless microphones, podium, and high-tea lunch.',
    occasion: 'Corporate Event',
  },
  {
    title: '🪔 Pooja & Hawan',
    desc: 'Satyanarayan / Griha Pravesh setup',
    prompt: 'Traditional Griha Pravesh setup for 40 relatives: Hawan kund setup, fresh marigold flower toran, bajot seating, and satvik prasad lunch.',
    occasion: 'Pooja & Hawan',
  },
];

const QUICK_PROMPTS_CHIPS_EN = [
  'Add 2 bouncers & entry security',
  '100% Pure Veg / Jain food',
  'Add Live Chaat Counter',
  'No Food (Decor & Sound Only)',
  'Keep total budget under ₹30,000',
  'Need AC banquet hall options in Sadar',
  'Add 4K drone cinematography',
];

const QUICK_PROMPTS_CHIPS_HINGLISH = [
  '2 Bouncers add karo',
  '100% Pure Veg khana chahiye',
  'Live Chaat counter add karo',
  'Khana nahi chahiye (Sirf Decor & Sound)',
  'Budget ₹25,000 ke andar rakho',
  'Dharampeth mein hall option batao',
  '4K Drone camera bhi add karo',
];

export default function ChatScreenPage() {
  const router = useRouter();
  const { location, openSelector } = useLocation();
  const { user } = useAuth();

  const [language, setLanguage] = useState<'en' | 'hinglish'>('en');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [currentOccasion, setCurrentOccasion] = useState('Event Planning');
  const [currentGuests, setCurrentGuests] = useState('20 - 30 guests');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Initial welcome message
  useEffect(() => {
    const welcomeText =
      language === 'hinglish'
        ? `Namaste! Main aapka InstaDeq AI Event Planner hoon.\nNagpur mein kisi bhi event (Birthday, Wedding, House Party, Pooja, Corporate) ke liye decor, catering, DJ sound ya budget estimate chahiye to bataiye.`
        : `Hello! I'm your InstaDeq AI Event Planner for Nagpur.\nTell me what event you're planning—birthdays, weddings, house parties, catering, sound, decor, or budget estimates!`;

    setMessages([
      {
        id: 'welcome_1',
        role: 'assistant',
        text: welcomeText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, [language]);

  const handleSendMessage = async (textToSend?: string, occasionHint?: string) => {
    const content = (textToSend || inputText).trim();
    if (!content || isTyping) return;

    const occasion = occasionHint || currentOccasion;
    const userMsgId = `usr_${Date.now()}`;
    const userMsg: Message = {
      id: userMsgId,
      role: 'user',
      text: content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const historyPayload = messages.slice(-5).map((m) => ({
        role: m.role === 'user' ? 'user' : 'assistant',
        content: m.text,
      }));

      const res = await fetch('/api/ai-curate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          occasion,
          guestCount: currentGuests,
          locality: location?.locality || 'Nagpur',
          userPrompt: content,
          chatHistory: historyPayload,
          language,
        }),
      });

      const data = await res.json();
      if (data.success) {
        if (data.occasion) setCurrentOccasion(data.occasion);
        if (data.guestCount) setCurrentGuests(data.guestCount);

        setMessages((prev) => [
          ...prev,
          {
            id: `ai_${Date.now()}`,
            role: 'assistant',
            text: data.botReply || (language === 'hinglish' ? 'Aapki checklist taiyar hai:' : 'Here is your plan:'),
            checklist: data.textPlan || undefined,
            occasion: data.occasion,
            guestCount: data.guestCount,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } else {
        throw new Error('Fallback needed');
      }
    } catch {
      // Instant local fallback
      const fallbackReply =
        language === 'hinglish'
          ? `Theek hai, aapke event ke mutabiq yeh setup checklist banayi hai:`
          : `Got it! Here is the recommended setup checklist for your event:`;

      const fallbackChecklist = [
        `• 1x Main Setup & Thematic Decor for ${occasion}`,
        `• Professional Sound / JBL Speaker & Ambience Lights`,
        `• Catering / Refreshment arrangements for ${currentGuests}`,
        `• Dedicated On-site Event Coordinator in Nagpur`,
        `• Strict adherence to stated budget with verified local vendor quotations`,
      ].join('\n');

      setMessages((prev) => [
        ...prev,
        {
          id: `ai_${Date.now()}`,
          role: 'assistant',
          text: fallbackReply,
          checklist: fallbackChecklist,
          occasion,
          guestCount: currentGuests,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleUseInOrganise = (msg: Message) => {
    try {
      sessionStorage.setItem(
        'instadeq_chat_plan',
        JSON.stringify({
          occasion: msg.occasion || currentOccasion,
          guestCount: msg.guestCount || currentGuests,
          requirementsText: msg.checklist || msg.text,
        })
      );
    } catch {}
    router.push('/organise');
  };

  const handleReset = () => {
    const welcomeText =
      language === 'hinglish'
        ? `Namaste! Nayi chat shuru hui hai. Nagpur mein kaun sa event plan karna hai?`
        : `Hello! Fresh chat started. Tell me what event you are planning in Nagpur!`;

    setMessages([
      {
        id: `welcome_${Date.now()}`,
        role: 'assistant',
        text: welcomeText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const activeChips = language === 'hinglish' ? QUICK_PROMPTS_CHIPS_HINGLISH : QUICK_PROMPTS_CHIPS_EN;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] pb-16 sm:pb-0">
      {/* 1. TOP STICKY CHAT HEADER */}
      <header className="sticky top-0 z-30 bg-white border-b border-stone-200/90 shadow-2xs">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          {/* Left: Back to Home + AI Bot identity */}
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/"
              className="p-1.5 -ml-1.5 rounded-full hover:bg-stone-100 text-stone-600 hover:text-stone-900 transition-colors"
              title="Back to Home"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>

            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-[#111827] text-white flex items-center justify-center shadow-xs">
                <Bot className="w-5 h-5 text-emerald-400" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h1 className="text-sm font-bold text-stone-900 truncate">
                  InstaDeq Event AI
                </h1>
                <span className="px-1.5 py-0.2 rounded-md bg-emerald-50 text-emerald-700 font-bold text-[9px] uppercase tracking-wider border border-emerald-200">
                  Fast
                </span>
              </div>
              <p className="text-[11px] text-stone-500 truncate flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#E23744]" />
                <span>{location?.locality || 'Nagpur'}</span>
                <span>• Live Planner</span>
              </p>
            </div>
          </div>

          {/* Right: Language Switcher + Clear Chat */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setLanguage((prev) => (prev === 'en' ? 'hinglish' : 'en'))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-stone-200 bg-stone-50 hover:bg-stone-100 text-[11px] font-semibold text-stone-700 transition-colors cursor-pointer"
              title="Toggle English / Hinglish"
            >
              <Globe className="w-3 h-3 text-stone-500" />
              <span>{language === 'en' ? 'English' : 'Hinglish'}</span>
            </button>

            <button
              onClick={handleReset}
              className="p-2 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
              title="Start New Chat"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. CHAT SCROLL AREA */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-4 flex flex-col justify-between">
        {/* Messages List */}
        <div className="space-y-4">
          {/* Quick starter cards only when chat has 1 message */}
          {messages.length <= 1 && (
            <div className="py-2 space-y-3">
              <div className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-2xs">
                <div className="flex items-center gap-2 text-xs font-bold text-stone-900 mb-1">
                  <Sparkles className="w-4 h-4 text-[#E23744]" />
                  <span>Ask me anything about planning your event in Nagpur</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  I calculate realistic budgets, suggest decor packages, veg/non-veg catering menus, sound &amp; DJ setups, and venue options across Nagpur.
                </p>
              </div>

              {/* 6 Quick Action Grid Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {QUICK_STARTERS_EN.map((starter) => (
                  <button
                    key={starter.title}
                    onClick={() => handleSendMessage(starter.prompt, starter.occasion)}
                    className="p-3 rounded-2xl bg-white hover:bg-stone-50 border border-stone-200 text-left transition-all hover:border-stone-400 shadow-2xs group cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-900 group-hover:text-[#E23744] transition-colors">
                        {starter.title}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1 line-clamp-1">
                      {starter.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actual Message Stream */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-[#111827] text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-2xs">
                  <Bot className="w-4 h-4 text-emerald-400" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2.5 shadow-2xs ${
                  msg.role === 'user'
                    ? 'bg-[#111827] text-white rounded-tr-none'
                    : 'bg-white border border-stone-200/90 text-stone-800 rounded-tl-none'
                }`}
              >
                {/* Text Content */}
                <p className="whitespace-pre-line">{msg.text}</p>

                {/* Formatted Checklist Box (If generated) */}
                {msg.checklist && (
                  <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-800 space-y-2 mt-2">
                    <div className="flex items-center justify-between border-b border-stone-200 pb-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-stone-900">
                        <FileText className="w-3.5 h-3.5 text-[#E23744]" />
                        <span>Curated Setup Checklist</span>
                      </div>
                      <button
                        onClick={() => handleCopy(msg.id, msg.checklist || '')}
                        className="inline-flex items-center gap-1 text-[11px] text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                        title="Copy checklist"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="whitespace-pre-wrap font-sans text-xs text-stone-700 leading-relaxed">
                      {msg.checklist}
                    </pre>

                    {/* Direct Call to Action to Post to Organisers */}
                    <div className="pt-2 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-2">
                      <span className="text-[10px] text-stone-500 flex items-center gap-1">
                        <Zap className="w-3 h-3 text-emerald-600 fill-current" />
                        <span>Organisers call back in 5–10 mins</span>
                      </span>

                      <button
                        onClick={() => handleUseInOrganise(msg)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                      >
                        <span>Use in Organise Form</span>
                        <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                      </button>
                    </div>
                  </div>
                )}

                <div
                  className={`text-[10px] text-right ${
                    msg.role === 'user' ? 'text-stone-400' : 'text-stone-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3 justify-start animate-fade-in">
              <div className="w-8 h-8 rounded-full bg-[#111827] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                <Bot className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="bg-white border border-stone-200/90 rounded-2xl rounded-tl-none p-3.5 shadow-2xs flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#E23744] animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-stone-400 animate-bounce [animation-delay:0.4s]" />
                <span className="text-xs text-stone-500 font-medium ml-1">
                  AI is crafting your plan...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* 3. QUICK CHIPS & STICKY BOTTOM INPUT */}
        <div className="sticky bottom-0 bg-[#F8F9FA]/90 backdrop-blur-md pt-3 pb-2 space-y-2.5 mt-4">
          {/* Quick Prompt Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 text-xs">
            {activeChips.map((chip) => (
              <button
                key={chip}
                disabled={isTyping}
                onClick={() => handleSendMessage(chip)}
                className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white hover:bg-stone-100 border border-stone-200 text-stone-700 text-[11px] font-medium transition-colors cursor-pointer shadow-2xs hover:border-stone-400 disabled:opacity-50"
              >
                + {chip}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="relative bg-white rounded-2xl border border-stone-300 shadow-sm focus-within:border-stone-900 focus-within:ring-1 focus-within:ring-stone-900 transition-all p-2 flex items-center gap-2">
            <textarea
              ref={textareaRef}
              rows={1}
              value={inputText}
              disabled={isTyping}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder={
                language === 'hinglish'
                  ? 'Aapka kya requirement hai? (e.g. 50 logon ka dinner Sadar mein...)'
                  : 'Type your event requirements (e.g. 50 guests dinner in Sadar...)'
              }
              className="flex-1 text-xs sm:text-sm px-2 py-1.5 bg-transparent resize-none focus:outline-none text-stone-900 placeholder-stone-400 max-h-24 font-normal"
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim() || isTyping}
              className={`p-2.5 rounded-xl transition-all flex items-center justify-center flex-shrink-0 cursor-pointer ${
                inputText.trim() && !isTyping
                  ? 'bg-stone-900 text-white hover:bg-black shadow-xs'
                  : 'bg-stone-100 text-stone-400 cursor-not-allowed'
              }`}
              title="Send message (Enter)"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between text-[10px] text-stone-400 px-1">
            <span>Press <kbd className="px-1 py-0.5 rounded bg-stone-200 text-stone-600 font-mono">Enter</kbd> to send</span>
            <span>Google Gemini AI • Nagpur Event Intelligence</span>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
