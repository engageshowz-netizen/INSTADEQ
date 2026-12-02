'use client';

import React, { useState, useEffect } from 'react';
import { Search, X, MapPin, ChevronDown, Star, ShieldCheck, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';
import {
  MARKETPLACE_CATEGORIES,
  MarketplaceCategory,
  ServiceListing,
  Vendor,
  INITIAL_SERVICES,
  INITIAL_VENDORS
} from '@/lib/data/marketplaceData';
import ServiceDetailModal from './ServiceDetailModal';
import Link from 'next/link';

interface DiscoverMarketplaceViewProps {
  onBackToHome?: () => void;
}

export default function DiscoverMarketplaceView({ onBackToHome }: DiscoverMarketplaceViewProps) {
  const { location, openSelector, isLocating } = useLocation();

  const [selectedCategory, setSelectedCategory] = useState<MarketplaceCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [allServices, setAllServices] = useState<ServiceListing[]>(INITIAL_SERVICES);
  const [allVendors, setAllVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [services, setServices] = useState<ServiceListing[]>(INITIAL_SERVICES);
  const [isLoading, setIsLoading] = useState(false);
  const [activeServiceModal, setActiveServiceModal] = useState<ServiceListing | null>(null);

  // Fetch live services & vendors (including newly onboarded admin listings) + URL filters
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get('category') as MarketplaceCategory | null;
      const searchParam = params.get('search');
      if (catParam) setSelectedCategory(catParam);
      if (searchParam) setSearchQuery(searchParam);
    } catch {}

    let active = true;
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (active && data.success) {
          if (Array.isArray(data.services)) setAllServices(data.services);
          if (Array.isArray(data.vendors)) setAllVendors(data.vendors);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Raw Locality computation
  const rawLocality = location?.locality || '';
  const isGeneric =
    !rawLocality ||
    rawLocality.toLowerCase().trim() === 'nagpur' ||
    rawLocality.toLowerCase().trim() === 'nagpur city' ||
    rawLocality.toLowerCase().trim() === 'current location';

  const areaName = isLocating
    ? 'DETECTING...'
    : (isGeneric ? 'SADAR' : rawLocality).toUpperCase();

  // Fetch or filter services based on selected category, locality, and search query
  useEffect(() => {
    let filtered = allServices;

    if (selectedCategory) {
      filtered = filtered.filter((s) => s.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.tagline.toLowerCase().includes(q) ||
          s.vendorName.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.categoryTitle.toLowerCase().includes(q) ||
          (s.subCategory && s.subCategory.toLowerCase().includes(q))
      );
    }

    setServices(filtered);
  }, [selectedCategory, searchQuery, allServices]);

  const handleCategoryClick = (catId: MarketplaceCategory) => {
    if (selectedCategory === catId) {
      setSelectedCategory(null); // Toggle off -> show all
    } else {
      setSelectedCategory(catId);
    }
  };

  const activeVendor = activeServiceModal
    ? allVendors.find((v) => v.id === activeServiceModal.vendorId)
    : undefined;

  return (
    <div className="w-full min-h-screen pb-10">
      <div className="max-w-md sm:max-w-xl md:max-w-3xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        
        {/* Navigation Bar / Back button */}
        <div className="flex items-center justify-between mb-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <span className="text-[11px] font-bold tracking-wider text-[#FF4F93] uppercase">
            Discover Marketplace
          </span>
        </div>

        {/* 1. Oval Pill-Shaped Search Bar */}
        <div className="relative w-full mb-5">
          <div className="flex items-center gap-3 w-full rounded-full px-5 py-3 border border-white/15 focus-within:border-[#EE136B] bg-[#160810] shadow-sm transition-colors">
            <Search className="w-5 h-5 text-[#EE136B] flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search decor, tents, cater, dj, photo, venues..."
              className="w-full bg-transparent text-sm text-white placeholder-white/40 focus:outline-none font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-1 rounded-full text-white/50 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 3. 3x3 Grid of 9 Category Buttons */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 mb-7">
          {MARKETPLACE_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`h-24 sm:h-28 rounded-2xl sm:rounded-3xl p-2 flex flex-col items-center justify-center text-center transition-all duration-200 cursor-pointer active:scale-[0.98] ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#F31670] to-[#9E0542] text-white border border-[#FF5C9D]/50 shadow-lg shadow-[#EE136B]/25'
                    : 'bg-[#1A0912] hover:bg-[#260D1B] border border-[#4D1833] text-white/90'
                }`}
              >
                <span
                  className={`text-[11px] sm:text-[13px] font-bold uppercase tracking-tight leading-tight px-1 ${
                    isSelected ? 'text-white' : 'text-white/90'
                  }`}
                >
                  {cat.label}
                </span>
                {isSelected && (
                  <span className="text-[9px] text-white/85 font-semibold mt-1">
                    ✓ Filtered
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 4. Section Title */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight uppercase">
              Popular Listings
            </h2>
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-[11px] font-bold text-[#EE136B] hover:underline cursor-pointer"
              >
                Show All
              </button>
            )}
          </div>
          <span className="text-xs font-semibold text-white/50">
            {services.length} Listings
          </span>
        </div>

        {/* 5. Popular Marketplace Listing Cards */}
        {services.length === 0 ? (
          <div className="text-center py-12 p-6 rounded-3xl bg-[#160810] border border-white/10">
            <p className="text-sm font-bold text-white">No listings found</p>
            <p className="text-xs text-white/55 mt-1">
              Try searching with another keyword or select another category.
            </p>
            <button
              onClick={() => {
                setSelectedCategory(null);
                setSearchQuery('');
              }}
              className="mt-3 text-xs font-bold px-4 py-2 bg-[#EE136B] hover:bg-[#FF2A7D] text-white rounded-full cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {services.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveServiceModal(item)}
                className="w-full bg-[#160810] rounded-3xl overflow-hidden border border-white/10 hover:border-[#EE136B]/50 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col sm:flex-row"
              >
                {/* 4K Image Area */}
                <div className="relative w-full sm:w-56 h-48 sm:h-auto bg-stone-900 flex-shrink-0 overflow-hidden">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-xs text-white border border-white/15">
                      {item.categoryTitle}
                    </span>
                  </div>
                </div>

                {/* Listing Details */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-semibold text-white/60 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#EE136B]" />
                        <span>{item.locality}, Nagpur</span>
                      </p>
                      <div className="flex items-center gap-1 text-[11px] font-bold text-white bg-black/60 border border-white/10 px-2 py-0.5 rounded-full">
                        <Star className="w-3 h-3 text-[#EE136B] fill-[#EE136B]" />
                        <span>{item.rating}</span>
                        <span className="text-white/50">({item.reviewsCount})</span>
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#FF4F93] transition-colors mt-1.5 line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/60 font-medium line-clamp-2 mt-1">
                      {item.tagline}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-white/45 block -mb-0.5">Starting from</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-black text-white">
                          ₹{item.price.toLocaleString('en-IN')}
                        </span>
                        {item.mrp && item.mrp > item.price && (
                          <span className="text-xs text-white/40 line-through font-medium">
                            ₹{item.mrp.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1 text-xs font-bold px-4 py-2 rounded-xl bg-[#EE136B] group-hover:bg-[#FF2A7D] text-white transition-colors">
                      <span>Book / Enquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Service Detail & Booking Modal */}
      <ServiceDetailModal
        service={activeServiceModal}
        vendor={activeVendor}
        onClose={() => setActiveServiceModal(null)}
      />
    </div>
  );
}
