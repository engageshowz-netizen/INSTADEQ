'use client';

import React, { useState, useRef } from 'react';
import WireframeHeader from '@/components/header/WireframeHeader';
import PromoCarousel from '@/components/home/PromoCarousel';
import PillSearchBar from '@/components/home/PillSearchBar';
import FiveCoreTiles from '@/components/home/FiveCoreTiles';
import OurServicesSection from '@/components/home/OurServicesSection';
import NagpurNeighborhoods from '@/components/home/NagpurNeighborhoods';
import TrustGuarantees from '@/components/home/TrustGuarantees';
import CategoryDetailModal from '@/components/home/CategoryDetailModal';
import ZomatoFooter from '@/components/footer/ZomatoFooter';
import { CoreServiceOption, FIVE_CORE_SERVICES } from '@/lib/data/servicesData';
import { useLocation } from '@/lib/location/locationContext';

export default function HomePage() {
  const { location } = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<CoreServiceOption | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const servicesRef = useRef<HTMLDivElement>(null);

  const handleScrollToServices = () => {
    if (servicesRef.current) {
      servicesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategorySelectFromTile = (category: CoreServiceOption) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 1. Header matching wireframe:
          (Location may vary)
          📍 SADAR
          + Brand Logo & Google Sign In
      */}
      <WireframeHeader />

      {/* Main Container: Mobile-first & elegant responsive canvas */}
      <main className="flex-1 max-w-md sm:max-w-xl md:max-w-3xl mx-auto w-full px-4 sm:px-6 py-4 sm:py-6">
        {/* 2. Promotion Images in Slides with Dots (••••••) */}
        <PromoCarousel
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setSelectedFilter(cat.id);
          }}
        />

        {/* 3. Oval Pill Shaped Search Bar with 🔍 */}
        <PillSearchBar
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setSelectedFilter(cat.id);
            handleScrollToServices();
          }}
          onSearchFilterChange={(query) => {
            // Optional live query filter
          }}
        />

        {/* 4. Exactly 5 Core Buttons:
            Row 1: [ DECOR ] [ TENTS ] [ CATER ]
            Row 2: [ DJ & SOUND ] [ PHOTO & VIDEO ]
        */}
        <FiveCoreTiles
          selectedCategoryId={selectedFilter}
          onSelectCategory={handleCategorySelectFromTile}
          onSelectFilter={(id) => {
            setSelectedFilter(id);
            if (id) {
              const matched = FIVE_CORE_SERVICES.find((s) => s.id === id);
              if (matched) setSelectedCategory(matched);
            }
          }}
          onScrollToServices={handleScrollToServices}
        />

        {/* 5. Centered Section: OUR SERVICES */}
        <div ref={servicesRef}>
          <OurServicesSection
            selectedCategoryId={selectedFilter}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onSelectFilter={(id) => setSelectedFilter(id)}
          />
        </div>

        {/* 6. Popular Localities in and around Nagpur (Zomato 3-column layout) */}
        <NagpurNeighborhoods />

        {/* 7. Trust & Guarantees (Clean white cards) */}
        <TrustGuarantees />
      </main>

      {/* Category Detail Modal (Connected directly to Supabase inquiries backend) */}
      <CategoryDetailModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />

      {/* Clean Zomato-style Light Footer */}
      <ZomatoFooter />
    </div>
  );
}
