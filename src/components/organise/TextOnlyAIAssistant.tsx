'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  Send,
  Sliders,
  RotateCcw,
  Edit3,
  Bot
} from 'lucide-react';
import { generateAITextPlan } from '@/lib/data/aiTextCurator';

interface TextOnlyAIAssistantProps {
  occasion: string;
  guestCount: string;
  locality?: string;
  venueStatus?: 'have_venue' | 'need_venue';
  requirementsText: string;
  onChangeText: (newText: string) => void;
  autoGenerateOnSpecChange?: boolean;
}

const QUICK_PROMPTS = [
  'Make it shorter & simpler',
  'Add 2 bouncers & entry security',
  '100% Pure Veg / Jain',
  'Add Live Chaat Counter',
  'No Food (Decor & Sound Only)',
  'Budget Under ₹25,000',
  'Grand / VIP Setup',
];

export default function TextOnlyAIAssistant({
  occasion,
  guestCount,
  locality = 'Nagpur',
  venueStatus = 'have_venue',
  requirementsText,
  onChangeText,
}: TextOnlyAIAssistantProps) {
  const [userPrompt, setUserPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [hasCopied, setHasCopied] = useState(false);
  const [lastGeneratedSpec, setLastGeneratedSpec] = useState('');

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const streamTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Clear streaming timer on unmount
  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    };
  }, []);

  const streamTextIntoEditor = (fullText: string) => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    setIsStreaming(true);
    onChangeText('');
    let index = 0;
    const len = fullText.length;
    // Dynamic typing speed: completes in ~1.1 to 1.5 seconds regardless of length
    const step = Math.max(3, Math.floor(len / 40));
    const interval = 22;

    streamTimerRef.current = setInterval(() => {
      index += step;
      if (index >= len) {
        if (streamTimerRef.current) clearInterval(streamTimerRef.current);
        onChangeText(fullText);
        setIsStreaming(false);
        setIsGenerating(false);
      } else {
        onChangeText(fullText.slice(0, index));
      }
    }, interval);
  };

  const handleGenerate = async (
    targetOccasion: string,
    targetGuests: string,
    targetVenueStatus: 'have_venue' | 'need_venue',
    prompt: string
  ) => {
    setIsGenerating(true);
    setLastGeneratedSpec(`${targetOccasion} • ${targetGuests}`);

    try {
      const res = await fetch('/api/ai-curate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          occasion: targetOccasion,
          guestCount: targetGuests,
          locality,
          venueStatus: targetVenueStatus,
          userPrompt: prompt,
        }),
      });

      const data = await res.json();
      if (data.success && data.textPlan) {
        streamTextIntoEditor(data.textPlan);
      } else {
        const fallback = generateAITextPlan({
          occasion: targetOccasion,
          guestCount: targetGuests,
          locality,
          venueStatus: targetVenueStatus,
          userPrompt: prompt,
        });
        streamTextIntoEditor(fallback);
      }
    } catch {
      const fallback = generateAITextPlan({
        occasion: targetOccasion,
        guestCount: targetGuests,
        locality,
        venueStatus: targetVenueStatus,
        userPrompt: prompt,
      });
      streamTextIntoEditor(fallback);
    } finally {
      setUserPrompt('');
    }
  };

  // When specifications change and text hasn't been generated yet, or when user switches occasion
  useEffect(() => {
    const currentSpec = `${occasion} • ${guestCount}`;
    if (!requirementsText || requirementsText.trim() === '') {
      handleGenerate(occasion, guestCount, venueStatus, '');
    } else if (lastGeneratedSpec && lastGeneratedSpec !== currentSpec && !isGenerating) {
      handleGenerate(occasion, guestCount, venueStatus, '');
    }
  }, [occasion, guestCount, venueStatus]);

  const handleApplyQuickPrompt = (quickText: string) => {
    handleGenerate(occasion, guestCount, venueStatus, quickText);
  };

  const handleManualSubmitPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userPrompt.trim()) return;
    handleGenerate(occasion, guestCount, venueStatus, userPrompt.trim());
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

  const handleResetToDefault = () => {
    handleGenerate(occasion, guestCount, venueStatus, '');
  };

  const lineCount = requirementsText ? requirementsText.split('\n').filter(Boolean).length : 0;
  const wordCount = requirementsText ? requirementsText.trim().split(/\s+/).filter(Boolean).length : 0;

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-4">
      {/* 1. Header with Active AI Agent Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-3">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-stone-900 text-white text-[10px] font-bold uppercase tracking-wider mb-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>AI Event Curator (Live)</span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-stone-900 tracking-tight">
            Shortlisted Setup Requirements
          </h3>
          <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">
            AI generated this concise checklist based on your selected specifications: <strong className="text-stone-800">{occasion}</strong> ({guestCount}, {venueStatus === 'need_venue' ? 'Need Venue' : 'Have Venue'}). Click anywhere inside to edit.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetToDefault}
          disabled={isGenerating}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 hover:text-stone-900 bg-white hover:bg-stone-100 border border-stone-300 px-3 py-1.5 rounded-xl transition-all cursor-pointer shadow-2xs self-start sm:self-auto disabled:opacity-50"
          title="Regenerate plan with AI"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
          <span>Regenerate with AI</span>
        </button>
      </div>

      {/* 2. Text-Based AI Prompt Bar (Tell AI what to add / customize) */}
      <div className="space-y-2">
        <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wide">
          Tell AI What To Adjust (Optional)
        </label>
        <form onSubmit={handleManualSubmitPrompt} className="flex gap-2">
          <input
            type="text"
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            placeholder="e.g. 'Make it pure veg, 2 bouncers, live chaat' or 'no food, decor only'..."
            disabled={isGenerating}
            className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-medium disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isGenerating || !userPrompt.trim()}
            className="inline-flex items-center gap-1.5 bg-stone-900 hover:bg-black text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Update with AI</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleApplyQuickPrompt(prompt)}
              disabled={isGenerating}
              className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white hover:bg-stone-100 text-stone-700 border border-stone-200 transition-all cursor-pointer shadow-2xs hover:border-stone-400 disabled:opacity-50"
            >
              + {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* 3. The Text Editor (Short, Punchy & 100% Editable) */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
              <Edit3 className="w-3.5 h-3.5 text-[#E23744]" />
              <span>Event Requirements (AI Generated — Click to Edit)</span>
            </label>
            {isStreaming && (
              <span className="text-[10px] text-[#E23744] font-bold animate-pulse">
                • Streaming from AI...
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-stone-400 font-medium hidden sm:inline">
              {lineCount} items • {wordCount} words
            </span>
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
        </div>

        {/* Compact Editable Text Area */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            rows={6}
            value={requirementsText}
            onChange={(e) => onChangeText(e.target.value)}
            disabled={isGenerating && !isStreaming}
            placeholder="Select your specifications above to generate your setup plan with AI..."
            className="w-full text-xs font-mono leading-relaxed p-3.5 rounded-2xl border-2 border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 shadow-inner resize-y transition-all"
          />

          {isGenerating && !isStreaming && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-2xs rounded-2xl flex flex-col items-center justify-center gap-2">
              <RefreshCw className="w-6 h-6 text-stone-900 animate-spin" />
              <span className="text-xs font-bold text-stone-900">
                AI is generating customized requirements for {occasion}...
              </span>
            </div>
          )}
        </div>

        <p className="text-[10px] text-stone-500 leading-normal">
          This checklist is sent directly to certified event organisers in Nagpur. You can edit any sentence or add custom notes before posting.
        </p>
      </div>
    </div>
  );
}
