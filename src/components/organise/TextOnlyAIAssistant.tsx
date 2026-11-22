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
  Edit3
} from 'lucide-react';
import { generateAITextPlan } from '@/lib/data/aiTextCurator';

interface TextOnlyAIAssistantProps {
  occasion: string;
  guestCount: string;
  locality?: string;
  venueStatus?: 'have_venue' | 'need_venue';
  requirementsText: string;
  onChangeText: (newText: string) => void;
}

const QUICK_PROMPTS = [
  'Add 2 bouncers & entry security',
  '100% Pure Veg Catering',
  'Add Live Chaat Counter',
  'Add Live DJ & Party Lights',
  'Budget-Friendly Essentials',
  'Grand Luxury VIP Setup',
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
  const [hasCopied, setHasCopied] = useState(false);
  const [lastPromptApplied, setLastPromptApplied] = useState('');

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Initialize or re-generate when occasion changes and text is empty
  useEffect(() => {
    if (!requirementsText || requirementsText.trim() === '') {
      handleGenerate(occasion, guestCount, '');
    }
  }, [occasion, guestCount, venueStatus]);

  const handleGenerate = async (
    targetOccasion: string,
    targetGuests: string,
    prompt: string
  ) => {
    setIsGenerating(true);
    setLastPromptApplied(prompt);

    // Call API or local fallback for fast response
    try {
      const res = await fetch('/api/ai-curate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          occasion: targetOccasion,
          guestCount: targetGuests,
          locality,
          venueStatus,
          userPrompt: prompt,
        }),
      });

      const data = await res.json();
      if (data.success && data.textPlan) {
        onChangeText(data.textPlan);
      } else {
        // Local generator fallback
        const fallback = generateAITextPlan({
          occasion: targetOccasion,
          guestCount: targetGuests,
          locality,
          venueStatus,
          userPrompt: prompt,
        });
        onChangeText(fallback);
      }
    } catch {
      const fallback = generateAITextPlan({
        occasion: targetOccasion,
        guestCount: targetGuests,
        locality,
        venueStatus,
        userPrompt: prompt,
      });
      onChangeText(fallback);
    } finally {
      setIsGenerating(false);
      setUserPrompt('');
    }
  };

  const handleApplyQuickPrompt = (quickText: string) => {
    handleGenerate(occasion, guestCount, quickText);
  };

  const handleManualSubmitPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userPrompt.trim()) return;
    handleGenerate(occasion, guestCount, userPrompt.trim());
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
    handleGenerate(occasion, guestCount, '');
  };

  const lineCount = requirementsText ? requirementsText.split('\n').length : 0;
  const wordCount = requirementsText ? requirementsText.trim().split(/\s+/).filter(Boolean).length : 0;

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-4">
      {/* 1. Header with Clean AI Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-3">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-stone-900 text-white text-[10px] font-bold uppercase tracking-wider mb-1.5">
            <Sparkles className="w-3 h-3 text-amber-400 fill-current" />
            <span>AI Event Assistant</span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-stone-900 tracking-tight">
            Not sure what you need? AI shortlists the setup for you
          </h3>
          <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">
            The AI drafted the complete checklist below for your &ldquo;{occasion}&rdquo;. You can click anywhere in the text to edit, delete items, or type your own requirements.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetToDefault}
          disabled={isGenerating}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 bg-white hover:bg-stone-100 border border-stone-300 px-3 py-1.5 rounded-xl transition-all cursor-pointer shadow-2xs self-start sm:self-auto"
          title="Regenerate default AI blueprint"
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
            placeholder="e.g. 'Make it pure veg, 2 bouncers, rooftop party under 40k budget'..."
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
                <span>Updating...</span>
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

      {/* 3. The Text Editor (100% Editable Text Area) */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-stone-800 flex items-center gap-1.5">
            <Edit3 className="w-3.5 h-3.5 text-[#E23744]" />
            <span>Event Requirements (AI Generated — Click to Edit)</span>
          </label>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-stone-400 font-medium hidden sm:inline">
              {lineCount} lines • {wordCount} words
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

        {/* Big Editable Text Area */}
        <div className="relative">
          <textarea
            ref={textareaRef}
            rows={14}
            value={requirementsText}
            onChange={(e) => onChangeText(e.target.value)}
            disabled={isGenerating}
            placeholder="AI will generate your requirements here. You can also type directly into this box..."
            className="w-full text-xs font-mono leading-relaxed p-4 rounded-2xl border-2 border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 shadow-inner resize-y transition-all"
          />

          {isGenerating && (
            <div className="absolute inset-0 bg-white/70 backdrop-blur-2xs rounded-2xl flex flex-col items-center justify-center gap-2">
              <RefreshCw className="w-6 h-6 text-stone-900 animate-spin" />
              <span className="text-xs font-bold text-stone-900">
                AI is generating your event plan...
              </span>
            </div>
          )}
        </div>

        <p className="text-[10px] text-stone-500 leading-normal">
          This text will be sent directly to certified event organisers in Nagpur. They will prepare their exact item quotations within your budget based on what you have written above.
        </p>
      </div>
    </div>
  );
}
