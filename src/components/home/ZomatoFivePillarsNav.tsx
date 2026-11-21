'use client';

import React from 'react';
import { Sparkles, Tent, Utensils, Music2, Camera } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface ZomatoFivePillarsNavProps {
  activeCategoryId: string | null;
  onSelectCategory: (category: CoreServiceOption) => void;
  onSelectFilter: (id: string | null) => void;
}

const TABS = [
  {
    id: 'decoration',
    label: 'Decoration',
    subtitle: 'Balloons, Floral, Mandap',
    icon: Sparkles,
    badge: 'Popular',
  },
  {
    id: 'tents',
    label: 'Tents & Mandap',
    subtitle: 'German Hangars & Canopies',
    icon: Tent,
    badge: 'All Weather',
  },
  {
    id: 'catering',
    label: 'Catering',
    subtitle: 'Authentic Feasts & Chaat',
    icon: Utensils,
    badge: 'Live Counters',
  },
  {
    id: 'dj',
    label: 'DJ & Sound',
    subtitle: 'JBL Arrays & Party DJs',
    icon: Music2,
    badge: 'Concert Audio',
  },
  {
    id: 'photography',
    label: 'Photography',
    subtitle: 'Candid & 4K Cinematic',
    icon: Camera,
    badge: 'Drone 4K',
  },
];

export default function ZomatoFivePillarsNav({
  activeCategoryId,
  onSelectCategory,
  onSelectFilter,
}: ZomatoFivePillarsNavProps) {
  return (
    <div className="bg-white border-b border-[#E8E8E8] sticky top-16 sm:top-18 z-30 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* The 5 Core Zomato-Style Horizontal Tabs */}
        <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto no-scrollbar pt-2 sm:pt-3">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const matchedService = FIVE_CORE_SERVICES.find((s) => s.id === tab.id);
            const isActive = activeCategoryId === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (isActive) {
                    onSelectFilter(null);
                  } else {
                    onSelectFilter(tab.id);
                    if (matchedService) {
                      // Also scroll to view
                    }
                  }
                }}
                className={`group flex items-center gap-2.5 sm:gap-3 pb-3 sm:pb-3.5 pt-1.5 px-2.5 sm:px-3 whitespace-nowrap border-b-[3px] transition-all relative flex-shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-[#E23744] text-[#E23744]'
                    : 'border-transparent text-[#696969] hover:text-[#1C1C1C]'
                }`}
              >
                {/* Circular Icon Wrapper (Zomato delivery / dining style) */}
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all ${
                    isActive
                      ? 'bg-[#FCE8E9] text-[#E23744] scale-105 shadow-xs'
                      : 'bg-[#F8F8F8] text-[#696969] group-hover:bg-[#F0F0F0] group-hover:text-[#1C1C1C]'
                  }`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                {/* Tab Titles */}
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-sm sm:text-base font-semibold leading-tight ${
                        isActive ? 'text-[#E23744]' : 'text-[#1C1C1C]'
                      }`}
                    >
                      {tab.label}
                    </span>
                    {tab.badge && (
                      <span className="hidden md:inline-block text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-amber-50 text-amber-700 border border-amber-200/60">
                        {tab.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-[#828282] hidden sm:block leading-tight mt-0.5">
                    {tab.subtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
