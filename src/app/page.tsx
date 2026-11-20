'use client';

import React, { useState, useRef } from 'react';
import AppHeader from '@/components/header/AppHeader';
import HeroBanner from '@/components/home/HeroBanner';
import SearchSection from '@/components/home/SearchSection';
import ServiceCategoryGrid from '@/components/home/ServiceCategoryGrid';
import HowItWorksSection from '@/components/home/HowItWorksSection';
import NagpurNeighborhoods from '@/components/home/NagpurNeighborhoods';
import TrustGuarantees from '@/components/home/TrustGuarantees';
import CategoryDetailModal from '@/components/home/CategoryDetailModal';
import BottomNav from '@/components/navigation/BottomNav';
import { CoreServiceOption } from '@/lib/data/servicesData';
import { Sparkles } from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';

export default function HomePage() {
  const { location } = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<CoreServiceOption | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  const categoriesRef = useRef<HTMLDivElement>(null);

  const handleScrollToCategories = () => {
    if (categoriesRef.current) {
      categoriesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5]">
      {/* 1. Sticky Header with Prominent Location Selector */}
      <AppHeader />

      {/* Main Content */}
      <main className="flex-1 pb-16">
        {/* 2. Hero Section with 5 Quick Pillars */}
        <HeroBanner onSelectCategory={(cat) => setSelectedCategory(cat)} />

        {/* 3. Search Bar with Live Suggestions & 5 Quick Filter Chips */}
        <SearchSection
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          selectedFilter={selectedFilter}
          onSelectFilter={(id) => setSelectedFilter(id)}
        />

        {/* 4. Flagship 5-Option Service Grid: Decoration, Tents, Catering, DJ, Photography */}
        <div ref={categoriesRef}>
          <ServiceCategoryGrid
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            selectedFilter={selectedFilter}
          />
        </div>

        {/* 5. How It Works (4-Step Process) */}
        <HowItWorksSection />

        {/* 6. Nagpur Neighborhoods Local Coverage */}
        <NagpurNeighborhoods />

        {/* 7. The InstaDeq Promise & Guarantees */}
        <TrustGuarantees />
      </main>

      {/* Category Detail Modal (Sub-styles & Real Quote Inquiry) */}
      <CategoryDetailModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />

      {/* Mobile-First Bottom Navigation Bar */}
      <BottomNav onScrollToCategories={handleScrollToCategories} />

      {/* Premium Minimal Footer */}
      <footer className="bg-stone-900 text-stone-400 py-10 px-4 sm:px-6 border-t border-stone-800">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              Insta<span className="text-brand-500">Deq</span>
            </span>
            <span className="text-xs text-stone-500 ml-2">
              Serving {location?.city || 'Nagpur'}, Maharashtra
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-stone-400">
            <span>5 Core Event Pillars</span>
            <span>Verified Vendors</span>
            <span>100% On-Time Setup</span>
            <span>Zero Travel Surcharge</span>
          </div>

          <p className="text-xs text-stone-500 text-center sm:text-right">
            © {new Date().getFullYear()} InstaDeq Technologies. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
