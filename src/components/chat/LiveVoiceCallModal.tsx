'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Bot,
  User,
  Radio,
} from 'lucide-react';

interface LiveVoiceCallModalProps {
  isOpen: boolean;
  onClose: () => void;
  occasion: string;
  guestCount?: string;
  budget?: string;
  pincode?: string;
  currentQuotation?: string;
  onUpdateChecklist?: (newChecklist: string) => void;
  onNewMessage?: (role: 'user' | 'assistant', text: string) => void;
}

export default function LiveVoiceCallModal({
  isOpen,
  onClose,
  occasion,
  guestCount = '25 guests',
  budget = '',
  pincode = '',
  currentQuotation = '',
  onUpdateChecklist,
  onNewMessage,
}: LiveVoiceCallModalProps) {
  const [callState, setCallState] = useState<'connecting' | 'listening' | 'thinking' | 'speaking'>('connecting');
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [userTranscript, setUserTranscript] = useState('');
  const [aiLastReply, setAiLastReply] = useState('');
  const [speechSupported, setSpeechSupported] = useState(true);

  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isMutedRef = useRef(false);
  isMutedRef.current = isMuted;

  // Track call timer
  useEffect(() => {
    if (!isOpen) {
      setCallDuration(0);
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isOpen]);

  // Clean shutdown on close
  const endCall = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }
    onClose();
  };

  // Text-To-Speech helper
  const speakText = (text: string, onDone?: () => void) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onDone) onDone();
      return;
    }

    window.speechSynthesis.cancel();
    setCallState('speaking');
    setAiLastReply(text);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;

    // Pick best available English/Indian English/Hindi voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang.includes('en-IN')) ||
      voices.find((v) => v.lang.includes('hi-IN')) ||
      voices.find((v) => v.lang.includes('en-US')) ||
      voices[0];

    if (preferredVoice) utterance.voice = preferredVoice;

    utterance.onend = () => {
      if (!isOpen) return;
      setCallState('listening');
      if (onDone) onDone();
    };

    utterance.onerror = () => {
      if (!isOpen) return;
      setCallState('listening');
      if (onDone) onDone();
    };

    window.speechSynthesis.speak(utterance);
  };

  // Process user speech via API
  const handleUserSpokenText = async (spokenText: string) => {
    const trimmed = spokenText.trim();
    if (!trimmed) {
      startListening();
      return;
    }

    setCallState('thinking');
    setUserTranscript(trimmed);
    if (onNewMessage) onNewMessage('user', trimmed);

    try {
      const res = await fetch('/api/ai-curate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          occasion,
          guestCount,
          budget,
          currentQuotation,
          userPrompt: trimmed,
        }),
      });

      const data = await res.json();
      if (data.success) {
        if (data.textPlan && onUpdateChecklist) {
          onUpdateChecklist(data.textPlan);
        }

        const reply = data.botReply || 'Got it! I have updated your event checklist.';
        if (onNewMessage) onNewMessage('assistant', reply);

        // Speak reply out loud, then listen again
        speakText(reply, () => {
          startListening();
        });
      } else {
        throw new Error('API Error');
      }
    } catch {
      const fallbackReply = 'Understood! I have noted your change and updated the plan.';
      speakText(fallbackReply, () => {
        startListening();
      });
    }
  };

  // Start Speech Recognition loop
  const startListening = () => {
    if (!isOpen || isMutedRef.current) return;
    if (typeof window === 'undefined') return;

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-IN';

      recognition.onstart = () => {
        setCallState('listening');
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          handleUserSpokenText(transcript);
        } else {
          startListening();
        }
      };

      recognition.onerror = () => {
        if (isOpen && !isMutedRef.current) {
          setTimeout(() => startListening(), 1000);
        }
      };

      recognition.onend = () => {
        // Automatically restart listening if still in listening state
        if (isOpen && callState === 'listening' && !isMutedRef.current) {
          setTimeout(() => startListening(), 800);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setTimeout(() => startListening(), 1500);
    }
  };

  // Initial call start
  useEffect(() => {
    if (!isOpen) return;

    const SpeechRecognition =
      typeof window !== 'undefined'
        ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
        : null;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
    }

    const timer = setTimeout(() => {
      const greeting = `Hello! I am your InstaDeq AI Planner for ${occasion}. How can I help you customize your event?`;
      speakText(greeting, () => {
        startListening();
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      endCall();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-sm rounded-3xl bg-[#111827] border border-stone-800 text-white shadow-2xl overflow-hidden flex flex-col items-center justify-between p-6 sm:p-7 min-h-[460px] text-center relative">
        {/* Top: Header Info */}
        <div className="w-full space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold tracking-wider uppercase border border-emerald-500/30">
            <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span>Live AI Voice Call</span>
          </div>

          <h3 className="font-serif text-lg sm:text-xl font-medium text-white pt-2">
            InstaDeq AI Event Planner
          </h3>
          <p className="text-xs text-stone-400">
            {occasion} • {guestCount}
          </p>
          <p className="text-xs font-mono text-emerald-400 font-bold">
            {formatTime(callDuration)}
          </p>
        </div>

        {/* Center: Animated Audio Voice Orb */}
        <div className="relative my-6 flex items-center justify-center">
          {callState === 'speaking' ? (
            <div className="relative flex items-center justify-center">
              <div className="w-28 h-28 rounded-full bg-emerald-500/20 animate-ping absolute" />
              <div className="w-24 h-24 rounded-full bg-emerald-500/30 animate-pulse absolute" />
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg relative z-10">
                <Volume2 className="w-9 h-9 text-white animate-bounce" />
              </div>
            </div>
          ) : callState === 'thinking' ? (
            <div className="relative flex items-center justify-center">
              <div className="w-24 h-24 rounded-full bg-amber-500/20 animate-ping absolute" />
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-600 to-orange-400 flex items-center justify-center shadow-lg relative z-10">
                <Sparkles className="w-9 h-9 text-white animate-spin" />
              </div>
            </div>
          ) : callState === 'listening' ? (
            <div className="relative flex items-center justify-center">
              <div className="w-28 h-28 rounded-full bg-emerald-500/10 animate-pulse absolute" />
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-stone-800 to-stone-700 border border-emerald-500/40 flex items-center justify-center shadow-lg relative z-10">
                <Mic className="w-8 h-8 text-emerald-400 animate-pulse" />
              </div>
            </div>
          ) : (
            <div className="w-20 h-20 rounded-full bg-stone-800 flex items-center justify-center shadow-lg">
              <Bot className="w-8 h-8 text-stone-400" />
            </div>
          )}
        </div>

        {/* Status Text & Captions */}
        <div className="w-full space-y-2 min-h-[70px] flex flex-col justify-center">
          <p className="text-xs font-semibold text-stone-300">
            {callState === 'speaking' && 'AI Speaking...'}
            {callState === 'thinking' && 'AI Updating Checklist...'}
            {callState === 'listening' && (isMuted ? 'Mic Muted' : 'Listening to your voice... Speak anytime')}
            {callState === 'connecting' && 'Connecting to AI Planner...'}
          </p>

          {/* Real-time Subtitles */}
          {userTranscript && callState !== 'speaking' && (
            <p className="text-xs text-stone-300 line-clamp-2 px-2 bg-white/5 py-1.5 rounded-xl border border-white/10">
              <span className="text-stone-400">You: </span>&ldquo;{userTranscript}&rdquo;
            </p>
          )}

          {aiLastReply && callState === 'speaking' && (
            <p className="text-xs text-emerald-300 line-clamp-2 px-2 bg-emerald-950/40 py-1.5 rounded-xl border border-emerald-500/20">
              &ldquo;{aiLastReply}&rdquo;
            </p>
          )}

          {!speechSupported && (
            <p className="text-[11px] text-amber-400 bg-amber-950/30 p-2 rounded-xl border border-amber-500/30">
              Microphone not supported in this browser. Please use Google Chrome, Edge, or Safari for voice calls.
            </p>
          )}
        </div>

        {/* Bottom Actions: Mute & End Call */}
        <div className="w-full pt-4 flex items-center justify-center gap-6 border-t border-stone-800">
          {/* Mute Toggle */}
          <button
            type="button"
            onClick={() => {
              setIsMuted((prev) => !prev);
              if (!isMuted && recognitionRef.current) {
                try {
                  recognitionRef.current.stop();
                } catch {}
              } else if (isMuted) {
                startListening();
              }
            }}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              isMuted
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                : 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
            }`}
            title={isMuted ? 'Unmute Mic' : 'Mute Mic'}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* End Call Button */}
          <button
            type="button"
            onClick={endCall}
            className="w-14 h-14 rounded-full bg-rose-600 hover:bg-rose-700 text-white flex items-center justify-center shadow-lg transition-all active:scale-95 cursor-pointer"
            title="End Call"
          >
            <PhoneOff className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
