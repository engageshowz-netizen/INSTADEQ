'use client';

import React from 'react';
import { Clock, Star, ArrowUpRight, ShieldCheck, MapPin, Sparkles, Check } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';
import { useLocation } from '@/lib/location/locationContext';

interface OurServicesSectionProps {
  selectedCategoryId: string | null;
  onSelectCategory: (category: CoreServiceOption) => void;
  onSelectFilter: (id: string | null) => void;
}

const RATINGS_MAP: Record<string, { rating: string; reviews: string; pros: number }> = {
  decoration: { rating: '4.9', reviews: '1,420+ events', pros: 38 },
  tents: { rating: '4.8', reviews: '840+ setups', pros: 22 },
  catering: { rating: '4.9', reviews: '2,150+ feasts', pros: 45 },
  dj: { rating: '4.8', reviews: '960+ parties', pros: 29 },
  photography: { rating: '4.9', reviews: '1,280+ shoots', pros: 34 },
};

export default function OurServicesSection({
  selectedCategoryId,
  onSelectCategory,
  onSelectFilter,
}: OurServicesSectionProps) {
  const { location } = useLocation();

  const displayServices = selectedCategoryId
    ? FIVE_CORE_SERVICES.filter((s) => s.id === selectedCategoryId)
    : FIVE_CORE_SERVICES;

  return (
    <section id="our-services-section" className="w-full mt-10 sm:mt-14 scroll-mt-24">
      {/* Centered Heading (Exact Wireframe: "OUR SERVICES") */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-[#1C1C1C] tracking-tight uppercase">
          OUR SERVICES
        </h2>
        <p className="text-xs sm:text-sm text-[#696969] mt-1">
          {selectedCategoryId
            ? `Verified ${displayServices[0]?.title} crews delivering to ${location?.locality || 'Nagpur'}`
            : `Nagpur's 5 verified event essentials with upfront fixed quotes`}
        </p>

        {/* Quick Filter Switcher Pills */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-4 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => onSelectFilter(null)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer ${
              selectedCategoryId === null
                ? 'bg-[#1C1C1C] text-white shadow-xs'
                : 'bg-white text-stone-600 border border-stone-200 hover:border-stone-400'
            }`}
          >
            All (5)
          </button>
          {[
            { id: 'decoration', label: 'Decor' },
            { id: 'tents', label: 'Tents' },
            { id: 'catering', label: 'Catering' },
            { id: 'dj', label: 'DJ & Sound' },
            { id: 'photography', label: 'Photo & Video' },
          ].map((pill) => {
            const isSelected = selectedCategoryId === pill.id;
            return (
              <button
                key={pill.id}
                onClick={() => onSelectFilter(isSelected ? null : pill.id)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'bg-[#E23744] text-white shadow-xs'
                    : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Services Cards Container (Matching the large block in the wireframe) */}
      <div className="space-y-6">
        {displayServices.map((service) => {
          const ratingInfo = RATINGS_MAP[service.id] || { rating: '4.9', reviews: '1,000+', pros: 30 };

          return (
            <div
              key={service.id}
              onClick={() => onSelectCategory(service)}
              className="bg-white rounded-3xl border border-[#E8E8E8] hover:border-stone-400 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
            >
              <div className="flex flex-col md:flex-row">
                {/* Media Column (Image) */}
                <div className="relative md:w-5/12 h-56 sm:h-64 md:h-auto overflow-hidden bg-stone-100 flex-shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 md:hidden" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/95 text-[#1C1C1C] rounded-md shadow-xs backdrop-blur-xs">
                      {service.badge || 'Verified Pro'}
                    </span>

                    <div className="flex items-center gap-1 bg-[#24963F] text-white px-2 py-0.5 rounded-md text-xs font-bold shadow-xs">
                      <span>{ratingInfo.rating}</span>
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                  </div>

                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[11px] font-medium text-white bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-md">
                    <Clock className="w-3 h-3 text-amber-300" />
                    <span>{service.estimatedLeadTime}</span>
                  </div>
                </div>

                {/* Content Column */}
                <div className="p-5 sm:p-6 md:w-7/12 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-black text-[#1C1C1C] group-hover:text-[#E23744] transition-colors leading-tight">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-[#696969] mt-1 leading-snug">
                          {service.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Sub-options chips */}
                    <div className="mt-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-2">
                        Available Setups & Styles:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {service.subOptions.map((sub) => (
                          <span
                            key={sub.id}
                            className="text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 px-2.5 py-1 rounded-lg transition-colors"
                          >
                            {sub.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Bar */}
                  <div className="mt-6 pt-4 border-t border-[#E8E8E8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <MapPin className="w-4 h-4 text-[#E23744] flex-shrink-0" />
                      <span>
                        Serving <strong>{location?.locality || 'Sadar, Nagpur'}</strong> & all areas
                      </span>
                    </div>

                    <button
                      type="button"
                      className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#E23744] hover:bg-[#CB202D] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
                    >
                      <span>Get Instant Upfront Quote</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
