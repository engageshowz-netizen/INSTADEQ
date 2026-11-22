'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, Check, ArrowRight } from 'lucide-react';
import {
  ALL_EVENT_OCCASIONS,
  TOP_POPULAR_OCCASIONS,
  searchEvents,
  EventOccasionItem,
  getEventArchetype,
  EventArchetype,
} from '@/lib/data/occasionsData';

interface OccasionSelectorProps {
  selectedOccasion: string;
  onSelectOccasion: (occasionName: string, archetype: EventArchetype) => void;
}

export default function OccasionSelector({
  selectedOccasion,
  onSelectOccasion,
}: OccasionSelectorProps) {
  const [inputValue, setInputValue] = useState<string>(selectedOccasion || '');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync internal input value if external selectedOccasion changes
  useEffect(() => {
    if (selectedOccasion) {
      setInputValue(selectedOccasion);
    }
  }, [selectedOccasion]);

  // Click outside listener to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute live matches as user types
  const matchingEvents = useMemo(() => {
    return searchEvents(inputValue, 8);
  }, [inputValue]);

  const handleSelect = (eventName: string) => {
    const trimmed = eventName.trim();
    if (!trimmed) return;
    setInputValue(trimmed);
    setIsOpen(false);
    const archetype = getEventArchetype(trimmed);
    onSelectOccasion(trimmed, archetype);
  };

  // ONLY updates input and dropdown filter — NEVER triggers parent state or AI on keystrokes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    setIsOpen(true);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (matchingEvents.length > 0) {
        handleSelect(matchingEvents[0].name);
      } else if (inputValue.trim()) {
        handleSelect(inputValue.trim());
      }
    }
  };

  return (
    <div ref={containerRef} className="relative w-full space-y-2.5">
      {/* 1. Smart Autocomplete Search Bar */}
      <div className="relative">
        <div className="flex items-center gap-2.5 w-full rounded-2xl px-4 py-3 bg-white border border-stone-300 focus-within:border-black focus-within:ring-2 focus-within:ring-black/5 shadow-2xs transition-all">
          <Search className="w-4.5 h-4.5 text-stone-400 flex-shrink-0" />
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsOpen(true)}
            placeholder="Search or type event (e.g. Office Party, Conference, House Party, Pooja, Wedding...)"
            className="w-full bg-transparent text-sm text-stone-900 placeholder-stone-400 focus:outline-none font-medium"
          />
          {inputValue && (
            <button
              type="button"
              onClick={() => {
                setInputValue('');
                setIsOpen(true);
              }}
              className="p-1 rounded-full text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 2. Autocomplete Dropdown List */}
        {isOpen && (
          <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-2xl border border-stone-200 shadow-xl z-50 max-h-72 overflow-y-auto no-scrollbar py-1 divide-y divide-stone-100">
            {matchingEvents.length > 0 ? (
              matchingEvents.map((item) => {
                const isSelected = selectedOccasion.toLowerCase() === item.name.toLowerCase();
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.name)}
                    className={`w-full px-4 py-2.5 text-left flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-stone-100 text-stone-900 font-bold'
                        : 'hover:bg-stone-50 text-stone-800'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-stone-900 truncate">
                          {item.name}
                        </span>
                        <span className="text-[10px] font-medium text-stone-400 uppercase tracking-wider bg-stone-100 px-1.5 py-0.5 rounded">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-500 truncate mt-0.5">
                        {item.keywords.split(' ').slice(0, 6).join(', ')}
                      </p>
                    </div>

                    {isSelected && (
                      <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    )}
                  </button>
                );
              })
            ) : (
              <div className="p-3.5 text-center text-xs text-stone-500">
                <span>No exact standard match. </span>
                <button
                  type="button"
                  onClick={() => handleSelect(inputValue.trim())}
                  className="font-bold text-stone-900 underline ml-1 cursor-pointer"
                >
                  Use &ldquo;{inputValue.trim()}&rdquo; as custom event
                </button>
              </div>
            )}

            {inputValue.trim() &&
              !matchingEvents.some(
                (m) => m.name.toLowerCase() === inputValue.trim().toLowerCase()
              ) && (
                <button
                  type="button"
                  onClick={() => handleSelect(inputValue.trim())}
                  className="w-full px-4 py-2.5 text-left text-xs font-semibold text-stone-800 hover:bg-stone-50 flex items-center justify-between border-t border-stone-100 cursor-pointer bg-stone-50/50"
                >
                  <span>Use custom event: &ldquo;{inputValue.trim()}&rdquo;</span>
                  <ArrowRight className="w-3.5 h-3.5 text-stone-500" />
                </button>
              )}
          </div>
        )}
      </div>

      {/* 3. Popular Quick-Select Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        <span className="text-[11px] font-semibold text-stone-400 whitespace-nowrap pl-1">
          Quick select:
        </span>
        {TOP_POPULAR_OCCASIONS.map((occ) => {
          const isSelected = selectedOccasion.toLowerCase() === occ.toLowerCase();
          return (
            <button
              key={occ}
              type="button"
              onClick={() => handleSelect(occ)}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer flex-shrink-0 ${
                isSelected
                  ? 'bg-stone-900 text-white shadow-xs font-semibold'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900'
              }`}
            >
              {occ}
            </button>
          );
        })}
      </div>

      {/* 4. Active Selection Indicator */}
      {selectedOccasion && (
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-[11px] text-stone-500">Selected Event:</span>
            <span className="inline-flex items-center gap-1 font-bold text-stone-900 bg-stone-100 border border-stone-200 px-2.5 py-0.5 rounded-full text-[11px]">
              <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />
              <span>{selectedOccasion}</span>
            </span>
          </div>
          <span className="text-[10px] text-stone-400 font-medium">
            Press Enter or click match to select
          </span>
        </div>
      )}
    </div>
  );
}
