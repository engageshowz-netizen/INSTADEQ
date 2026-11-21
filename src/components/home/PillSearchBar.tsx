'use client';

import React, { useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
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

  return (
    <div className="relative w-full mt-5">
      {/* Oval Pill Shaped Search Input (Matching wireframe) */}
      <div
        className={`flex items-center gap-3 w-full bg-white rounded-full px-5 py-3 border-2 transition-all shadow-xs ${
          isFocused
            ? 'border-[#1C1C1C] ring-4 ring-black/5'
            : 'border-[#1C1C1C]/75 hover:border-[#1C1C1C]'
        }`}
      >
        <Search className="w-5 h-5 text-[#1C1C1C] flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 250)}
          placeholder="Search decor, tents, catering, dj, photo..."
          className="w-full bg-transparent text-sm sm:text-base text-[#1C1C1C] placeholder-[#828282] focus:outline-none"
        />
        {query && (
          <button
            onClick={handleClear}
            className="p-1 rounded-full text-[#828282] hover:text-[#1C1C1C]"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Auto-suggest dropdown */}
      {isFocused && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-[#E8E8E8] p-2 z-40 animate-fade-in max-h-80 overflow-y-auto">
          {filteredServices.length === 0 ? (
            <div className="p-4 text-center">
              <p className="text-xs font-semibold text-[#1C1C1C]">
                No match for &quot;{query}&quot;
              </p>
              <p className="text-[11px] text-[#828282] mt-0.5">
                Try searching &quot;Decor&quot;, &quot;Tents&quot;, &quot;Catering&quot;, &quot;DJ&quot;, or &quot;Photo&quot;
              </p>
            </div>
          ) : (
            <div>
              <p className="px-3 py-1.5 text-[10px] font-bold text-[#828282] uppercase tracking-wider">
                Services ({filteredServices.length})
              </p>
              {filteredServices.map((service) => (
                <button
                  key={service.id}
                  onClick={() => {
                    onSelectCategory(service);
                    setQuery('');
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-[#F8F8F8] text-left transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#1C1C1C] group-hover:text-[#E23744] transition-colors truncate">
                        {service.title}
                      </p>
                      <p className="text-xs text-[#828282] truncate">{service.tagline}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#828282] group-hover:text-[#E23744] flex-shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
