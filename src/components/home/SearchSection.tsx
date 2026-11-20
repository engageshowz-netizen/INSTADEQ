'use client';

import React, { useState, useEffect } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface SearchSectionProps {
  onSelectCategory: (category: CoreServiceOption) => void;
  selectedFilter: string | null;
  onSelectFilter: (id: string | null) => void;
}

const PLACEHOLDER_QUERIES = [
  "Search 'Decoration — balloons, flowers, wedding mandaps'...",
  "Search 'Tents — German hangars, shamianas, canopies'...",
  "Search 'Catering — live chaat counters, authentic thali'...",
  "Search 'DJ — JBL line arrays, party DJs, stage lighting'...",
  "Search 'Photography — candid wedding photos, 4K drones'...",
];

export default function SearchSection({
  onSelectCategory,
  selectedFilter,
  onSelectFilter,
}: SearchSectionProps) {
  const [query, setQuery] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (isFocused) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDER_QUERIES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isFocused]);

  const filteredServices = query.trim()
    ? FIVE_CORE_SERVICES.filter(
        (s) =>
          s.title.toLowerCase().includes(query.toLowerCase()) ||
          s.tagline.toLowerCase().includes(query.toLowerCase()) ||
          s.description.toLowerCase().includes(query.toLowerCase()) ||
          s.subOptions.some((sub) =>
            sub.name.toLowerCase().includes(query.toLowerCase()) ||
            sub.description.toLowerCase().includes(query.toLowerCase())
          )
      )
    : [];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-6">
      <div className="relative">
        {/* Search Input Box */}
        <div
          className={`flex items-center gap-3 bg-white rounded-2xl p-2 sm:p-2.5 border transition-all shadow-subtle ${
            isFocused
              ? 'border-brand-500 ring-4 ring-brand-500/10 shadow-md'
              : 'border-stone-200/90 hover:border-stone-300'
          }`}
        >
          <div className="pl-2 text-stone-400">
            <Search className="w-5 h-5 text-brand-600" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 250)}
            placeholder={PLACEHOLDER_QUERIES[placeholderIndex]}
            className="w-full bg-transparent text-sm sm:text-base text-stone-900 placeholder-stone-400 focus:outline-none"
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              className="p-1.5 rounded-full hover:bg-stone-100 text-stone-400 hover:text-stone-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <div className="hidden sm:flex items-center gap-1 pr-2 text-xs text-stone-400">
              <span className="font-mono bg-stone-100 px-2 py-0.5 rounded text-[11px] font-semibold text-stone-600">
                Nagpur
              </span>
            </div>
          )}
        </div>

        {/* Live Search Suggestions Dropdown */}
        {isFocused && query.trim().length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-stone-100 p-2 z-30 max-h-80 overflow-y-auto animate-fade-in">
            {filteredServices.length === 0 ? (
              <div className="p-4 text-center">
                <p className="text-sm font-medium text-stone-700">
                  No exact match for &quot;{query}&quot;
                </p>
                <p className="text-xs text-stone-400 mt-1">
                  Try searching &quot;Decoration&quot;, &quot;Tents&quot;, &quot;Catering&quot;, &quot;DJ&quot;, or &quot;Photography&quot;
                </p>
              </div>
            ) : (
              <div>
                <p className="px-3 py-1.5 text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                  Event Essentials ({filteredServices.length})
                </p>
                {filteredServices.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => {
                      onSelectCategory(service);
                      setQuery('');
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-stone-50 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-stone-900 group-hover:text-brand-600 transition-colors truncate">
                          {service.title}
                        </p>
                        <p className="text-xs text-stone-500 truncate">{service.tagline}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-stone-300 group-hover:text-brand-600 flex-shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* The 5 Filter Chips */}
      <div className="flex items-center gap-2 mt-3.5 overflow-x-auto no-scrollbar pb-1">
        <button
          onClick={() => onSelectFilter(null)}
          className={`text-xs font-semibold px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all ${
            selectedFilter === null
              ? 'bg-stone-900 text-white shadow-xs'
              : 'bg-white hover:bg-stone-50 text-stone-600 border border-stone-200/80 shadow-subtle'
          }`}
        >
          All (5 Options)
        </button>

        {[
          { id: 'decoration', label: '🎈 Decoration' },
          { id: 'tents', label: '🎪 Tents' },
          { id: 'catering', label: '🍛 Catering' },
          { id: 'dj', label: '🎧 DJ & Sound' },
          { id: 'photography', label: '📸 Photography' },
        ].map((item) => {
          const isSelected = selectedFilter === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectFilter(isSelected ? null : item.id)}
              className={`text-xs font-semibold px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-brand-600 text-white shadow-xs ring-2 ring-brand-500/20'
                  : 'bg-white hover:bg-stone-50 text-stone-700 border border-stone-200/80 shadow-subtle hover:border-stone-300'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
