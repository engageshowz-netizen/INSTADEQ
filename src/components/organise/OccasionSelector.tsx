'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  Sparkles,
  Check,
  ChevronRight,
  Filter
} from 'lucide-react';
import {
  ALL_EVENT_OCCASIONS,
  OCCASION_CATEGORIES,
  EventOccasion
} from '@/lib/data/occasionsData';

interface OccasionSelectorProps {
  selectedOccasion: string;
  customOccasionDetails?: string;
  onSelectOccasion: (occasionName: string) => void;
  onCustomDetailsChange?: (details: string) => void;
}

export default function OccasionSelector({
  selectedOccasion,
  customOccasionDetails = '',
  onSelectOccasion,
  onCustomDetailsChange,
}: OccasionSelectorProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter occasions by active category and search query
  const filteredOccasions = useMemo(() => {
    let list = ALL_EVENT_OCCASIONS;

    if (activeCategory !== 'all') {
      list = list.filter((item) => item.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q)
      );
    }

    return list;
  }, [activeCategory, searchQuery]);

  const isCustomSelected =
    selectedOccasion === 'Custom / Other Celebration' ||
    !ALL_EVENT_OCCASIONS.some((o) => o.name === selectedOccasion);

  return (
    <div className="space-y-4">
      {/* 1. Instant Occasion Search Bar */}
      <div className="relative">
        <div className="flex items-center gap-2.5 w-full rounded-2xl px-3.5 py-2.5 bg-white border border-stone-300 focus-within:border-black focus-within:ring-2 focus-within:ring-black/5 shadow-2xs transition-all">
          <Search className="w-4 h-4 text-stone-400 flex-shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search occasion (e.g. Haldi, Vastu, Baby Shower, 1st Birthday, Corporate...)"
            className="w-full bg-transparent text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none font-medium"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="p-1 rounded-full text-stone-400 hover:text-stone-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Occasion Category Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
        {OCCASION_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategory(cat.id);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex-shrink-0 ${
                isActive
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-600 hover:text-stone-900'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* 3. Grid of Occasions */}
      {filteredOccasions.length === 0 ? (
        <div className="p-6 text-center rounded-2xl bg-white border border-stone-200 text-xs text-stone-500 space-y-2">
          <p className="font-semibold text-stone-800">
            No standard event found matching &ldquo;{searchQuery}&rdquo;
          </p>
          <p>
            You can select <strong>Custom / Other Celebration</strong> below and type your exact event ask!
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectOccasion('Custom / Other Celebration');
              if (onCustomDetailsChange && searchQuery) {
                onCustomDetailsChange(searchQuery);
              }
            }}
            className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-bold"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Use &ldquo;{searchQuery}&rdquo; as Custom Event</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 max-h-84 overflow-y-auto pr-1 no-scrollbar">
          {filteredOccasions.map((occ) => {
            const isSelected = selectedOccasion === occ.name;
            return (
              <button
                key={occ.id}
                type="button"
                onClick={() => onSelectOccasion(occ.name)}
                className={`p-3 rounded-2xl text-left transition-all duration-200 cursor-pointer flex flex-col justify-between border relative group ${
                  isSelected
                    ? 'bg-stone-900 text-white border-stone-900 ring-2 ring-stone-900 shadow-md'
                    : 'bg-white hover:bg-stone-50 text-stone-800 border-stone-200 hover:border-stone-300 shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5 mb-1.5">
                    <span className="text-xl">{occ.icon}</span>
                    <div className="flex items-center gap-1">
                      {occ.popular && (
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase tracking-wider ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          Popular
                        </span>
                      )}
                      {isSelected && (
                        <span className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center flex-shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                      )}
                    </div>
                  </div>

                  <h4
                    className={`text-xs font-bold leading-snug line-clamp-1 ${
                      isSelected ? 'text-white' : 'text-stone-900'
                    }`}
                  >
                    {occ.name}
                  </h4>
                  <p
                    className={`text-[10px] mt-0.5 leading-tight line-clamp-1 ${
                      isSelected ? 'text-stone-300' : 'text-stone-500'
                    }`}
                  >
                    {occ.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* 4. Custom Event Description Input if Custom / Other Celebration is Selected */}
      {isCustomSelected && (
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs space-y-2 animate-fade-in">
          <label className="block text-[11px] font-bold text-amber-900">
            ✨ Tell us your specific occasion or theme:
          </label>
          <input
            type="text"
            value={customOccasionDetails}
            onChange={(e) => {
              if (onCustomDetailsChange) onCustomDetailsChange(e.target.value);
            }}
            placeholder="e.g. Arangetram / Classical Debut, Pet Birthday Bash, Golden Jubilee Vows, Startup Demo Day..."
            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-amber-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-medium"
          />
          <p className="text-[10px] text-amber-800">
            Organisers will tailor the setup, staging, decor and crew specifically for this event.
          </p>
        </div>
      )}

      {/* 5. Selected Occasion Badge Summary */}
      <div className="flex items-center justify-between pt-1 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-stone-500">Selected Occasion:</span>
          <span className="inline-flex items-center gap-1 font-bold text-stone-900 bg-stone-100 px-2.5 py-1 rounded-full text-[11px] border border-stone-200">
            <span>{selectedOccasion}</span>
            {customOccasionDetails && isCustomSelected && (
              <span className="text-stone-500 font-normal">({customOccasionDetails})</span>
            )}
          </span>
        </div>
        <span className="text-[10px] text-stone-400">
          {filteredOccasions.length} of {ALL_EVENT_OCCASIONS.length} occasions
        </span>
      </div>
    </div>
  );
}
