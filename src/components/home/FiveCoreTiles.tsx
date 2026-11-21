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

const TILES_CONFIG = [
  {
    id: 'decoration',
    label: 'DECOR',
    icon: Sparkles,
    bgImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'tents',
    label: 'TENTS',
    icon: Tent,
    bgImage: 'https://images.unsplash.com/photo-1545232979-fbf6711a3788?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'catering',
    label: 'CATER',
    icon: Utensils,
    bgImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'dj',
    label: 'DJ & SOUND',
    icon: Music2,
    bgImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'photography',
    label: 'PHOTO & VIDEO',
    icon: Camera,
    bgImage: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=600&q=80',
  },
];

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
      onSelectFilter(null);
    } else {
      onSelectFilter(id);
      if (onScrollToServices) onScrollToServices();
    }
  };

  const row1 = TILES_CONFIG.slice(0, 3); // DECOR, TENTS, CATER
  const row2 = TILES_CONFIG.slice(3, 5); // DJ & SOUND, PHOTO & VIDEO

  return (
    <div className="w-full mt-6 sm:mt-7 space-y-3 sm:space-y-4">
      {/* Row 1: 3 Buttons (DECOR, TENTS, CATER) with unified color filter on bg image */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
        {row1.map((item) => {
          const isSelected = selectedCategoryId === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => handleTileClick(item.id)}
              className={`relative h-24 sm:h-28 rounded-2xl sm:rounded-3xl overflow-hidden p-2 transition-all duration-300 cursor-pointer text-center select-none group shadow-xs ${
                isSelected
                  ? 'ring-4 ring-[#E23744] ring-offset-2 scale-[1.03] shadow-lg'
                  : 'hover:scale-[1.02] active:scale-95 hover:shadow-md'
              }`}
            >
              {/* Background Image */}
              <img
                src={item.bgImage}
                alt={item.label}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Unified Cohesive Color Filter Tint (Slate Teal/Navy overlay for all 5 tiles) */}
              <div
                className={`absolute inset-0 transition-colors duration-300 ${
                  isSelected
                    ? 'bg-gradient-to-t from-black/90 via-[#991b1b]/70 to-black/60'
                    : 'bg-gradient-to-t from-[#0f172a]/85 via-[#1e293b]/70 to-[#0f172a]/65'
                }`}
              />

              {/* Foreground Content: Icon & Bold Uppercase Text */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-white">
                <Icon
                  className={`w-5 h-5 mb-1.5 transition-transform group-hover:scale-110 drop-shadow-sm ${
                    isSelected ? 'text-rose-200' : 'text-slate-200'
                  }`}
                />
                <span className="font-black text-sm sm:text-base tracking-tight uppercase leading-none drop-shadow-md">
                  {item.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Row 2: 2 Buttons (DJ & SOUND, PHOTO & VIDEO) with same unified color filter */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
        {row2.map((item) => {
          const isSelected = selectedCategoryId === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => handleTileClick(item.id)}
              className={`relative h-22 sm:h-26 rounded-2xl sm:rounded-3xl overflow-hidden p-2 transition-all duration-300 cursor-pointer text-center select-none group shadow-xs ${
                isSelected
                  ? 'ring-4 ring-[#E23744] ring-offset-2 scale-[1.03] shadow-lg'
                  : 'hover:scale-[1.02] active:scale-95 hover:shadow-md'
              }`}
            >
              {/* Background Image */}
              <img
                src={item.bgImage}
                alt={item.label}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Unified Cohesive Color Filter Tint (Exact same color palette filter) */}
              <div
                className={`absolute inset-0 transition-colors duration-300 ${
                  isSelected
                    ? 'bg-gradient-to-t from-black/90 via-[#991b1b]/70 to-black/60'
                    : 'bg-gradient-to-t from-[#0f172a]/85 via-[#1e293b]/70 to-[#0f172a]/65'
                }`}
              />

              {/* Foreground Content: Icon & Bold Uppercase Text */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-white">
                <Icon
                  className={`w-5 h-5 mb-1.5 transition-transform group-hover:scale-110 drop-shadow-sm ${
                    isSelected ? 'text-rose-200' : 'text-slate-200'
                  }`}
                />
                <span className="font-black text-sm sm:text-base tracking-tight uppercase leading-none drop-shadow-md">
                  {item.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
