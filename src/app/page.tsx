'use client';

import React, { useState, useRef } from 'react';
import AppHeader from '@/components/header/AppHeader';
import HeroBanner from '@/components/home/HeroBanner';
import SearchSection from '@/components/home/SearchSection';
import OccasionSelector from '@/components/home/OccasionSelector';
import ServiceCategoryGrid from '@/components/home/ServiceCategoryGrid';
import HowItWorksSection from '@/components/home/HowItWorksSection';
import NagpurNeighborhoods from '@/components/home/NagpurNeighborhoods';
import TrustGuarantees from '@/components/home/TrustGuarantees';
import CategoryDetailModal from '@/components/home/CategoryDetailModal';
import BottomNav from '@/components/navigation/BottomNav';
import { ServiceCategory } from '@/lib/types/service';
import { Sparkles, Heart, ShieldCheck, MapPin } from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';

export default function HomePage() {
  const { location } = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [selectedOccasion, setSelectedOccasion] = useState<string | null>(null);

  const categoriesRef = useRef<HTMLDivElement>(null);

  const handleScrollToCategories = () => {
    if (categoriesRef.current) {
      categoriesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      {/* 1. Sticky Header with prominent Location selector */}
      <AppHeader />

      {/* Main Content Stream */}
      <main className="flex-1 pb-16">
        {/* 2. Hero Section */}
        <HeroBanner />

        {/* 3. Search Bar with Live Suggestions & Quick Pills */}
        <SearchSection
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          selectedOccasion={selectedOccasion}
          onSelectOccasion={(id) => setSelectedOccasion(id)}
        />

        {/* 4. Plan by Occasion Category Selector */}
        <OccasionSelector
          selectedOccasion={selectedOccasion}
          onSelectOccasion={(id) => setSelectedOccasion(id)}
        />

        {/* 5. Service Category Visual Grid (13 Core Marketplace Services) */}
        <div ref={categoriesRef}>
          <ServiceCategoryGrid
            onSelectCategory={(cat) => setSelectedCategory(cat)}
            selectedOccasion={selectedOccasion}
          />
        </div>

        {/* 6. How It Works (Clean 4-Step Process) */}
        <HowItWorksSection />

        {/* 7. Nagpur Neighborhoods Coverage Grid */}
        <NagpurNeighborhoods />

        {/* 8. Trust Guarantees */}
        <TrustGuarantees />
      </main>

      {/* Category Detail Modal (Service Details & Locality Inquiry, No Fake Listings) */}
      <CategoryDetailModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />

      {/* Mobile-First Bottom Navigation Bar */}
      <BottomNav onScrollToCategories={handleScrollToCategories} />

      {/* Clean Premium Footer */}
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

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-stone-400">
            <span>Verified Vendors</span>
            <span>Zero Travel Surcharge</span>
            <span>Safety Compliant</span>
            <span>Nagpur Central Hub</span>
          </div>

          <p className="text-xs text-stone-500 text-center sm:text-right">
            © {new Date().getFullYear()} InstaDeq Technologies. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
