'use client';

import React from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface ZomatoCollectionsProps {
  onSelectCategory: (category: CoreServiceOption) => void;
  onSelectFilter: (id: string | null) => void;
}

const COLLECTIONS = [
  {
    id: 'mandaps',
    title: 'Royal Mandaps & Stages',
    places: '18 Setups',
    categoryId: 'decoration',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hangars',
    title: 'German Hangars & Tents',
    places: '12 Structures',
    categoryId: 'tents',
    image: 'https://images.unsplash.com/photo-1545232979-fbf6711a3788?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'catering',
    title: 'Authentic Live Feasts',
    places: '14 Menus',
    categoryId: 'catering',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'djs',
    title: 'Sangeet DJs & Pro Sound',
    places: '16 Sound Crews',
    categoryId: 'dj',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
  },
];

export default function ZomatoCollections({
  onSelectCategory,
  onSelectFilter,
}: ZomatoCollectionsProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
      {/* Section Header (Zomato Collections Style) */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-4 sm:mb-6 gap-2">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1C1C1C] tracking-tight">
            Collections in Nagpur
          </h2>
          <p className="text-xs sm:text-sm text-[#696969] mt-1">
            Explore curated event setups, trendy decor themes, and top-rated caterers
          </p>
        </div>

        <button
          onClick={() => onSelectFilter(null)}
          className="text-xs sm:text-sm font-semibold text-[#E23744] hover:text-[#CB202D] flex items-center gap-1 self-start sm:self-auto cursor-pointer group"
        >
          <span>All 5 Event Categories</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* 4 Portrait Collection Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {COLLECTIONS.map((item) => {
          const matchedService = FIVE_CORE_SERVICES.find((s) => s.id === item.categoryId);

          return (
            <div
              key={item.id}
              onClick={() => {
                if (matchedService) {
                  onSelectCategory(matchedService);
                }
              }}
              className="relative h-60 sm:h-72 rounded-xl overflow-hidden cursor-pointer group shadow-xs hover:shadow-lg transition-all duration-300"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Zomato Signature Bottom Dark Gradient for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              {/* Text Overlay */}
              <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 text-white">
                <p className="text-sm sm:text-base font-bold leading-tight group-hover:underline">
                  {item.title}
                </p>
                <div className="flex items-center gap-1 text-xs text-white/90 mt-1">
                  <span>{item.places}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
