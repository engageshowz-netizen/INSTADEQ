'use client';

import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface OurServicesSectionProps {
  selectedCategoryId: string | null;
  onSelectCategory: (category: CoreServiceOption) => void;
  onSelectFilter: (id: string | null) => void;
}

// Comprehensive library of verified 4K Indian celebration & event setups
const SERVICE_GALLERY: Record<string, string[]> = {
  decoration: [
    '/images/decor-mandap-4k.jpg',
    'https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?auto=format&fit=crop&w=1200&q=85',
  ],
  tents: [
    '/images/tents-hangar-4k.jpg',
    'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&w=1200&q=85',
  ],
  catering: [
    '/images/catering-buffet-4k.jpg',
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=1200&q=85',
  ],
  dj: [
    '/images/dj-sangeet-4k.jpg',
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
  ],
  photography: [
    '/images/photo-candid-4k.jpg',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=85',
  ],
};

// All images interleaved for the default "All" showcase (29 images)
const ALL_SHOWCASE_IMAGES: { url: string; serviceId: string }[] = [];
const keys = ['decoration', 'tents', 'catering', 'dj', 'photography'];
const maxLen = Math.max(...keys.map((k) => SERVICE_GALLERY[k].length));

for (let i = 0; i < maxLen; i++) {
  for (const k of keys) {
    if (SERVICE_GALLERY[k][i]) {
      ALL_SHOWCASE_IMAGES.push({
        url: SERVICE_GALLERY[k][i],
        serviceId: k,
      });
    }
  }
}

const FILTER_TABS = [
  { id: null, label: 'All Setups (29)' },
  { id: 'decoration', label: 'Mandap & Decor' },
  { id: 'tents', label: 'German Hangars' },
  { id: 'catering', label: 'Catering & Feasts' },
  { id: 'dj', label: 'DJ & Sangeet' },
  { id: 'photography', label: 'Photography' },
];

export default function OurServicesSection({
  selectedCategoryId,
  onSelectCategory,
  onSelectFilter,
}: OurServicesSectionProps) {
  const imagesToShow = selectedCategoryId
    ? (SERVICE_GALLERY[selectedCategoryId] || []).map((url) => ({
        url,
        serviceId: selectedCategoryId,
      }))
    : ALL_SHOWCASE_IMAGES;

  const handleImageClick = (serviceId: string) => {
    const matched = FIVE_CORE_SERVICES.find((s) => s.id === serviceId);
    if (matched) {
      onSelectCategory(matched);
    }
  };

  return (
    <section id="our-services-section" className="w-full mt-12 sm:mt-16 scroll-mt-24">
      {/* Centered Heading: "OUR SERVICES" */}
      <div className="text-center mb-6 sm:mb-7">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight uppercase">
          OUR SERVICES
        </h2>
        <p className="text-xs sm:text-sm text-stone-500 font-normal mt-1">
          Explore genuine 4K setups created by Nagpur&apos;s finest professionals
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-start sm:justify-center gap-1.5 mb-6 overflow-x-auto no-scrollbar py-1 px-1">
        {FILTER_TABS.map((tab) => {
          const isActive = selectedCategoryId === tab.id;
          return (
            <button
              key={tab.id ?? 'all'}
              onClick={() => onSelectFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer flex-shrink-0 ${
                isActive
                  ? 'bg-stone-900 text-white shadow-2xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ONLY IMAGES — NO OTHER DETAILS (Responsive 2-column image stream on tablet/desktop, 1-col on mobile) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4.5">
        {imagesToShow.map((item, index) => (
          <div
            key={index}
            onClick={() => handleImageClick(item.serviceId)}
            className="w-full h-64 sm:h-76 md:h-80 rounded-2xl overflow-hidden bg-stone-100 shadow-2xs hover:shadow-lg transition-all duration-300 cursor-pointer group relative border border-stone-200/50"
          >
            <img
              src={item.url}
              alt="Indian Event Setup"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
