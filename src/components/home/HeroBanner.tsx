'use client';

import React from 'react';
import { Sparkles, ShieldCheck, Clock, Award, ChevronRight, MapPin, ArrowRight } from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface HeroBannerProps {
  onSelectCategory: (category: CoreServiceOption) => void;
}

export default function HeroBanner({ onSelectCategory }: HeroBannerProps) {
  const { location, openSelector } = useLocation();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-stone-900 via-stone-900 to-stone-950 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-auto max-w-6xl mt-4 p-6 sm:p-10 shadow-2xl border border-stone-800/80">
      {/* Decorative ambient background glows */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-brand-600/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-24 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl">
        {/* City Serving Pill */}
        <button
          onClick={openSelector}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-stone-200 text-xs font-medium mb-4 backdrop-blur-md transition-all group"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>
            {location ? (
              <>Now Serving <strong>{location.locality}, {location.city}</strong></>
            ) : (
              <>Now Serving Across <strong>Nagpur</strong> • Tap to detect GPS</>
            )}
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-[1.15] font-sans">
          Nagpur’s 5 Event Essentials,{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-brand-300 to-amber-300">
            Delivered to Your Venue.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-stone-300 leading-relaxed max-w-2xl font-normal">
          From intimate birthday surprises to grand wedding setups. Book verified crews across Dharampeth, Besa, Wardha Road, and all Nagpur neighborhoods.
        </p>

        {/* The 5 Core Pillar Quick-Launch Buttons */}
        <div className="mt-6 pt-5 border-t border-white/10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-3">
            Select a service to plan your event:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5">
            {[
              { id: 'decoration', label: 'Decoration', icon: '🎈', desc: 'Balloons, Floral, Mandap' },
              { id: 'tents', label: 'Tents', icon: '🎪', desc: 'Hangars & Shamianas' },
              { id: 'catering', label: 'Catering', icon: '🍛', desc: 'Live Chaat & Thalis' },
              { id: 'dj', label: 'DJ & Sound', icon: '🎧', desc: 'JBL Arrays & Party DJ' },
              { id: 'photography', label: 'Photography', icon: '📸', desc: 'Candid & 4K Drones' },
            ].map((item) => {
              const matchedService = FIVE_CORE_SERVICES.find((s) => s.id === item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (matchedService) onSelectCategory(matchedService);
                  }}
                  className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 active:bg-white/25 border border-white/15 text-left transition-all group backdrop-blur-xs flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl group-hover:scale-110 transition-transform">{item.icon}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <div className="mt-2">
                    <p className="text-xs sm:text-sm font-bold text-white leading-tight">
                      {item.label}
                    </p>
                    <p className="text-[10px] text-stone-300/80 truncate mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Guarantees Row */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-6 pt-5 border-t border-white/10 text-xs text-stone-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Vetted Local Nagpur Pros</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>100% On-Time Setup</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-brand-400 flex-shrink-0" />
            <span>Upfront Fixed Quotes</span>
          </div>
        </div>
      </div>
    </section>
  );
}
