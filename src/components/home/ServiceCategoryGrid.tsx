'use client';

import React from 'react';
import { Clock, ArrowUpRight, Sparkles, Check, ChevronRight } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface ServiceCategoryGridProps {
  onSelectCategory: (category: CoreServiceOption) => void;
  selectedFilter: string | null;
}

export default function ServiceCategoryGrid({
  onSelectCategory,
  selectedFilter,
}: ServiceCategoryGridProps) {
  const displayServices = selectedFilter
    ? FIVE_CORE_SERVICES.filter((s) => s.id === selectedFilter)
    : FIVE_CORE_SERVICES;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-600" />
            <span className="text-xs font-bold uppercase tracking-widest text-brand-700">
              Event Marketplace Essentials
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-950 tracking-tight mt-1.5 font-sans">
            Explore Nagpur’s 5 Core Event Pillars
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Everything you need to host a flawless celebration, verified for on-time delivery
          </p>
        </div>

        <span className="text-xs font-semibold px-3 py-1 bg-stone-100 text-stone-700 rounded-full w-fit">
          5 Core Categories
        </span>
      </div>

      {/* Flagship 5-Card Layout */}
      {/* Top row: 2 featured large cards (Decoration & Tents) */}
      {/* Bottom row: 3 cards (Catering, DJ, Photography) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
        {displayServices.map((service, index) => {
          // Responsive spans: first 2 are larger (col-span-3), next 3 are col-span-2 on large screens
          const isLarge = index < 2 && !selectedFilter;
          const colSpanClass = selectedFilter
            ? 'lg:col-span-6'
            : isLarge
            ? 'lg:col-span-3'
            : 'lg:col-span-2';

          return (
            <div
              key={service.id}
              onClick={() => onSelectCategory(service)}
              className={`${colSpanClass} group cursor-pointer bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-subtle hover:shadow-card-hover hover:border-brand-300 transition-all duration-300 flex flex-col justify-between`}
            >
              {/* Image & Scrim */}
              <div className={`relative ${isLarge ? 'h-64 sm:h-72' : 'h-56'} w-full overflow-hidden bg-stone-100`}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                {/* Gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/30 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  {service.badge && (
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/95 text-stone-900 backdrop-blur-md rounded-full shadow-xs">
                      {service.badge}
                    </span>
                  )}
                  <span className="text-[10px] sm:text-[11px] font-medium px-2.5 py-1 bg-stone-950/60 text-white backdrop-blur-md rounded-full flex items-center gap-1 border border-white/10">
                    <Clock className="w-3 h-3 text-amber-300" />
                    <span>{service.estimatedLeadTime.split(' ')[0]} {service.estimatedLeadTime.split(' ')[1]}</span>
                  </span>
                </div>

                {/* Title & Tagline overlay */}
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-tight group-hover:text-amber-200 transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-xs text-stone-200/90 font-medium line-clamp-1 mt-0.5">
                    {service.tagline}
                  </p>
                </div>
              </div>

              {/* Card Footer: Sub-Options Chips */}
              <div className="p-4 sm:p-5 bg-white flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Sub-options tags */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {service.subOptions.slice(0, 3).map((sub) => (
                      <span
                        key={sub.id}
                        className="text-[11px] font-medium text-stone-700 bg-stone-100/90 hover:bg-stone-200/80 px-2.5 py-1 rounded-lg transition-colors"
                      >
                        {sub.name}
                      </span>
                    ))}
                    {service.subOptions.length > 3 && (
                      <span className="text-[11px] font-semibold text-brand-600 bg-brand-50 px-2 py-1 rounded-lg">
                        +{service.subOptions.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-4 pt-3.5 border-t border-stone-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900 group-hover:text-brand-600 transition-colors flex items-center gap-1">
                    <span>View Options & Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-brand-600 group-hover:translate-x-0.5 transition-all" />
                  </span>

                  <div className="w-7 h-7 rounded-full bg-stone-100 group-hover:bg-brand-600 group-hover:text-white text-stone-600 flex items-center justify-center transition-colors flex-shrink-0">
                    <ChevronRight className="w-4 h-4" />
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
