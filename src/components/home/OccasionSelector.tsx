'use client';

import React from 'react';
import { POPULAR_OCCASIONS } from '@/lib/data/servicesData';
import { Sparkles } from 'lucide-react';

interface OccasionSelectorProps {
  selectedOccasion: string | null;
  onSelectOccasion: (id: string | null) => void;
}

export default function OccasionSelector({
  selectedOccasion,
  onSelectOccasion,
}: OccasionSelectorProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-stone-900 tracking-tight">
            Plan by Occasion
          </h2>
          <p className="text-xs sm:text-sm text-stone-500">
            Tailored decoration and rental setups for your special day
          </p>
        </div>
        {selectedOccasion && (
          <button
            onClick={() => onSelectOccasion(null)}
            className="text-xs font-semibold text-brand-600 hover:text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full"
          >
            Show All
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {POPULAR_OCCASIONS.map((occ) => {
          const isSelected = selectedOccasion === occ.id;
          return (
            <button
              key={occ.id}
              onClick={() => onSelectOccasion(isSelected ? null : occ.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                isSelected
                  ? 'border-brand-600 bg-brand-50/70 shadow-sm ring-2 ring-brand-500/20'
                  : 'border-stone-200/80 bg-white hover:border-stone-300 hover:bg-stone-50/80 shadow-2xs'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 transition-transform group-hover:scale-105 ${
                  isSelected
                    ? 'bg-brand-600 text-white'
                    : 'bg-stone-100 text-stone-700 group-hover:bg-brand-50 group-hover:text-brand-600'
                }`}
              >
                <Sparkles className="w-4 h-4" />
              </div>
              <h3
                className={`text-xs sm:text-sm font-bold leading-tight ${
                  isSelected ? 'text-brand-950' : 'text-stone-900'
                }`}
              >
                {occ.name}
              </h3>
              <p className="text-[11px] text-stone-500 line-clamp-1 mt-1">
                {occ.subtitle}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
