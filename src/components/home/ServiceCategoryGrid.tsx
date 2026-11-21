'use client';

import React from 'react';
import { Clock, Star, ArrowUpRight, ShieldCheck, MapPin, Sparkles, ChevronRight } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';
import { useLocation } from '@/lib/location/locationContext';

interface ServiceCategoryGridProps {
  onSelectCategory: (category: CoreServiceOption) => void;
  selectedFilter: string | null;
}

const RATINGS_MAP: Record<string, { rating: string; reviews: string; verifiedCount: number }> = {
  decoration: { rating: '4.9', reviews: '1,420+', verifiedCount: 38 },
  tents: { rating: '4.8', reviews: '840+', verifiedCount: 22 },
  catering: { rating: '4.9', reviews: '2,150+', verifiedCount: 45 },
  dj: { rating: '4.8', reviews: '960+', verifiedCount: 29 },
  photography: { rating: '4.9', reviews: '1,280+', verifiedCount: 34 },
};

export default function ServiceCategoryGrid({
  onSelectCategory,
  selectedFilter,
}: ServiceCategoryGridProps) {
  const { location } = useLocation();

  const displayServices = selectedFilter
    ? FIVE_CORE_SERVICES.filter((s) => s.id === selectedFilter)
    : FIVE_CORE_SERVICES;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10 sm:mt-12">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-2">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1C1C1C] tracking-tight font-sans">
            {selectedFilter
              ? `${displayServices[0]?.title} in ${location?.locality || 'Nagpur'}`
              : `Nagpur's 5 Core Event Essentials`}
          </h2>
          <p className="text-xs sm:text-sm text-[#696969] mt-1">
            {selectedFilter
              ? `Showing verified ${displayServices[0]?.title.toLowerCase()} crews delivering across ${location?.locality || 'Nagpur'}`
              : `Book verified local crews across Dharampeth, Ramdaspeth, Besa & all Nagpur localities`}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs font-semibold px-3 py-1 bg-[#F8F8F8] text-[#363636] border border-[#E8E8E8] rounded-full">
            {displayServices.length} {displayServices.length === 1 ? 'Service Option' : 'Core Options'}
          </span>
        </div>
      </div>

      {/* Zomato-Style Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayServices.map((service) => {
          const ratingData = RATINGS_MAP[service.id] || { rating: '4.8', reviews: '500+', verifiedCount: 20 };

          return (
            <div
              key={service.id}
              onClick={() => onSelectCategory(service)}
              className="group bg-white rounded-2xl border border-[#E8E8E8] overflow-hidden hover:shadow-xl hover:border-[#D0D0D0] transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              {/* Card Image Area (Zomato 16:10 format) */}
              <div>
                <div className="relative h-56 sm:h-60 w-full overflow-hidden bg-[#F8F8F8]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Gradient Scrim for Top/Bottom Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    {service.badge && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/95 text-[#1C1C1C] rounded-md shadow-xs backdrop-blur-xs">
                        {service.badge}
                      </span>
                    )}

                    {/* Zomato Green Rating Badge */}
                    <div className="flex items-center gap-1 bg-[#24963F] text-white px-2 py-0.5 rounded-md text-xs font-bold shadow-xs">
                      <span>{ratingData.rating}</span>
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                  </div>

                  {/* Bottom Image Overlay: Lead Time */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[11px] font-medium text-white/95 bg-black/50 backdrop-blur-xs px-2.5 py-1 rounded-md">
                    <Clock className="w-3 h-3 text-amber-300" />
                    <span>{service.estimatedLeadTime}</span>
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="p-4 sm:p-5">
                  {/* Row 1: Title and Verified Status */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#1C1C1C] group-hover:text-[#E23744] transition-colors leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-xs text-[#696969] mt-0.5 line-clamp-1">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Row 2: Sub-options tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {service.subOptions.slice(0, 3).map((sub) => (
                      <span
                        key={sub.id}
                        className="text-[11px] font-medium text-[#363636] bg-[#F8F8F8] border border-[#E8E8E8] px-2 py-0.5 rounded-md"
                      >
                        {sub.name}
                      </span>
                    ))}
                    {service.subOptions.length > 3 && (
                      <span className="text-[11px] font-semibold text-[#E23744] bg-[#FCE8E9] px-2 py-0.5 rounded-md">
                        +{service.subOptions.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Row 3: Locality Coverage */}
                  <div className="mt-3.5 flex items-center gap-1 text-[11px] text-[#828282]">
                    <MapPin className="w-3.5 h-3.5 text-[#E23744] flex-shrink-0" />
                    <span className="truncate">
                      Delivering to {location?.locality || 'Dharampeth, Ramdaspeth, Besa & Nagpur'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer: Zomato Style CTA */}
              <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-3 border-t border-[#E8E8E8] flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-medium text-[#828282] block">
                    Zero platform fee
                  </span>
                  <span className="text-xs font-bold text-[#1C1C1C]">
                    Direct Creator Quotes
                  </span>
                </div>

                <button
                  type="button"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E23744] hover:bg-[#CB202D] text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  <span>Explore & Quote</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
