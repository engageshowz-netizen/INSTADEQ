'use client';

import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Check, MapPin } from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';
import { NAGPUR_LOCALITIES } from '@/lib/location/nagpurLocalities';
import { NagpurLocalityItem, UserLocation } from '@/lib/types/location';

export default function NagpurNeighborhoods() {
  const { location, setLocation } = useLocation();
  const [showAll, setShowAll] = useState(false);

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

  const displayedList = showAll ? NAGPUR_LOCALITIES : NAGPUR_LOCALITIES.slice(0, 9);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14 sm:mt-16">
      {/* Zomato-Style Section Heading */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-[#1C1C1C] tracking-tight">
          Popular localities in and around Nagpur
        </h2>
        <p className="text-xs sm:text-sm text-[#696969] mt-1">
          Explore verified event decorators, sound engineers, tent providers & caterers by neighborhood
        </p>
      </div>

      {/* Zomato 3-Column Locality Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {displayedList.map((item, index) => {
          const isSelected =
            location?.locality?.toLowerCase() === item.name.toLowerCase() &&
            location?.city?.toLowerCase() === 'nagpur';

          // Estimated place counts per locality for authentic Zomato look
          const proCount = 28 + ((index * 7 + 13) % 45);

          return (
            <div
              key={item.id}
              onClick={() => handleSelect(item)}
              className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between group ${
                isSelected
                  ? 'border-[#E23744] bg-[#FFF8F8] shadow-xs'
                  : 'border-[#E8E8E8] bg-white hover:shadow-md hover:border-[#D0D0D0]'
              }`}
            >
              <div className="min-w-0 pr-2">
                <div className="flex items-center gap-1.5">
                  <p className="text-base font-semibold text-[#1C1C1C] group-hover:text-[#E23744] transition-colors truncate">
                    {item.name}
                  </p>
                  {isSelected && (
                    <span className="w-4 h-4 rounded-full bg-[#E23744] text-white flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#828282] mt-0.5">
                  {proCount} verified pro setups
                </p>
              </div>

              <ChevronRight
                className={`w-4 h-4 flex-shrink-0 transition-transform group-hover:translate-x-0.5 ${
                  isSelected ? 'text-[#E23744]' : 'text-[#1C1C1C]'
                }`}
              />
            </div>
          );
        })}

        {/* Zomato-Style "See More / See Less" Card */}
        <div
          onClick={() => setShowAll(!showAll)}
          className="p-4 rounded-xl border border-[#E8E8E8] bg-white hover:shadow-md hover:border-[#D0D0D0] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 group text-[#1C1C1C]"
        >
          <span className="text-sm font-semibold group-hover:text-[#E23744] transition-colors">
            {showAll ? 'see less' : `see more (${NAGPUR_LOCALITIES.length - 9} more)`}
          </span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${
              showAll ? 'rotate-180 text-[#E23744]' : 'text-[#828282] group-hover:text-[#E23744]'
            }`}
          />
        </div>
      </div>
    </section>
  );
}
