'use client';

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, X, Check, Plus } from 'lucide-react';
import { EventArchetype } from '@/lib/data/occasionsData';

export interface EventServiceOption {
  id: string;
  name: string;
  category: string;
  keywords: string;
  archetypes: EventArchetype[];
  matchOccasion?: (occLower: string) => boolean;
}

export const ALL_EVENT_SERVICES: EventServiceOption[] = [
  {
    id: 'haldi_decor',
    name: 'Haldi Decoration',
    category: 'Decor & Setup',
    keywords: 'haldi decoration genda phool marigold jhoola yellow floral setup',
    archetypes: ['wedding'],
    matchOccasion: (occ) => occ.includes('haldi') || occ.includes('pithi') || occ.includes('wedding') || occ.includes('shaadi') || occ.includes('vivah') || occ.includes('lagna'),
  },
  {
    id: 'haldi_entry',
    name: 'Haldi Entry',
    category: 'Entries & SFX',
    keywords: 'haldi entry phoolon ki chadar colour smoke bomb dhol couple entry',
    archetypes: ['wedding'],
    matchOccasion: (occ) => occ.includes('haldi') || occ.includes('pithi') || occ.includes('wedding') || occ.includes('shaadi'),
  },
  {
    id: 'wedding_decor',
    name: 'Wedding Decoration',
    category: 'Decor & Setup',
    keywords: 'wedding decoration mandap varmala entrance gate floral shaadi decor',
    archetypes: ['wedding'],
    matchOccasion: (occ) => !occ.includes('haldi') && !occ.includes('mehendi'),
  },
  {
    id: 'reception_stage',
    name: 'Reception Stage',
    category: 'Decor & Setup',
    keywords: 'reception stage backdrop sofa floral arch chandelier couple stage',
    archetypes: ['wedding', 'birthday'],
    matchOccasion: (occ) => occ.includes('reception') || occ.includes('wedding') || occ.includes('shaadi') || occ.includes('engagement') || occ.includes('anniversary') || occ.includes('roka'),
  },
  {
    id: 'wedding_carnival',
    name: 'Wedding Carnival',
    category: 'Entertainment & Theme',
    keywords: 'wedding carnival mela games bangle maker tarot puppet photo booth fun',
    archetypes: ['wedding'],
    matchOccasion: (occ) => occ.includes('wedding') || occ.includes('shaadi') || occ.includes('carnival') || occ.includes('mehendi') || occ.includes('sangeet'),
  },
  {
    id: 'decor_tent',
    name: 'Decoration Tent',
    category: 'Decor & Infrastructure',
    keywords: 'decoration tent shamiana german hangar canopy pandal drape lighting',
    archetypes: ['wedding', 'pooja', 'corporate', 'birthday', 'baby_family', 'general'],
  },
  {
    id: 'choreo',
    name: 'Sangeet Choreographer',
    category: 'Dance & Talent',
    keywords: 'choreographer dance sangeet couple flashmob rehearsal',
    archetypes: ['wedding', 'corporate'],
    matchOccasion: (occ) => occ.includes('sangeet') || occ.includes('wedding') || occ.includes('shaadi') || occ.includes('mehendi') || occ.includes('annual') || occ.includes('gala'),
  },
  {
    id: 'designer',
    name: 'Clothes Designer & Outfit Rental',
    category: 'Fashion & Styling',
    keywords: 'clothes designer lehenga sherwani styling tailoring saree draping',
    archetypes: ['wedding', 'pooja', 'baby_family', 'birthday'],
  },
  {
    id: 'mehendi',
    name: 'Mehendi Artist (Bridal & Guests)',
    category: 'Beauty & Tradition',
    keywords: 'mehendi mehndi henna bridal organic arabic',
    archetypes: ['wedding', 'pooja', 'baby_family'],
  },
  {
    id: 'mua',
    name: 'Makeup & Hair Stylist (MUA)',
    category: 'Beauty & Tradition',
    keywords: 'makeup artist mua hair bridal hd airbrush glam',
    archetypes: ['wedding', 'birthday', 'baby_family', 'house_party'],
  },
  {
    id: 'booth360',
    name: '360 Video Booth & Neon Wall',
    category: 'Photo & Visuals',
    keywords: '360 video booth selfie mirror neon photo wall',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate', 'general'],
    matchOccasion: (occ) => !occ.includes('haldi'),
  },
  {
    id: 'dj',
    name: 'DJ, Sound & Moving Head Lights',
    category: 'Audio & Lighting',
    keywords: 'dj sound speaker jbl truss lights subwoofer music',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate', 'general'],
  },
  {
    id: 'dj_player',
    name: 'DJ Player',
    category: 'Audio & Lighting',
    keywords: 'dj player pioneer cdj controller console deck mixer sound',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate', 'general'],
  },
  {
    id: 'console_table',
    name: 'Console Table',
    category: 'Decor & Infrastructure',
    keywords: 'console table dj console facade welcome desk bar counter acrylic mirror',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate', 'general'],
  },
  {
    id: 'afro_artist',
    name: 'Afro Artist',
    category: 'Music & Artists',
    keywords: 'afro artist afro house percussion dj live set club sundowner',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate', 'general'],
    matchOccasion: (occ) => !occ.includes('pooja') && !occ.includes('griha') && !occ.includes('hawan'),
  },
  {
    id: 'afro_bollywood_artist',
    name: 'Afro Bollywood Artist',
    category: 'Music & Artists',
    keywords: 'afro bollywood artist fusion dj percussion remix party',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate', 'general'],
    matchOccasion: (occ) => !occ.includes('pooja') && !occ.includes('griha') && !occ.includes('hawan'),
  },
  {
    id: 'bollywood_artist',
    name: 'Bollywood Artist',
    category: 'Music & Artists',
    keywords: 'bollywood artist singer dj performer sangeet party live',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate', 'general'],
    matchOccasion: (occ) => !occ.includes('pooja') && !occ.includes('griha') && !occ.includes('hawan'),
  },
  {
    id: 'bollytech_artist',
    name: 'Bollytech Artist',
    category: 'Music & Artists',
    keywords: 'bollytech bollytect artist bollywood techno electronic dj remix rave',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate', 'general'],
    matchOccasion: (occ) => !occ.includes('pooja') && !occ.includes('griha') && !occ.includes('hawan'),
  },
  {
    id: 'on_demand_local_artists',
    name: 'On-Demand Local Artists',
    category: 'Music & Artists',
    keywords: 'on demand local artists nagpur performers singers dancers bands dj',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate', 'baby_family', 'general'],
  },
  {
    id: 'bar',
    name: 'Cocktail Bartender & Molecular Bar',
    category: 'Food & Drinks',
    keywords: 'bartender cocktail mocktail flair bar drinks mixologist',
    archetypes: ['house_party', 'wedding', 'corporate'],
    matchOccasion: (occ) => occ.includes('cocktail') || occ.includes('house') || occ.includes('sangeet') || occ.includes('bachelor') || occ.includes('private') || occ.includes('office') || occ.includes('gala') || occ.includes('reception') || occ.includes('wedding'),
  },
  {
    id: 'dhol',
    name: 'Nagpur Nasik Dhol & Band',
    category: 'Music & Entry',
    keywords: 'nasik dhol puneri dhol baraat percussion live band',
    archetypes: ['wedding', 'birthday', 'corporate'],
  },
  {
    id: 'night_fire_show',
    name: 'Night Fire Show',
    category: 'Special Effects',
    keywords: 'night fire show fire juggling flame pyro sparklers outdoor show',
    archetypes: ['wedding', 'house_party', 'corporate'],
    matchOccasion: (occ) => !occ.includes('haldi') && !occ.includes('pooja'),
  },
  {
    id: 'countdown',
    name: 'Countdown',
    category: 'Special Effects',
    keywords: 'countdown led timer pyro reveal nye birthday launch grand countdown',
    archetypes: ['birthday', 'house_party', 'corporate', 'general'],
  },
  {
    id: 'pyro',
    name: 'Cold Pyro & Dry Ice Smoke FX',
    category: 'Special Effects',
    keywords: 'cold pyro sparks dry ice fog cloud smoke entry confetti',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate'],
  },
  {
    id: 'sfx_30s',
    name: 'Back Stage SFX (30 Seconds)',
    category: 'Special Effects',
    keywords: 'back stage sfx 30 seconds 30s cold pyro sparkler fountain entry',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate'],
  },
  {
    id: 'sfx_60s',
    name: 'Back Stage SFX (60 Seconds)',
    category: 'Special Effects',
    keywords: 'back stage sfx 60 seconds 60s 1 min cold pyro sparkler fountain',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate'],
  },
  {
    id: 'sfx_2m',
    name: 'Back Stage SFX (2 Minutes)',
    category: 'Special Effects',
    keywords: 'back stage sfx 2 minutes 2m extended cold pyro sparkler display',
    archetypes: ['wedding', 'corporate'],
  },
  {
    id: 'sfx_3m',
    name: 'Back Stage SFX (3 Minutes)',
    category: 'Special Effects',
    keywords: 'back stage sfx 3 minutes 3m sangeet varmala cold pyro display',
    archetypes: ['wedding', 'corporate'],
  },
  {
    id: 'sfx_4m',
    name: 'Back Stage SFX (4 Minutes)',
    category: 'Special Effects',
    keywords: 'back stage sfx 4 minutes 4m grand stage pyro show',
    archetypes: ['wedding'],
  },
  {
    id: 'sfx_5m',
    name: 'Back Stage SFX (5 Minutes)',
    category: 'Special Effects',
    keywords: 'back stage sfx 5 minutes 5m mega finale cold pyro sparks show',
    archetypes: ['wedding'],
  },
  {
    id: 'catering_veg',
    name: 'Pure Veg / Royal Buffet Catering',
    category: 'Food & Drinks',
    keywords: 'catering food veg buffet paneer chaat live counter',
    archetypes: ['wedding', 'birthday', 'house_party', 'pooja', 'corporate', 'baby_family', 'general'],
  },
  {
    id: 'catering_saoji',
    name: 'Nagpur Saoji Non-Veg Catering',
    category: 'Food & Drinks',
    keywords: 'saoji non veg chicken mutton biryani catering food',
    archetypes: ['wedding', 'birthday', 'house_party', 'corporate', 'general'],
  },
  {
    id: 'cake',
    name: 'Custom Cake & Waffle Bar',
    category: 'Food & Drinks',
    keywords: 'cake bento fondant dessert waffle chocolate fountain',
    archetypes: ['birthday', 'baby_family', 'house_party', 'wedding'],
  },
  {
    id: 'photo_drone',
    name: 'Candid Photographer & 4K Drone',
    category: 'Photo & Visuals',
    keywords: 'photographer videographer drone cinematic candid reel',
    archetypes: ['wedding', 'birthday', 'house_party', 'pooja', 'corporate', 'baby_family', 'general'],
  },
  {
    id: 'decor_balloon',
    name: 'Balloon & Aesthetic Theme Decor',
    category: 'Decor & Setup',
    keywords: 'balloon backdrop pastel neon ring birthday decor',
    archetypes: ['birthday', 'house_party', 'baby_family', 'corporate'],
  },
  {
    id: 'decor_floral',
    name: 'Pooja / Mandap Floral Decor',
    category: 'Decor & Setup',
    keywords: 'pooja mandap stage floral genda phool toran hawan',
    archetypes: ['pooja', 'wedding', 'baby_family'],
  },
  {
    id: 'bouncers',
    name: 'Uniformed Bouncers & Security',
    category: 'Staff & Security',
    keywords: 'bouncers security guards crowd management',
    archetypes: ['wedding', 'house_party', 'corporate', 'pooja', 'birthday'],
  },
  {
    id: 'valet_parking',
    name: 'Valet Parking & Traffic Helpers',
    category: 'Staff & Security',
    keywords: 'valet parking drivers traffic helpers guest car management',
    archetypes: ['wedding', 'house_party', 'corporate', 'pooja', 'birthday'],
  },
  {
    id: 'pandit_ji',
    name: 'Pandit Ji / Purohit',
    category: 'Pooja & Rituals',
    keywords: 'pandit ji purohit maharaj vedic priest marriage pooja griha pravesh hawan',
    archetypes: ['pooja', 'wedding', 'baby_family'],
  },
  {
    id: 'pooja_samagri',
    name: 'Complete Pooja Samagri Kit',
    category: 'Pooja & Rituals',
    keywords: 'pooja samagri kit kalash narial agarbatti camphor dhoop haldi kumkum flowers',
    archetypes: ['pooja', 'wedding', 'baby_family'],
  },
  {
    id: 'hawan_kund',
    name: 'Hawan Kund & Samidha Setup',
    category: 'Pooja & Rituals',
    keywords: 'hawan kund samidha cow ghee wood yagya homa vastu shanti',
    archetypes: ['pooja', 'wedding'],
  },
  {
    id: 'prasad_bhandara',
    name: 'Prasad, Bhog & Bhandara Catering',
    category: 'Food & Drinks',
    keywords: 'prasad bhog bhandara satyanarayan halwa puri kheer sattvic food',
    archetypes: ['pooja', 'baby_family'],
  },
  {
    id: 'shehnai_bhajan',
    name: 'Shehnai, Nagada & Bhajan Mandali',
    category: 'Music & Entry',
    keywords: 'shehnai nagada bhajan mandali kirtan devotional music',
    archetypes: ['pooja', 'wedding', 'baby_family'],
  },
  {
    id: 'pooja_sound',
    name: 'Sound & Cordless Mic for Mantra / Bhajan',
    category: 'Audio & Lighting',
    keywords: 'sound speaker cordless mic mantra bhajan katha audio',
    archetypes: ['pooja'],
  },
  {
    id: 'av_led_corporate',
    name: 'AV, Projector, LED Wall & Podium',
    category: 'Audio & Lighting',
    keywords: 'av projector led wall podium lapel mic conference seminar screen',
    archetypes: ['corporate', 'wedding', 'birthday'],
  },
  {
    id: 'kids_magician',
    name: 'Magician, Puppet Show & Kids Games',
    category: 'Entertainment',
    keywords: 'magician puppet show kids games balloon twister mascot birthday',
    archetypes: ['birthday', 'baby_family', 'wedding'],
  },
  {
    id: 'anchor',
    name: 'Event Anchor / Emcee & Games',
    category: 'Dance & Talent',
    keywords: 'anchor emcee host standup comedian games',
    archetypes: ['wedding', 'birthday', 'corporate', 'baby_family', 'house_party'],
  },
  {
    id: 'tattoo_caricature',
    name: 'Live Tattoo & Caricature Booth',
    category: 'Entertainment',
    keywords: 'tattoo artist caricature magician entertainment',
    archetypes: ['birthday', 'house_party', 'wedding', 'baby_family'],
  },
  {
    id: 'seating_tent',
    name: 'Chairs, Tables, Coolers & Tent',
    category: 'Infrastructure',
    keywords: 'chairs tables shamiana tent cooler mist fan seating',
    archetypes: ['wedding', 'birthday', 'house_party', 'pooja', 'corporate', 'baby_family', 'general'],
  },
];

export function getServicesForOccasion(
  occasion: string,
  archetype: EventArchetype
): EventServiceOption[] {
  const occLower = (occasion || '').trim().toLowerCase();
  return ALL_EVENT_SERVICES.filter((svc) => {
    const archetypeMatch = svc.archetypes.includes(archetype) || archetype === 'general';
    if (!archetypeMatch) return false;
    if (svc.matchOccasion) {
      return svc.matchOccasion(occLower);
    }
    return true;
  });
}

interface ServiceSearchSelectorProps {
  selectedOccasion: string;
  selectedArchetype: EventArchetype;
  selectedServices: string[];
  onChangeServices: (services: string[]) => void;
  hideSelectedTags?: boolean;
}

export default function ServiceSearchSelector({
  selectedOccasion,
  selectedArchetype,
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

  const occasionServices = useMemo(() => {
    return getServicesForOccasion(selectedOccasion, selectedArchetype);
  }, [selectedOccasion, selectedArchetype]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return occasionServices;
    return occasionServices.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.keywords.toLowerCase().includes(q)
    );
  }, [query, occasionServices]);

  const toggleService = (serviceName: string) => {
    if (selectedServices.includes(serviceName)) {
      onChangeServices(selectedServices.filter((s) => s !== serviceName));
    } else {
      onChangeServices([...selectedServices, serviceName]);
    }
    setQuery('');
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
        <div className="flex items-center gap-2.5 w-full rounded-xl px-3.5 py-2.5 bg-[#11060C] border border-white/15 focus-within:border-[#EE136B] focus-within:ring-2 focus-within:ring-[#EE136B]/20 transition-all">
          <Search className="w-4 h-4 text-[#EE136B] flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={`Search services for ${selectedOccasion || 'your event'}...`}
            className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-white/35 focus:outline-none font-medium"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-0.5 rounded-full text-white/45 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          {isOpen && (
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white/10 text-white/80 hover:bg-white/20 cursor-pointer flex-shrink-0"
            >
              Done
            </button>
          )}
        </div>

        {isOpen && (
          <div className="absolute left-0 right-0 top-full mt-1.5 bg-[#180A12] rounded-xl border border-white/15 shadow-2xl z-40 max-h-64 overflow-y-auto no-scrollbar py-1 divide-y divide-white/[0.06]">
            {filtered.map((item) => {
              const isAdded = selectedServices.includes(item.name);
              return (
                <div
                  key={item.id}
                  onClick={() => toggleService(item.name)}
                  className={`w-full px-3.5 py-2 text-left flex items-center justify-between transition-colors cursor-pointer ${
                    isAdded ? 'bg-[#EE136B]/10 text-white' : 'hover:bg-white/[0.05] text-white/90'
                  }`}
                >
                  <div className="min-w-0 pr-2 flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-medium text-white truncate">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-medium text-white/55 bg-white/10 px-1.5 py-0.5 rounded hidden sm:inline">
                      {item.category}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleService(item.name);
                    }}
                    className={
                      isAdded
                        ? 'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EE136B]/20 text-[#FF4F93] border border-[#EE136B]/40 text-[11px] font-semibold flex-shrink-0 cursor-pointer'
                        : 'inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EE136B] hover:bg-[#FF2A7D] text-white text-[11px] font-semibold flex-shrink-0 cursor-pointer'
                    }
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3 h-3 stroke-[2.5]" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3 h-3 stroke-[2.5]" />
                        <span>Add</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}

            {query.trim() &&
              !filtered.some((f) => f.name.toLowerCase() === query.trim().toLowerCase()) && (
                <div
                  onClick={() => toggleService(query.trim())}
                  className="w-full px-3.5 py-2 text-left text-xs font-semibold text-white hover:bg-white/[0.06] flex items-center justify-between cursor-pointer bg-white/[0.03]"
                >
                  <span>Custom: &ldquo;{query.trim()}&rdquo;</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleService(query.trim());
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EE136B] hover:bg-[#FF2A7D] text-white text-[11px] font-semibold flex-shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3 h-3 stroke-[2.5]" />
                    <span>Add</span>
                  </button>
                </div>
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
