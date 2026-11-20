'use client';

import React, { useState, useEffect } from 'react';
import { Search, X, Sparkles, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { SERVICE_CATEGORIES } from '@/lib/data/servicesData';
import { ServiceCategory } from '@/lib/types/service';

interface SearchSectionProps {
  onSelectCategory: (category: ServiceCategory) => void;
  selectedOccasion: string | null;
  onSelectOccasion: (occId: string | null) => void;
}

const PLACEHOLDER_QUERIES = [
  "Search 'birthday balloon ring decoration'...",
  "Search 'wedding mandap & reception stage'...",
  "Search 'fresh marigold & jasmine flower setup'...",
  "Search 'catering & live chaat counters'...",
  "Search 'JBL line-array sound & party DJ'...",
  "Search 'waterproof German tent & shamiana'...",
  "Search 'candid wedding photographer in Nagpur'...",
  "Search 'home pooja & Satyanarayan decor'...",
];

export default function SearchSection({
  onSelectCategory,
  selectedOccasion,
  onSelectOccasion,
}: SearchSectionProps) {
  const [query, setQuery] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  // Cycle placeholder query every 3.5 seconds
  useEffect(() => {
    if (isFocused) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDER_QUERIES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isFocused]);

  const filteredCategories = query.trim()
    ? SERVICE_CATEGORIES.filter(
        (cat) =>
          cat.title.toLowerCase().includes(query.toLowerCase()) ||
          cat.tagline.toLowerCase().includes(query.toLowerCase()) ||
          cat.description.toLowerCase().includes(query.toLowerCase()) ||
          cat.popularFor.some((p) => p.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-6">
      <div className="relative">
        {/* Search Input Box */}
        <div
          className={`flex items-center gap-3 bg-white rounded-2xl p-2 sm:p-2.5 border transition-all shadow-xs ${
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
              <span className="font-mono bg-stone-100 px-1.5 py-0.5 rounded text-[11px]">Nagpur</span>
            </div>
          )}
        </div>

        {/* Live Search Results Dropdown */}
        {isFocused && query.trim().length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-stone-100 p-2 z-30 max-h-80 overflow-y-auto animate-fade-in">
            {filteredCategories.length === 0 ? (
              <div className="p-4 text-center">
                <p className="text-sm font-medium text-stone-700">
                  No exact service category matched &quot;{query}&quot;
                </p>
                <p className="text-xs text-stone-400 mt-1">
                  Try searching &quot;Birthday&quot;, &quot;Flowers&quot;, &quot;Mandap&quot;, or &quot;Catering&quot;
                </p>
              </div>
            ) : (
              <div>
                <p className="px-3 py-1.5 text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                  Service Categories ({filteredCategories.length})
                </p>
                {filteredCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      onSelectCategory(cat);
                      setQuery('');
                    }}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-stone-50 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-stone-900 group-hover:text-brand-600 transition-colors truncate">
                          {cat.title}
                        </p>
                        <p className="text-xs text-stone-500 truncate">{cat.tagline}</p>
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

      {/* Quick Filter Badges */}
      <div className="flex items-center gap-2 mt-3 overflow-x-auto no-scrollbar pb-1">
        <span className="text-xs text-stone-400 font-medium whitespace-nowrap pl-0.5">
          Popular:
        </span>
        {[
          { label: '🎂 Birthday Decor', id: 'birthday-decor' },
          { label: '🌸 Fresh Flowers', id: 'flower-decor' },
          { label: '🎈 Balloon Arches', id: 'balloon-decor' },
          { label: '⛺ Mandap & Tents', id: 'tent-shamiana-mandap' },
          { label: '🍛 Catering & Chaat', id: 'catering-services' },
          { label: '🎧 DJ & Sound', id: 'sound-and-dj' },
          { label: '📸 Candid Photo & 4K', id: 'photo-video' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => {
              const matched = SERVICE_CATEGORIES.find((c) => c.id === item.id);
              if (matched) onSelectCategory(matched);
            }}
            className="text-xs font-medium text-stone-600 hover:text-stone-900 bg-white hover:bg-stone-50 border border-stone-200/80 rounded-full px-3 py-1.5 whitespace-nowrap transition-colors shadow-2xs"
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
}
