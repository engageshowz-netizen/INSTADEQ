'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, Check, ArrowRight } from 'lucide-react';
import {
  searchEvents,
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
    <div ref={containerRef} className="relative w-full">
      {/* Smart Autocomplete Search Bar */}
      <div className="relative">
        <div className="flex items-center gap-2.5 w-full rounded-xl px-3.5 py-2.5 bg-white border border-stone-300 focus-within:border-stone-900 focus-within:ring-2 focus-within:ring-stone-900/5 transition-all">
          <Search className="w-4 h-4 text-stone-400 flex-shrink-0" />
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsOpen(true)}
            placeholder="Search occasion (e.g. Birthday, Sangeet, House Party, Corporate, Pooja...)"
            className="w-full bg-transparent text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none font-medium"
          />
          {selectedOccasion && !isOpen && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md whitespace-nowrap">
              <Check className="w-2.5 h-2.5 stroke-[3]" />
              Selected
            </span>
          )}
          {inputValue && (
            <button
              type="button"
              onClick={() => {
                setInputValue('');
                onSelectOccasion('', 'general');
                setIsOpen(true);
              }}
              className="p-0.5 rounded-full text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Autocomplete Dropdown List */}
        {isOpen && (
          <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl border border-stone-200 shadow-xl z-50 max-h-64 overflow-y-auto no-scrollbar py-1 divide-y divide-stone-100">
            {matchingEvents.length > 0 ? (
              matchingEvents.map((item) => {
                const isSelected = selectedOccasion.toLowerCase() === item.name.toLowerCase();
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.name)}
                    className={`w-full px-3.5 py-2 text-left flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-stone-100 text-stone-900 font-semibold'
                        : 'hover:bg-stone-50 text-stone-800'
                    }`}
                  >
                    <div className="min-w-0 pr-2 flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-medium text-stone-900 truncate">
                        {item.name}
                      </span>
                      <span className="text-[10px] font-medium text-stone-400 bg-stone-100 px-1.5 py-0.5 rounded">
                        {item.category}
                      </span>
                    </div>

                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    )}
                  </button>
                );
              })
            ) : (
              <div className="p-3 text-center text-xs text-stone-500">
                <span>No exact match. </span>
                <button
                  type="button"
                  onClick={() => handleSelect(inputValue.trim())}
                  className="font-semibold text-stone-900 underline ml-1 cursor-pointer"
                >
                  Use &ldquo;{inputValue.trim()}&rdquo;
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
                  className="w-full px-3.5 py-2 text-left text-xs font-semibold text-stone-800 hover:bg-stone-50 flex items-center justify-between border-t border-stone-100 cursor-pointer bg-stone-50/50"
                >
                  <span>Use custom: &ldquo;{inputValue.trim()}&rdquo;</span>
                  <ArrowRight className="w-3.5 h-3.5 text-stone-500" />
                </button>
              )}
          </div>
        )}
      </div>
    </div>
  );
}
