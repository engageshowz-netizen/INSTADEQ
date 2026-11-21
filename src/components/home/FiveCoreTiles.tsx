'use client';

import React from 'react';
import { Sparkles, Tent, Utensils, Music2, Camera } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface FiveCoreTilesProps {
  selectedCategoryId: string | null;
  onSelectCategory: (category: CoreServiceOption) => void;
  onSelectFilter: (id: string | null) => void;
  onScrollToServices?: () => void;
}

export default function FiveCoreTiles({
  selectedCategoryId,
  onSelectCategory,
  onSelectFilter,
  onScrollToServices,
}: FiveCoreTilesProps) {
  const handleTileClick = (id: string) => {
    const matched = FIVE_CORE_SERVICES.find((s) => s.id === id);
    if (!matched) return;

    if (selectedCategoryId === id) {
      // Toggle off to show all
      onSelectFilter(null);
    } else {
      onSelectFilter(id);
      if (onScrollToServices) onScrollToServices();
    }
  };

  return (
    <div className="w-full mt-6 sm:mt-7 space-y-3.5 sm:space-y-4">
      {/* Row 1: 3 Buttons (DECOR, TENTS, CATER) */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {/* 1. DECOR */}
        <button
          onClick={() => handleTileClick('decoration')}
          className={`h-24 sm:h-28 rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center p-2.5 transition-all duration-200 cursor-pointer text-center select-none shadow-xs group ${
            selectedCategoryId === 'decoration'
              ? 'bg-[#1C1C1C] text-white ring-4 ring-black/10 scale-[1.02] shadow-md'
              : 'bg-[#C5D0D9] hover:bg-[#B7C5D0] active:scale-95 text-[#1C1C1C]'
          }`}
        >
          <Sparkles
            className={`w-5 h-5 mb-1.5 transition-transform group-hover:scale-110 ${
              selectedCategoryId === 'decoration' ? 'text-amber-300' : 'text-[#2C3E50]'
            }`}
          />
          <span className="font-black text-sm sm:text-lg tracking-tight uppercase leading-tight">
            DECOR
          </span>
          <span
            className={`text-[10px] mt-0.5 hidden sm:block ${
              selectedCategoryId === 'decoration' ? 'text-stone-300' : 'text-stone-600'
            }`}
          >
            Floral & Balloons
          </span>
        </button>

        {/* 2. TENTS */}
        <button
          onClick={() => handleTileClick('tents')}
          className={`h-24 sm:h-28 rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center p-2.5 transition-all duration-200 cursor-pointer text-center select-none shadow-xs group ${
            selectedCategoryId === 'tents'
              ? 'bg-[#1C1C1C] text-white ring-4 ring-black/10 scale-[1.02] shadow-md'
              : 'bg-[#C5D0D9] hover:bg-[#B7C5D0] active:scale-95 text-[#1C1C1C]'
          }`}
        >
          <Tent
            className={`w-5 h-5 mb-1.5 transition-transform group-hover:scale-110 ${
              selectedCategoryId === 'tents' ? 'text-amber-300' : 'text-[#2C3E50]'
            }`}
          />
          <span className="font-black text-sm sm:text-lg tracking-tight uppercase leading-tight">
            TENTS
          </span>
          <span
            className={`text-[10px] mt-0.5 hidden sm:block ${
              selectedCategoryId === 'tents' ? 'text-stone-300' : 'text-stone-600'
            }`}
          >
            German Hangars
          </span>
        </button>

        {/* 3. CATER */}
        <button
          onClick={() => handleTileClick('catering')}
          className={`h-24 sm:h-28 rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center p-2.5 transition-all duration-200 cursor-pointer text-center select-none shadow-xs group ${
            selectedCategoryId === 'catering'
              ? 'bg-[#1C1C1C] text-white ring-4 ring-black/10 scale-[1.02] shadow-md'
              : 'bg-[#C5D0D9] hover:bg-[#B7C5D0] active:scale-95 text-[#1C1C1C]'
          }`}
        >
          <Utensils
            className={`w-5 h-5 mb-1.5 transition-transform group-hover:scale-110 ${
              selectedCategoryId === 'catering' ? 'text-amber-300' : 'text-[#2C3E50]'
            }`}
          />
          <span className="font-black text-sm sm:text-lg tracking-tight uppercase leading-tight">
            CATER
          </span>
          <span
            className={`text-[10px] mt-0.5 hidden sm:block ${
              selectedCategoryId === 'catering' ? 'text-stone-300' : 'text-stone-600'
            }`}
          >
            Live Feasts & Chaat
          </span>
        </button>
      </div>

      {/* Row 2: 2 Buttons (DJ & SOUND, PHOTO & VIDEO) */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
        {/* 4. DJ & SOUND */}
        <button
          onClick={() => handleTileClick('dj')}
          className={`h-22 sm:h-26 rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center p-3 transition-all duration-200 cursor-pointer text-center select-none shadow-xs group ${
            selectedCategoryId === 'dj'
              ? 'bg-[#1C1C1C] text-white ring-4 ring-black/10 scale-[1.02] shadow-md'
              : 'bg-[#C5D0D9] hover:bg-[#B7C5D0] active:scale-95 text-[#1C1C1C]'
          }`}
        >
          <Music2
            className={`w-5 h-5 mb-1.5 transition-transform group-hover:scale-110 ${
              selectedCategoryId === 'dj' ? 'text-amber-300' : 'text-[#2C3E50]'
            }`}
          />
          <span className="font-black text-sm sm:text-lg tracking-tight uppercase leading-tight">
            DJ & SOUND
          </span>
          <span
            className={`text-[10px] mt-0.5 hidden sm:block ${
              selectedCategoryId === 'dj' ? 'text-stone-300' : 'text-stone-600'
            }`}
          >
            JBL Line Arrays & Lighting
          </span>
        </button>

        {/* 5. PHOTO & VIDEO */}
        <button
          onClick={() => handleTileClick('photography')}
          className={`h-22 sm:h-26 rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center p-3 transition-all duration-200 cursor-pointer text-center select-none shadow-xs group ${
            selectedCategoryId === 'photography'
              ? 'bg-[#1C1C1C] text-white ring-4 ring-black/10 scale-[1.02] shadow-md'
              : 'bg-[#C5D0D9] hover:bg-[#B7C5D0] active:scale-95 text-[#1C1C1C]'
          }`}
        >
          <Camera
            className={`w-5 h-5 mb-1.5 transition-transform group-hover:scale-110 ${
              selectedCategoryId === 'photography' ? 'text-amber-300' : 'text-[#2C3E50]'
            }`}
          />
          <span className="font-black text-sm sm:text-lg tracking-tight uppercase leading-tight">
            PHOTO & VIDEO
          </span>
          <span
            className={`text-[10px] mt-0.5 hidden sm:block ${
              selectedCategoryId === 'photography' ? 'text-stone-300' : 'text-stone-600'
            }`}
          >
            Candid 4K & Drone Reels
          </span>
        </button>
      </div>
    </div>
  );
}
