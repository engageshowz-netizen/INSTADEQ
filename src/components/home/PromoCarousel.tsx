'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface PromoCarouselProps {
  onSelectCategory: (category: CoreServiceOption) => void;
}

const PROMO_SLIDES = [
  {
    id: 'decor-slide',
    categoryId: 'decoration',
    tag: 'FESTIVE SPECIAL',
    title: 'Grand Wedding Mandaps & Floral Decor',
    subtitle: 'Fresh flower torans, balloon backdrops & stage styling across Nagpur',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'tents-slide',
    categoryId: 'tents',
    tag: 'ALL WEATHER',
    title: 'German Hangars & Luxury Canopies',
    subtitle: 'Waterproof clear-span structures for 100 to 5,000+ guest venues',
    image: 'https://images.unsplash.com/photo-1545232979-fbf6711a3788?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'catering-slide',
    categoryId: 'catering',
    tag: 'TASTE VERIFIED',
    title: 'Live Chaat & Authentic Nagpur Feasts',
    subtitle: 'Traditional Maharashtrian, North Indian, live pasta & dessert bars',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'dj-slide',
    categoryId: 'dj',
    tag: 'PRO CONCERT AUDIO',
    title: 'JBL Line-Arrays & Party DJs',
    subtitle: 'High-impact sound systems, moving head lights & dancefloor audio',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'photo-slide',
    categoryId: 'photography',
    tag: 'CINEMATIC 4K',
    title: 'Candid Wedding Films & Drone Shoots',
    subtitle: 'Spontaneous emotions captured by verified Nagpur lens masters',
    image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85',
  },
];

export default function PromoCarousel({ onSelectCategory }: PromoCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 4000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + PROMO_SLIDES.length) % PROMO_SLIDES.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
  };

  const activeSlide = PROMO_SLIDES[currentIndex];
  const matchedService = FIVE_CORE_SERVICES.find((s) => s.id === activeSlide.categoryId);

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main Slide Card (Rounded rectangle matching user wireframe) */}
      <div
        onClick={() => {
          if (matchedService) onSelectCategory(matchedService);
        }}
        className="relative h-48 sm:h-64 md:h-72 w-full rounded-3xl overflow-hidden bg-[#C5D0D9] shadow-md cursor-pointer group"
      >
        {/* Slide Image */}
        <img
          src={activeSlide.image}
          alt={activeSlide.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Overlay gradient for contrast & readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

        {/* Text Overlay */}
        <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-end text-white">
          <div className="max-w-md">
            <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E23744] text-white shadow-xs mb-2">
              {activeSlide.tag}
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-white leading-tight tracking-tight drop-shadow-sm">
              {activeSlide.title}
            </h3>
            <p className="text-xs sm:text-sm text-stone-200 mt-1 line-clamp-1 drop-shadow-xs">
              {activeSlide.subtitle}
            </p>
          </div>
        </div>

        {/* Prev / Next controls */}
        <button
          onClick={handlePrev}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-xs transition-opacity opacity-0 group-hover:opacity-100 z-10"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-xs transition-opacity opacity-0 group-hover:opacity-100 z-10"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Slide Indicator Dots (Matching the exact wireframe `••••••`) */}
      <div className="flex items-center justify-center gap-2 mt-3.5">
        {PROMO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => setCurrentIndex(idx)}
            className={`transition-all duration-300 rounded-full ${
              idx === currentIndex
                ? 'w-6 h-2 bg-[#1C1C1C]'
                : 'w-2 h-2 bg-stone-300 hover:bg-stone-400'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
