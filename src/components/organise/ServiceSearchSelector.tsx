'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, Check, Plus } from 'lucide-react';

export interface EventServiceOption {
  id: string;
  name: string;
  category: string;
  keywords: string;
}

export const ALL_EVENT_SERVICES: EventServiceOption[] = [
  { id: 'choreo', name: 'Sangeet Choreographer', category: 'Dance & Talent', keywords: 'choreographer dance sangeet couple flashmob rehearsal' },
  { id: 'designer', name: 'Clothes Designer & Outfit Rental', category: 'Fashion & Styling', keywords: 'clothes designer lehenga sherwani styling tailoring saree draping' },
  { id: 'mehendi', name: 'Mehendi Artist (Bridal & Guests)', category: 'Beauty & Tradition', keywords: 'mehendi mehndi henna bridal organic arabic' },
  { id: 'mua', name: 'Makeup & Hair Stylist (MUA)', category: 'Beauty & Tradition', keywords: 'makeup artist mua hair bridal hd airbrush glam' },
  { id: 'booth360', name: '360 Video Booth & Neon Wall', category: 'Photo & Visuals', keywords: '360 video booth selfie mirror neon photo wall' },
  { id: 'dj', name: 'DJ, Sound & Moving Head Lights', category: 'Audio & Lighting', keywords: 'dj sound speaker jbl truss lights subwoofer music' },
  { id: 'bar', name: 'Cocktail Bartender & Molecular Bar', category: 'Food & Drinks', keywords: 'bartender cocktail mocktail flair bar drinks mixologist' },
  { id: 'dhol', name: 'Nagpur Nasik Dhol & Band', category: 'Music & Entry', keywords: 'nasik dhol puneri dhol baraat percussion live band' },
  { id: 'pyro', name: 'Cold Pyro & Dry Ice Smoke FX', category: 'Special Effects', keywords: 'cold pyro sparks dry ice fog cloud smoke entry confetti' },
  { id: 'catering_veg', name: 'Pure Veg / Royal Buffet Catering', category: 'Food & Drinks', keywords: 'catering food veg buffet paneer chaat live counter' },
  { id: 'catering_saoji', name: 'Nagpur Saoji Non-Veg Catering', category: 'Food & Drinks', keywords: 'saoji non veg chicken mutton biryani catering food' },
  { id: 'cake', name: 'Custom Cake & Waffle Bar', category: 'Food & Drinks', keywords: 'cake bento fondant dessert waffle chocolate fountain' },
  { id: 'photo_drone', name: 'Candid Photographer & 4K Drone', category: 'Photo & Visuals', keywords: 'photographer videographer drone cinematic candid reel' },
  { id: 'decor_balloon', name: 'Balloon & Aesthetic Theme Decor', category: 'Decor & Setup', keywords: 'balloon backdrop pastel neon ring birthday decor' },
  { id: 'decor_floral', name: 'Haldi / Mandap Floral Decor', category: 'Decor & Setup', keywords: 'haldi mandap stage floral genda phool jhoola pooja' },
  { id: 'bouncers', name: 'Uniformed Bouncers & Security', category: 'Staff & Security', keywords: 'bouncers security guards crowd management' },
  { id: 'anchor', name: 'Event Anchor / Emcee & Games', category: 'Dance & Talent', keywords: 'anchor emcee host standup comedian games' },
  { id: 'tattoo_caricature', name: 'Live Tattoo & Caricature Booth', category: 'Entertainment', keywords: 'tattoo artist caricature magician entertainment' },
  { id: 'seating_tent', name: 'Chairs, Tables, Coolers & Tent', category: 'Infrastructure', keywords: 'chairs tables shamiana tent cooler mist fan seating' },
  { id: 'decor_tent', name: 'Decoration Tent', category: 'Decor & Infrastructure', keywords: 'decoration tent shamiana german hangar canopy pandal drape lighting' },
  { id: 'wedding_decor', name: 'Wedding Decoration', category: 'Decor & Setup', keywords: 'wedding decoration mandap varmala entrance gate floral shaadi decor' },
  { id: 'reception_stage', name: 'Reception Stage', category: 'Decor & Setup', keywords: 'reception stage backdrop sofa floral arch chandelier couple stage' },
  { id: 'haldi_decor', name: 'Haldi Decoration', category: 'Decor & Setup', keywords: 'haldi decoration genda phool marigold jhoola yellow floral setup' },
  { id: 'haldi_entry', name: 'Haldi Entry', category: 'Entries & SFX', keywords: 'haldi entry phoolon ki chadar colour smoke bomb dhol couple entry' },
  { id: 'wedding_carnival', name: 'Wedding Carnival', category: 'Entertainment & Theme', keywords: 'wedding carnival mela games bangle maker tarot puppet photo booth fun' },
  { id: 'night_fire_show', name: 'Night Fire Show', category: 'Special Effects', keywords: 'night fire show fire juggling flame pyro sparklers outdoor show' },
  { id: 'countdown', name: 'Countdown', category: 'Special Effects', keywords: 'countdown led timer pyro reveal nyE birthday launch grand countdown' },
  { id: 'sfx_30s', name: 'Back Stage SFX (30 Seconds)', category: 'Special Effects', keywords: 'back stage sfx 30 seconds 30s cold pyro sparkler fountain entry' },
  { id: 'sfx_60s', name: 'Back Stage SFX (60 Seconds)', category: 'Special Effects', keywords: 'back stage sfx 60 seconds 60s 1 min cold pyro sparkler fountain' },
  { id: 'sfx_2m', name: 'Back Stage SFX (2 Minutes)', category: 'Special Effects', keywords: 'back stage sfx 2 minutes 2m extended cold pyro sparkler display' },
  { id: 'sfx_3m', name: 'Back Stage SFX (3 Minutes)', category: 'Special Effects', keywords: 'back stage sfx 3 minutes 3m sangeet varmala cold pyro display' },
  { id: 'sfx_4m', name: 'Back Stage SFX (4 Minutes)', category: 'Special Effects', keywords: 'back stage sfx 4 minutes 4m grand stage pyro show' },
  { id: 'sfx_5m', name: 'Back Stage SFX (5 Minutes)', category: 'Special Effects', keywords: 'back stage sfx 5 minutes 5m mega finale cold pyro sparks show' },
];

interface ServiceSearchSelectorProps {
  selectedServices: string[];
  onChangeServices: (services: string[]) => void;
  hideSelectedTags?: boolean;
}

export default function ServiceSearchSelector({
  selectedServices,
  onChangeServices,
  hideSelectedTags = false,
}: ServiceSearchSelectorProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_EVENT_SERVICES.slice(0, 8);
    return ALL_EVENT_SERVICES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.keywords.toLowerCase().includes(q)
    ).slice(0, 10);
  }, [query]);

  const toggleService = (serviceName: string) => {
    if (selectedServices.includes(serviceName)) {
      onChangeServices(selectedServices.filter((s) => s !== serviceName));
    } else {
      onChangeServices([...selectedServices, serviceName]);
    }
    setQuery('');
    setIsOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered.length > 0 && query.trim()) {
        toggleService(filtered[0].name);
      } else if (query.trim()) {
        toggleService(query.trim());
      }
    }
  };

  return (
    <div ref={containerRef} className="relative w-full space-y-2">
      <div className="relative">
        <div className="flex items-center gap-2.5 w-full rounded-xl px-3.5 py-2.5 bg-white border border-stone-300 focus-within:border-stone-900 focus-within:ring-2 focus-within:ring-stone-900/5 transition-all">
          <Search className="w-4 h-4 text-stone-400 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search & add services (e.g. Choreographer, Designer, Mehendi, DJ, 360 Booth...)"
            className="w-full bg-transparent text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:outline-none font-medium"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-0.5 rounded-full text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {isOpen && (
          <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl border border-stone-200 shadow-xl z-40 max-h-60 overflow-y-auto no-scrollbar py-1 divide-y divide-stone-100">
            {filtered.map((item) => {
              const isAdded = selectedServices.includes(item.name);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleService(item.name)}
                  className={`w-full px-3.5 py-2 text-left flex items-center justify-between transition-colors cursor-pointer ${
                    isAdded ? 'bg-stone-100 text-stone-900' : 'hover:bg-stone-50 text-stone-800'
                  }`}
                >
                  <div className="min-w-0 pr-2 flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-medium text-stone-900 truncate">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-medium text-stone-400 bg-stone-100 px-1.5 py-0.5 rounded">
                      {item.category}
                    </span>
                  </div>
                  {isAdded ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
                  )}
                </button>
              );
            })}

            {query.trim() &&
              !filtered.some((f) => f.name.toLowerCase() === query.trim().toLowerCase()) && (
                <button
                  type="button"
                  onClick={() => toggleService(query.trim())}
                  className="w-full px-3.5 py-2 text-left text-xs font-semibold text-stone-800 hover:bg-stone-50 flex items-center justify-between cursor-pointer bg-stone-50/50"
                >
                  <span>Add custom service: &ldquo;{query.trim()}&rdquo;</span>
                  <Plus className="w-3.5 h-3.5 text-stone-500" />
                </button>
              )}
          </div>
        )}
      </div>

      {/* Selected Services Compact Tags */}
      {!hideSelectedTags && selectedServices.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {selectedServices.map((svc) => (
            <span
              key={svc}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-900 text-white text-[11px] font-medium"
            >
              <span>{svc}</span>
              <button
                type="button"
                onClick={() => onChangeServices(selectedServices.filter((s) => s !== svc))}
                className="text-stone-400 hover:text-white cursor-pointer"
                aria-label={`Remove ${svc}`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
