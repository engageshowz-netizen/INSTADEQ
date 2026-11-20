'use client';

import React from 'react';
import { MapPin, Navigation, Sparkles, Check } from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';
import { NAGPUR_LOCALITIES } from '@/lib/location/nagpurLocalities';
import { NagpurLocalityItem, UserLocation } from '@/lib/types/location';

export default function NagpurNeighborhoods() {
  const { location, setLocation } = useLocation();

  const handleSelect = (item: NagpurLocalityItem) => {
    const newLoc: UserLocation = {
      locality: item.name,
      city: 'Nagpur',
      state: 'Maharashtra',
      pincode: item.pincode,
      formattedAddress: `${item.name}, Nagpur, Maharashtra ${item.pincode}`,
      isCustomManual: true,
      detectedViaGps: false,
    };
    setLocation(newLoc);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
        <div>
          <span className="text-[11px] uppercase font-bold tracking-wider text-brand-600 bg-brand-50 border border-brand-200/60 px-3 py-1 rounded-full">
            Local Coverage
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight mt-2.5">
            Serving Nagpur Neighborhoods
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
            Verified local crews based across East, West, North, Central and South Nagpur
          </p>
        </div>
        <p className="text-xs text-stone-400">
          Click any locality to switch location
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
        {NAGPUR_LOCALITIES.slice(0, 18).map((item) => {
          const isSelected =
            location?.locality?.toLowerCase() === item.name.toLowerCase() &&
            location?.city?.toLowerCase() === 'nagpur';

          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item)}
              className={`p-3 rounded-2xl border text-left transition-all relative ${
                isSelected
                  ? 'border-brand-600 bg-brand-50/70 shadow-xs ring-2 ring-brand-500/20'
                  : 'border-stone-200/80 bg-white hover:border-stone-300 hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-stone-400">
                  {item.pincode}
                </span>
                {isSelected && (
                  <span className="w-4 h-4 rounded-full bg-brand-600 text-white flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}
              </div>
              <p
                className={`text-xs font-bold mt-1 truncate ${
                  isSelected ? 'text-brand-950' : 'text-stone-900'
                }`}
              >
                {item.name}
              </p>
              <span className="text-[10px] text-stone-400 block mt-0.5">
                {item.zone} Zone
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
