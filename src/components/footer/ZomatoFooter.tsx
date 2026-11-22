'use client';

import React from 'react';
import Link from 'next/link';
import { Sparkles, MapPin, Shield } from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';

export default function ZomatoFooter() {
  const { location } = useLocation();

  return (
    <footer className="bg-[#F8F8F8] border-t border-[#E8E8E8] text-[#1C1C1C] py-12 px-4 sm:px-6">
      <div className="max-w-2xl sm:max-w-4xl mx-auto">
        {/* Top Row: Brand & Country/City Pill */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-[#E8E8E8] gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight text-[#1C1C1C]">
              Insta<span className="text-[#E23744]">Deq</span>
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#FCE8E9] text-[#E23744]">
              Nagpur
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E8E8] bg-white text-[#1C1C1C] shadow-2xs">
              <span>🇮🇳</span>
              <span>India</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E8E8E8] bg-white text-[#1C1C1C] shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-[#E23744]" />
              <span>{location?.locality || 'Sadar'}, Nagpur</span>
            </div>
          </div>
        </div>

        {/* 4 Clean Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-b border-[#E8E8E8] text-xs">
          <div>
            <h4 className="font-bold uppercase tracking-wider text-[#1C1C1C] mb-3 text-[11px]">
              CUSTOMER APP
            </h4>
            <ul className="space-y-2 text-[#696969]">
              <li><Link href="/" className="hover:text-[#1C1C1C]">Home</Link></li>
              <li><Link href="/discover" className="hover:text-[#1C1C1C]">Discover Marketplace</Link></li>
              <li><Link href="/packages" className="hover:text-[#1C1C1C]">Curated Packages</Link></li>
              <li><Link href="/organise" className="hover:text-[#1C1C1C]">Organise Event</Link></li>
              <li><Link href="/account" className="hover:text-[#1C1C1C]">My Account &amp; Bookings</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-[#1C1C1C] mb-3 text-[11px]">
              POPULAR CATEGORIES
            </h4>
            <ul className="space-y-2 text-[#696969]">
              <li><Link href="/discover" className="hover:text-[#1C1C1C]">Wedding Mandap Decor</Link></li>
              <li><Link href="/discover" className="hover:text-[#1C1C1C]">German Hangar Tents</Link></li>
              <li><Link href="/discover" className="hover:text-[#1C1C1C]">Royal Feast Catering</Link></li>
              <li><Link href="/discover" className="hover:text-[#1C1C1C]">Concert Sangeet DJ</Link></li>
              <li><Link href="/discover" className="hover:text-[#1C1C1C]">Candid 4K Photography</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-[#1C1C1C] mb-3 text-[11px]">
              NAGPUR COVERAGE
            </h4>
            <ul className="space-y-2 text-[#696969]">
              <li><span className="text-stone-500">Sadar &amp; Civil Lines</span></li>
              <li><span className="text-stone-500">Dharampeth &amp; Ramdaspeth</span></li>
              <li><span className="text-stone-500">Wardha Road Corridor</span></li>
              <li><span className="text-stone-500">Manish Nagar &amp; Besa</span></li>
              <li><span className="text-stone-500">All 28+ Localities</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-[#1C1C1C] mb-3 text-[11px]">
              SAFETY &amp; GUARANTEE
            </h4>
            <ul className="space-y-2 text-[#696969]">
              <li><span className="text-stone-500">100% Verified Partners</span></li>
              <li><span className="text-stone-500">Transparent Pricing</span></li>
              <li><span className="text-stone-500">Real Status Tracking</span></li>
              <li><span className="text-stone-500">Secure Database Records</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Disclaimer */}
        <div className="pt-6 text-[11px] text-[#828282] leading-relaxed">
          <p>
            By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy, and Content Policies. All trademarks are properties of their respective owners. {new Date().getFullYear()} © InstaDeq Technologies Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
