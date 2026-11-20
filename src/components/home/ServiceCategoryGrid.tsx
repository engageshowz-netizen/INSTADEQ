'use client';

import React from 'react';
import { Clock, ChevronRight, Sparkles, Check } from 'lucide-react';
import { SERVICE_CATEGORIES, POPULAR_OCCASIONS } from '@/lib/data/servicesData';
import { ServiceCategory } from '@/lib/types/service';

interface ServiceCategoryGridProps {
  onSelectCategory: (category: ServiceCategory) => void;
  selectedOccasion: string | null;
}

export default function ServiceCategoryGrid({
  onSelectCategory,
  selectedOccasion,
}: ServiceCategoryGridProps) {
  // If an occasion is selected, filter categories that match that occasion
  let displayCategories = SERVICE_CATEGORIES;
  let activeOccasionName = '';

  if (selectedOccasion) {
    const occ = POPULAR_OCCASIONS.find((o) => o.id === selectedOccasion);
    if (occ) {
      activeOccasionName = occ.name;
      displayCategories = SERVICE_CATEGORIES.filter((cat) =>
        occ.popularServiceIds.includes(cat.id)
      );
    }
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-10">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
              Explore Event Services & Decor
            </h2>
            <span className="text-xs font-semibold px-2 py-0.5 bg-stone-100 text-stone-600 rounded-full">
              {displayCategories.length} categories
            </span>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
            {selectedOccasion
              ? `Showing top services recommended for ${activeOccasionName}`
              : 'Browse verified event specialties available in Nagpur'}
          </p>
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {displayCategories.map((category) => (
          <div
            key={category.id}
            onClick={() => onSelectCategory(category)}
            className="group cursor-pointer bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-2xs hover:shadow-xl hover:border-brand-200 transition-all duration-300 flex flex-col"
          >
            {/* Card Image Cover */}
            <div className="relative h-48 w-full overflow-hidden bg-stone-100">
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent" />

              {/* Top Badges */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                {category.badge ? (
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white/95 text-brand-700 backdrop-blur-md rounded-full shadow-xs">
                    {category.badge}
                  </span>
                ) : <span />}

                <span className="text-[11px] font-medium px-2 py-1 bg-stone-900/70 text-white backdrop-blur-md rounded-full flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-300" />
                  <span>{category.estimatedLeadTime.split(' ')[0]} {category.estimatedLeadTime.split(' ')[1]}</span>
                </span>
              </div>

              {/* Title Overlay on Image Bottom */}
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h3 className="text-lg font-extrabold tracking-tight leading-snug group-hover:text-brand-200 transition-colors">
                  {category.title}
                </h3>
                <p className="text-xs text-stone-200 font-medium line-clamp-1">
                  {category.tagline}
                </p>
              </div>
            </div>

            {/* Card Details Body */}
            <div className="p-4 flex-1 flex flex-col justify-between bg-white">
              <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                {category.description}
              </p>

              {/* Tags / Highlights */}
              <div className="mt-3.5 pt-3 border-t border-stone-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1 max-w-[80%]">
                  {category.popularFor.slice(0, 2).map((item, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium text-stone-600 bg-stone-100 px-2 py-0.5 rounded-md"
                    >
                      {item}
                    </span>
                  ))}
                  {category.popularFor.length > 2 && (
                    <span className="text-[10px] text-stone-400 font-medium px-1">
                      +{category.popularFor.length - 2}
                    </span>
                  )}
                </div>

                <div className="w-7 h-7 rounded-full bg-stone-100 group-hover:bg-brand-600 group-hover:text-white text-stone-500 flex items-center justify-center transition-colors flex-shrink-0">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
