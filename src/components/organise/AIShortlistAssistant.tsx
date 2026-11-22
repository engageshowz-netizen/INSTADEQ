'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Check,
  RefreshCw,
  Plus,
  Info,
  Sliders,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { EventArchetype } from '@/lib/data/occasionsData';
import {
  generateAIBlueprint,
  AIBlueprintTier,
  AIEventBlueprint
} from '@/lib/data/aiBlueprintService';

interface AIShortlistAssistantProps {
  eventName: string;
  archetype: EventArchetype;
  guestCount?: string;
  onApplyBlueprint: (blueprint: {
    section1: string;
    section2: string;
    section3: string;
    section4: string;
  }) => void;
}

export default function AIShortlistAssistant({
  eventName,
  archetype,
  guestCount = '50 - 150 guests',
  onApplyBlueprint,
}: AIShortlistAssistantProps) {
  const [selectedTier, setSelectedTier] = useState<AIBlueprintTier>('standard');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [hasApplied, setHasApplied] = useState<boolean>(false);

  // Active blueprint computed from current selection
  const blueprint: AIEventBlueprint = React.useMemo(() => {
    return generateAIBlueprint(eventName, archetype, selectedTier, guestCount);
  }, [eventName, archetype, selectedTier, guestCount]);

  // Selected included items for interactive toggle
  const [activeItems, setActiveItems] = useState<string[]>(blueprint.includedItems);

  // Update active items when tier or blueprint changes
  React.useEffect(() => {
    setActiveItems(blueprint.includedItems);
  }, [blueprint]);

  const handleToggleItem = (itemText: string) => {
    let updated: string[];
    if (activeItems.includes(itemText)) {
      updated = activeItems.filter((i) => i !== itemText);
    } else {
      updated = [...activeItems, itemText];
    }
    setActiveItems(updated);
  };

  const handleApply = (tierToApply: AIBlueprintTier = selectedTier) => {
    setIsGenerating(true);
    setTimeout(() => {
      const bp = generateAIBlueprint(eventName, archetype, tierToApply, guestCount);
      onApplyBlueprint({
        section1: bp.section1,
        section2: bp.section2,
        section3: bp.section3,
        section4: bp.section4,
      });
      setIsGenerating(false);
      setHasApplied(true);
    }, 400);
  };

  return (
    <div className="rounded-3xl bg-stone-900 text-white p-5 sm:p-6 shadow-xl border border-stone-800 space-y-4">
      {/* 1. Header with Clean AI Badge */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-stone-200 text-[11px] font-bold uppercase tracking-wider border border-white/10 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 fill-current" />
            <span>AI Event Curator</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
            Not sure what you need for &ldquo;{eventName}&rdquo;?
          </h3>
          <p className="text-xs text-stone-300 mt-1 leading-relaxed">
            Many customers finalize their setup once they see a curated list. Let AI shortlist the ideal setup for your {guestCount}, which you can freely customize.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 transition-colors cursor-pointer flex-shrink-0"
          title={isExpanded ? 'Collapse AI assistant' : 'Expand AI assistant'}
        >
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-4 pt-1 animate-fade-in">
          {/* 2. Tier Selection (Vibe selector) */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-400">
              Select Package Tier:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'standard', label: 'Recommended', sub: 'Balanced & Popular' },
                  { id: 'budget', label: 'Smart Essentials', sub: 'Cost-Effective' },
                  { id: 'luxury', label: 'Grand / Luxury', sub: '5-Star Impact' },
                ] as const
              ).map((tier) => {
                const isSelected = selectedTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => {
                      setSelectedTier(tier.id);
                      handleApply(tier.id);
                    }}
                    className={`p-2.5 rounded-2xl text-left transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-white text-stone-900 border-white shadow-md'
                        : 'bg-white/5 hover:bg-white/10 text-stone-300 border-white/10'
                    }`}
                  >
                    <span className="block text-xs font-bold leading-tight">
                      {tier.label}
                    </span>
                    <span
                      className={`block text-[10px] mt-0.5 leading-tight ${
                        isSelected ? 'text-stone-500' : 'text-stone-400'
                      }`}
                    >
                      {tier.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Shortlist Checklist Preview */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-200">
                AI Shortlisted Services ({activeItems.length} items):
              </span>
              <span className="text-[10px] text-stone-400">Click to toggle on/off</span>
            </div>

            {/* Clickable check pills */}
            <div className="flex flex-wrap gap-1.5">
              {blueprint.includedItems.map((item) => {
                const isChecked = activeItems.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleToggleItem(item)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-all cursor-pointer flex items-center gap-1.5 ${
                      isChecked
                        ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/40'
                        : 'bg-white/5 text-stone-400 border-white/10 line-through opacity-60'
                    }`}
                  >
                    <Check
                      className={`w-3.5 h-3.5 ${
                        isChecked ? 'text-emerald-400 stroke-[3]' : 'text-stone-500'
                      }`}
                    />
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>

            {/* Suggested Add-ons */}
            {blueprint.suggestedAddons.length > 0 && (
              <div className="pt-2 border-t border-white/10">
                <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400 block mb-1.5">
                  Optional Add-Ons (Click to include):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {blueprint.suggestedAddons.map((addon) => {
                    const isChecked = activeItems.includes(addon);
                    return (
                      <button
                        key={addon}
                        type="button"
                        onClick={() => handleToggleItem(addon)}
                        className={`text-[11px] px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1 ${
                          isChecked
                            ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/40'
                            : 'bg-white/5 hover:bg-white/10 text-stone-300 border-white/15'
                        }`}
                      >
                        <Plus className="w-3 h-3 text-stone-400" />
                        <span>{addon}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Organizer Pro-Tip */}
            <div className="pt-2 flex items-start gap-2 text-[11px] text-stone-300 border-t border-white/10">
              <Info className="w-3.5 h-3.5 text-amber-300 flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Organizer Tip:</strong> {blueprint.organizerTip}
              </p>
            </div>
          </div>

          {/* 4. Action Button */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => handleApply(selectedTier)}
              disabled={isGenerating}
              className="px-5 py-2.5 rounded-full bg-white text-stone-900 hover:bg-stone-100 text-xs font-bold flex items-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-stone-900" />
                  <span>Curating Blueprint...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5 text-amber-600 fill-current" />
                  <span>
                    {hasApplied ? 'Re-Apply AI Shortlist to Form' : 'Auto-Fill Requirements with AI'}
                  </span>
                </>
              )}
            </button>

            {hasApplied && (
              <span className="text-[11px] text-emerald-300 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>Pre-filled below! Edit anytime</span>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
