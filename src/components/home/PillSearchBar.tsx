'use client';

import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface PillSearchBarProps {
  onSelectCategory: (category: CoreServiceOption) => void;
  onSearchFilterChange?: (query: string) => void;
}

export default function PillSearchBar({
  onSelectCategory,
  onSearchFilterChange,
}: PillSearchBarProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (onSearchFilterChange) onSearchFilterChange(val);
  };

  const handleClear = () => {
    setQuery('');
    if (onSearchFilterChange) onSearchFilterChange('');
  };

  const handleQuickTagClick = (keyword: string) => {
    setQuery(keyword);
    if (onSearchFilterChange) onSearchFilterChange(keyword);
    const matched = FIVE_CORE_SERVICES.find(
      (s) =>
        s.title.toLowerCase().includes(keyword.toLowerCase()) ||
        s.id.toLowerCase().includes(keyword.toLowerCase())
    );
    if (matched) {
      onSelectCategory(matched);
    }
  };

  return (
    <div className="relative w-full mt-6">
      {/* Clean Modern Pill Search Input */}
      <div
        className={`flex items-center gap-3 w-full rounded-full px-5 py-3 transition-all duration-200 shadow-2xs ${
          isFocused
            ? 'bg-white border border-stone-900 ring-2 ring-black/5'
            : 'bg-[#F4F5F7] hover:bg-[#EEF0F2] border border-stone-200/90'
        }`}
      >
        <Search className="w-4.5 h-4.5 text-stone-500 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 250)}
          placeholder="Search decor, tents, catering, dj, photography..."
          className="w-full bg-transparent text-sm text-stone-900 placeholder-stone-400 focus:outline-none font-normal"
        />
        {query && (
          <button
            onClick={handleClear}
            className="p-1 rounded-full text-stone-400 hover:text-stone-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Clean Subtle Quick Search Tags */}
      <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto no-scrollbar py-0.5">
        {['Mandap Decor', 'German Hangars', 'Catering', 'Sangeet DJ', 'Photography'].map(
          (tag, idx) => (
            <button
              key={idx}
              onClick={() => handleQuickTagClick(tag)}
              className="text-[11px] font-medium text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200/80 px-2.5 py-1 rounded-full transition-colors flex-shrink-0 cursor-pointer"
            >
              {tag}
            </button>
          )
        )}
      </div>

      {/* Auto-suggest dropdown */}
      {isFocused && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-stone-200 p-2 z-40 animate-fade-in max-h-80 overflow-y-auto">
          {filteredServices.length === 0 ? (
            <div className="p-4 text-center">
              <p className="text-xs font-semibold text-stone-900">
                No match for &quot;{query}&quot;
              </p>
              <p className="text-[11px] text-stone-500 mt-0.5">
                Try searching &quot;Decor&quot;, &quot;Tents&quot;, &quot;Catering&quot;, &quot;DJ&quot;, or &quot;Photo&quot;
              </p>
            </div>
          ) : (
            <div>
              <p className="px-3 py-1.5 text-[10px] font-bold text-stone-400 uppercase tracking-wider">
                Services ({filteredServices.length})
              </p>
              {filteredServices.map((service) => (
                <button
                  key={service.id}
                  onClick={() => {
                    onSelectCategory(service);
                    setQuery('');
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-stone-50 text-left transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-stone-900 group-hover:text-black transition-colors truncate">
                        {service.title}
                      </p>
                      <p className="text-[11px] text-stone-500 truncate">
                        {service.tagline}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-stone-900 flex-shrink-0 ml-2">
                    Inquire →
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
