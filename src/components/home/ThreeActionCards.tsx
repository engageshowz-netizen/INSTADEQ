'use client';

import React from 'react';
import { ArrowUpRight, Zap } from 'lucide-react';

interface ThreeActionCardsProps {
  onPostRequirement: () => void;
  onDiscoverServices: () => void;
  onExplorePackages: () => void;
}

export default function ThreeActionCards({
  onPostRequirement,
  onDiscoverServices,
  onExplorePackages,
}: ThreeActionCardsProps) {
  return (
    <div className="w-full mt-7 space-y-5">
      {/* Card 1: Organise */}
      <div className="relative group">
        {/* Floating Top-Right Badge: Post Requirement */}
        <div className="absolute right-5 sm:right-6 -top-3 z-10">
          <span className="inline-block bg-[#111827] text-white text-[11px] sm:text-xs font-serif italic px-3.5 py-1 rounded-full shadow-sm tracking-wide">
            Post Requirement
          </span>
        </div>

        <button
          onClick={onPostRequirement}
          className="w-full text-left bg-[#F5F6F8] hover:bg-[#EEF0F3] active:scale-[0.99] border border-stone-200/80 hover:border-stone-300 transition-all duration-200 rounded-3xl p-5 sm:p-6 shadow-xs hover:shadow-md cursor-pointer block"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 tracking-tight">
                Organise
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 font-normal mt-1 leading-relaxed max-w-sm">
                Get your event organised by professionals, within your budget.
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/90 px-2.5 py-0.5 rounded-full">
                  <Zap className="w-3 h-3 text-emerald-600 fill-current" />
                  <span>Organisers contact you within 5–10 mins</span>
                </span>
                <span className="text-[10px] sm:text-[11px] text-stone-500 hidden sm:inline">
                  • Tent size, decor, veg catering, bouncers
                </span>
              </div>
            </div>

            {/* Clean 4K Setup Preview Thumbnail */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-stone-200 flex-shrink-0 shadow-2xs border border-stone-200/60">
              <img
                src="/images/decor-mandap-4k.jpg"
                alt="Mandap Decor"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>
          </div>
        </button>
      </div>

      {/* Card 2: Discover */}
      <div className="relative group">
        {/* Floating Top-Right Badge: Marketplace */}
        <div className="absolute right-5 sm:right-6 -top-3 z-10">
          <span className="inline-block bg-[#111827] text-white text-[11px] sm:text-xs font-serif italic px-3.5 py-1 rounded-full shadow-sm tracking-wide">
            Marketplace
          </span>
        </div>

        <button
          onClick={onDiscoverServices}
          className="w-full text-left bg-[#F5F6F8] hover:bg-[#EEF0F3] active:scale-[0.99] border border-stone-200/80 hover:border-stone-300 transition-all duration-200 rounded-3xl p-5 sm:p-6 shadow-xs hover:shadow-md cursor-pointer block"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 tracking-tight">
                Discover
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 font-normal mt-1 leading-relaxed max-w-sm">
                Explore listed services and book what you need.
              </p>
              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-900 mt-3 group-hover:text-[#E23744] transition-colors">
                <span>Browse catalog</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>

            {/* Clean 4K Setup Preview Thumbnail */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-stone-200 flex-shrink-0 shadow-2xs border border-stone-200/60">
              <img
                src="/images/dj-sangeet-4k.jpg"
                alt="DJ & Sound Stage"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>
          </div>
        </button>
      </div>

      {/* Card 3: Packages */}
      <div className="relative group">
        {/* Floating Top-Right Badge: Readymade */}
        <div className="absolute right-5 sm:right-6 -top-3 z-10">
          <span className="inline-block bg-[#111827] text-white text-[11px] sm:text-xs font-serif italic px-3.5 py-1 rounded-full shadow-sm tracking-wide">
            Readymade
          </span>
        </div>

        <button
          onClick={onExplorePackages}
          className="w-full text-left bg-[#F5F6F8] hover:bg-[#EEF0F3] active:scale-[0.99] border border-stone-200/80 hover:border-stone-300 transition-all duration-200 rounded-3xl p-5 sm:p-6 shadow-xs hover:shadow-md cursor-pointer block"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 tracking-tight">
                Packages
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 font-normal mt-1 leading-relaxed max-w-sm">
                Everything you need for your event, together.
              </p>
              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-900 mt-3 group-hover:text-[#E23744] transition-colors">
                <span>View curated bundles</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>

            {/* Clean 4K Setup Preview Thumbnail */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-stone-200 flex-shrink-0 shadow-2xs border border-stone-200/60">
              <img
                src="/images/tents-hangar-4k.jpg"
                alt="German Hangar Banquet"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
