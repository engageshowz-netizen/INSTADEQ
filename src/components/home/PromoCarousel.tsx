'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface PromoCarouselProps {
  onSelectCategory: (category: CoreServiceOption) => void;
}

export const PROMO_SLIDES = [
  {
    id: 'decor-mandap',
    categoryId: 'decoration',
    tag: 'FESTIVE SPECIAL',
    title: 'Royal Wedding Mandaps & Floral Decor',
    subtitle: 'Fresh marigolds, roses & fairy-lit walkways across Nagpur',
    image: '/images/decor-mandap-4k.jpg',
  },
  {
    id: 'tents-hangar',
    categoryId: 'tents',
    tag: 'ALL-WEATHER',
    title: 'Clear-Span Luxury German Hangars',
    subtitle: 'Air-conditioned column-free structures for 200 to 5,000+ guests',
    image: '/images/tents-hangar-4k.jpg',
  },
  {
    id: 'catering-buffet',
    categoryId: 'catering',
    tag: 'ROYAL HOSPITALITY',
    title: 'Grand Indian Wedding Buffet & Live Chaat',
    subtitle: 'Authentic Maharashtrian feasts, copper handis & dessert bars',
    image: '/images/catering-buffet-4k.jpg',
  },
  {
    id: 'dj-sangeet',
    categoryId: 'dj',
    tag: 'CONCERT SANGEET',
    title: 'JBL Line-Arrays & Baarat Party DJs',
    subtitle: 'High-impact sound towers, moving lasers & cold pyro fountains',
    image: '/images/dj-sangeet-4k.jpg',
  },
  {
    id: 'photo-candid',
    categoryId: 'photography',
    tag: 'CINEMATIC 4K',
    title: 'Award-Winning Candid Wedding Films',
    subtitle: 'Spontaneous emotions & cinematic teasers delivered in 48 hours',
    image: '/images/photo-candid-4k.jpg',
  },
  {
    id: 'decor-haldi',
    categoryId: 'decoration',
    tag: 'HALDI SPECIAL',
    title: 'Sunlit Marigold Torans & Floral Swings',
    subtitle: 'Vibrant yellow & orange setup for joyful Haldi & Mehendi rituals',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'tents-night',
    categoryId: 'tents',
    tag: 'NIGHT RECEPTIONS',
    title: 'Enchanted Fairylit Lawn Marquee Pavilions',
    subtitle: 'Grand chandeliers and ivory ceiling drapery for lawn banquets',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'catering-curries',
    categoryId: 'catering',
    tag: 'AUTHENTIC FLAVORS',
    title: 'Steaming Handi Biryanis & Dal Makhani',
    subtitle: 'Master chef culinary brigades with strict hygiene standards',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'dj-lasers',
    categoryId: 'dj',
    tag: 'STAGE LIGHTS',
    title: 'Moving Beam Lasers & Intelligent Truss Lights',
    subtitle: 'Full club atmosphere on customized illuminated LED dancefloors',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'photo-palace',
    categoryId: 'photography',
    tag: 'HERITAGE ROYALTY',
    title: 'Palace Courtyard Cinematic Pre-Wedding Shoots',
    subtitle: 'Timeless magazine-style portraits in dramatic golden-hour lighting',
    image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'decor-pooja',
    categoryId: 'decoration',
    tag: 'TRADITIONAL POOJA',
    title: 'Vedic Mandap & Brass Floral Decor',
    subtitle: 'Respectful home setups for Griha Pravesh & Satyanarayan rituals',
    image: 'https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'tents-canopy',
    categoryId: 'tents',
    tag: 'WEATHERPROOF',
    title: 'High-Truss Terrace & Lawn Canopies',
    subtitle: 'Compact, storm-tested shade structures for intimate home terraces',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'catering-sweets',
    categoryId: 'catering',
    tag: 'LIVE DESSERT BAR',
    title: 'Live Jalebi, Rabdi & Artisanal Mithai',
    subtitle: 'Fresh hot jalebis prepared live before your guests with kesar rabdi',
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'dj-baarat',
    categoryId: 'dj',
    tag: 'BAARAT AUDIO',
    title: 'Baarat Sound Vehicles & Wireless UHF Audio',
    subtitle: 'High-power mobile sound arrays with zero mic feedback',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'photo-bridal',
    categoryId: 'photography',
    tag: 'BRIDAL DETAILS',
    title: 'Macro Polki Jewelry & Henna Artistry',
    subtitle: 'Every delicate bridal ornament captured with macro prime lenses',
    image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'decor-balloon',
    categoryId: 'decoration',
    tag: 'BIRTHDAY THEMES',
    title: 'Pastel Balloon Rings & Custom Neon Signage',
    subtitle: 'Organic chrome balloon arches, cake plinths & character props',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'tents-banquet',
    categoryId: 'tents',
    tag: 'GRAND RECEPTION',
    title: 'Chandeliers & Velvet Draped Banquet Halls',
    subtitle: 'Turn bare grounds into 5-star luxury indoor ballroom spaces',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'catering-chaat',
    categoryId: 'catering',
    tag: 'LIVE STREET FOOD',
    title: 'Nagpur Street Chaat, Dosa & Tandoor Bars',
    subtitle: 'Crisp pani puri, sev puri, pav bhaji & wood-fired pizza counters',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'dj-party',
    categoryId: 'dj',
    tag: 'DANCEFLOOR HITS',
    title: 'Bollywood & Punjabi Commercial DJ Mixing',
    subtitle: 'Experienced event DJs reading the crowd to keep the floor packed',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'photo-drone',
    categoryId: 'photography',
    tag: '4K DRONE REELS',
    title: 'Licensed Aerial Baarat & Venue Cinematography',
    subtitle: 'Breathtaking bird-eye views of grand entries & lawn fireworks',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
  },
];

export default function PromoCarousel({ onSelectCategory }: PromoCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSlides = PROMO_SLIDES.length;

  // Auto-advance every 3.5 seconds
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 3500);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, totalSlides]);

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  // Touch Swipe handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 45) {
      // Swiped left -> next
      handleNext();
    } else if (diff < -45) {
      // Swiped right -> prev
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const activeSlide = PROMO_SLIDES[currentIndex];
  const matchedService = FIVE_CORE_SERVICES.find((s) => s.id === activeSlide.categoryId);

  return (
    <div
      className="relative w-full select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Main Slide Card */}
      <div
        onClick={() => {
          if (matchedService) onSelectCategory(matchedService);
        }}
        className="relative h-52 sm:h-64 md:h-72 w-full rounded-3xl overflow-hidden bg-slate-900 shadow-md cursor-pointer group"
      >
        {/* Slide Image */}
        <img
          src={activeSlide.image}
          alt={activeSlide.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          key={activeSlide.id}
        />

        {/* Cinematic Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

        {/* Counter Pill Badge (e.g. "01 / 20") */}
        <div className="absolute top-3.5 right-3.5 z-20">
          <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-black/55 text-white/95 backdrop-blur-md border border-white/10 shadow-xs">
            {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </div>

        {/* Slide Content Overlay */}
        <div className="absolute inset-0 p-5 sm:p-7 flex flex-col justify-end text-white z-10">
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

        {/* Desktop Prev / Next Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-opacity opacity-0 group-hover:opacity-100 z-20 cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/75 text-white flex items-center justify-center backdrop-blur-xs transition-opacity opacity-0 group-hover:opacity-100 z-20 cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Modern Slide Progress Strip & Dynamic Dots */}
      <div className="flex items-center justify-center gap-1.5 mt-3.5 overflow-hidden max-w-full px-2">
        {PROMO_SLIDES.map((_, idx) => {
          // Dynamic scale: active is wide, neighboring dots are normal, distant dots are small
          const distance = Math.abs(idx - currentIndex);
          const isCurrent = idx === currentIndex;

          return (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                isCurrent
                  ? 'w-5 h-1.5 bg-stone-900'
                  : distance <= 2
                  ? 'w-1.5 h-1.5 bg-stone-400 hover:bg-stone-600'
                  : 'w-1 h-1 bg-stone-300'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          );
        })}
      </div>
    </div>
  );
}
