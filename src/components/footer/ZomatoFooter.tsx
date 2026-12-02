'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';

export default function ZomatoFooter() {
  const { location } = useLocation();

  return (
    <footer className="bg-[#090205] border-t border-white/10 text-white py-10 px-4 sm:px-6 pb-24 sm:pb-12">
      <div className="max-w-2xl sm:max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight text-white">
              InstaDeq<span className="text-[#EE136B]">.</span>
            </span>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#EE136B]/15 text-[#FF4F93] border border-[#EE136B]/30">
              Nagpur
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-[#160810] text-white/90">
              <span>🇮🇳</span>
              <span>India</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-[#160810] text-white/90">
              <MapPin className="w-3.5 h-3.5 text-[#EE136B]" />
              <span>{location?.locality || 'Jaripatka'}, Nagpur</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-7 border-b border-white/10 text-xs">
          <div>
            <h4 className="font-bold uppercase tracking-wider text-white/90 mb-3 text-[11px]">
              CUSTOMER APP
            </h4>
            <ul className="space-y-2 text-white/55">
              <li><Link href="/" className="hover:text-[#FF4F93] transition-colors">Home</Link></li>
              <li><Link href="/discover" className="hover:text-[#FF4F93] transition-colors">Discover Marketplace</Link></li>
              <li><Link href="/packages" className="hover:text-[#FF4F93] transition-colors">Curated Packages</Link></li>
              <li><Link href="/organise" className="hover:text-[#FF4F93] transition-colors">Organise Event</Link></li>
              <li><Link href="/account" className="hover:text-[#FF4F93] transition-colors">My Account &amp; Saved</Link></li>
              <li><Link href="/vendor" className="hover:text-[#FF4F93] transition-colors font-semibold text-[#FF4F93]">Vendor Partner Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-white/90 mb-3 text-[11px]">
              POPULAR CATEGORIES
            </h4>
            <ul className="space-y-2 text-white/55">
              <li><Link href="/discover?category=decor" className="hover:text-[#FF4F93] transition-colors">Wedding Mandap Decor</Link></li>
              <li><Link href="/discover?category=tents" className="hover:text-[#FF4F93] transition-colors">German Hangar Tents</Link></li>
              <li><Link href="/discover?category=cater" className="hover:text-[#FF4F93] transition-colors">Royal Feast Catering</Link></li>
              <li><Link href="/discover?category=dj" className="hover:text-[#FF4F93] transition-colors">Concert Sangeet DJ</Link></li>
              <li><Link href="/discover?category=photo" className="hover:text-[#FF4F93] transition-colors">Candid 4K Photography</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-white/90 mb-3 text-[11px]">
              NAGPUR COVERAGE
            </h4>
            <ul className="space-y-2 text-white/55">
              <li>Sadar &amp; Civil Lines</li>
              <li>Dharampeth &amp; Ramdaspeth</li>
              <li>Wardha Road Corridor</li>
              <li>Manish Nagar &amp; Besa</li>
              <li>All 28+ Localities</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-white/90 mb-3 text-[11px]">
              SAFETY &amp; GUARANTEE
            </h4>
            <ul className="space-y-2 text-white/55">
              <li>100% Verified Partners</li>
              <li>Transparent Pricing</li>
              <li>Real Status Tracking</li>
              <li>FSSAI &amp; Licence Checked</li>
            </ul>
          </div>
        </div>

        <div className="pt-5 text-[11px] text-white/40 leading-relaxed">
          <p>
            By continuing past this page, you agree to our Terms of Service, Cookie Policy, Privacy Policy, and Content Policies. {new Date().getFullYear()} © InstaDeq Technologies Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
