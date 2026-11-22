'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import WireframeHeader from '@/components/header/WireframeHeader';
import PromoCarousel from '@/components/home/PromoCarousel';
import PillSearchBar from '@/components/home/PillSearchBar';
import ThreeActionCards from '@/components/home/ThreeActionCards';
import OurServicesSection from '@/components/home/OurServicesSection';
import NagpurNeighborhoods from '@/components/home/NagpurNeighborhoods';
import TrustGuarantees from '@/components/home/TrustGuarantees';
import CategoryDetailModal from '@/components/home/CategoryDetailModal';
import ZomatoFooter from '@/components/footer/ZomatoFooter';
import { CoreServiceOption, FIVE_CORE_SERVICES } from '@/lib/data/servicesData';
import { useLocation } from '@/lib/location/locationContext';

export default function HomePage() {
  const router = useRouter();
  const { location } = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<CoreServiceOption | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const servicesRef = useRef<HTMLDivElement>(null);

  const handleScrollToServices = () => {
    if (servicesRef.current) {
      servicesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePostRequirement = () => {
    // Navigate to the Organise Event Request flow!
    router.push('/organise');
  };

  const handleDiscoverServices = () => {
    // Navigate to the Discover Marketplace view requested by user!
    router.push('/discover');
  };

  const handleExplorePackages = () => {
    // Navigate to the Curated Packages Marketplace!
    router.push('/packages');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 1. Header:
          📍 <AREA NAME> (Auto-detected area, e.g. SADAR, DHARAMPETH)
          + Brand Logo & Google Sign In
      */}
      <WireframeHeader />

      {/* Main Container: Exact wireframe layout */}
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
            // Live query filter
          }}
        />

        {/* 4. Three Major Action Cards (Organise, Discover, Packages) matching exact wireframe */}
        <ThreeActionCards
          onPostRequirement={handlePostRequirement}
          onDiscoverServices={handleDiscoverServices}
          onExplorePackages={handleExplorePackages}
        />

        {/* 5. Centered Section: OUR SERVICES */}
        <div ref={servicesRef}>
          <OurServicesSection
            selectedCategoryId={selectedFilter}
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            onSelectFilter={(id) => setSelectedFilter(id)}
          />
        </div>

        {/* 6. Popular Localities in and around Nagpur */}
        <NagpurNeighborhoods />

        {/* 7. Trust & Guarantees */}
        <TrustGuarantees />
      </main>

      {/* Category Detail & Requirement Modal */}
      <CategoryDetailModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />

      {/* Clean Zomato-style Light Footer */}
      <ZomatoFooter />
    </div>
  );
}
