'use client';

import React from 'react';
import { Sparkles, ShieldCheck, Clock, Award, ChevronRight, MapPin } from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';

export default function HeroBanner() {
  const { location, openSelector } = useLocation();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-stone-900 via-stone-900 to-stone-950 text-white rounded-3xl mx-4 sm:mx-6 lg:mx-auto max-w-6xl mt-4 p-6 sm:p-10 shadow-2xl border border-stone-800">
      {/* Ambient background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-brand-600/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-20 w-72 h-72 rounded-full bg-amber-500/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-2xl">
        {/* City Serving Pill */}
        <button
          onClick={openSelector}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-stone-200 text-xs font-medium mb-4 backdrop-blur-md transition-all group"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>
            {location ? (
              <>Now Serving Across <strong>{location.locality}, {location.city}</strong></>
            ) : (
              <>Now Serving Across <strong>Nagpur</strong> • Tap to set location</>
            )}
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Main Headline */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
          Nagpur’s Premier Marketplace for <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-brand-300 to-amber-300">Event Decor & Rentals</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-3 sm:mt-4 text-sm sm:text-base text-stone-300 leading-relaxed max-w-xl">
          From intimate birthday surprises in Dharampeth to grand wedding mandaps on Wardha Road. Book verified decorators, sound artists, and catering setups delivered directly to your venue.
        </p>

        {/* Key Guarantees Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-6 sm:mt-8 pt-6 border-t border-white/10">
          <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-2xl p-2.5 px-3">
            <div className="w-7 h-7 rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white">Vetted Nagpur Pros</p>
              <p className="text-[10px] text-stone-400">Background checked</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-2xl p-2.5 px-3">
            <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white">On-Time Guarantee</p>
              <p className="text-[10px] text-stone-400">Ready before guest arrival</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-2xl p-2.5 px-3">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-white">Upfront Fixed Pricing</p>
              <p className="text-[10px] text-stone-400">No surprise travel charges</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
