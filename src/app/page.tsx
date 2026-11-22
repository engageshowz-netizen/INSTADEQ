'use client';

import React, { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Bot, ArrowRight } from 'lucide-react';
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

        {/* Dedicated Fast AI Event Planner Chat Banner */}
        <div className="mt-4 p-4 rounded-2xl bg-[#111827] text-white shadow-sm flex items-center justify-between gap-3 border border-stone-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0 text-emerald-400">
              <Bot className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                  Chat with InstaDeq AI Planner
                </h4>
                <span className="px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[9px] uppercase tracking-wide border border-emerald-500/30">
                  Fast
                </span>
              </div>
              <p className="text-[11px] text-stone-300 truncate">
                Ask budgets, checklists &amp; vendor recommendations across Nagpur
              </p>
            </div>
          </div>
          <button
            onClick={() => router.push('/chat')}
            className="px-3.5 py-2 rounded-xl bg-white text-stone-900 text-xs font-bold hover:bg-stone-100 transition-colors flex items-center gap-1 flex-shrink-0 shadow-xs cursor-pointer"
          >
            <span>Chat</span>
            <ArrowRight className="w-3.5 h-3.5 text-stone-700" />
          </button>
        </div>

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
