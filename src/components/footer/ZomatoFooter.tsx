'use client';

import React from 'react';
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
              ABOUT INSTADEQ
            </h4>
            <ul className="space-y-2 text-[#696969]">
              <li><a href="#" className="hover:text-[#1C1C1C]">Who We Are</a></li>
              <li><a href="#" className="hover:text-[#1C1C1C]">Quality Standards</a></li>
              <li><a href="#" className="hover:text-[#1C1C1C]">Nagpur Network</a></li>
              <li><a href="#" className="hover:text-[#1C1C1C]">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-[#1C1C1C] mb-3 text-[11px]">
              5 CORE SERVICES
            </h4>
            <ul className="space-y-2 text-[#696969]">
              <li><a href="#our-services-section" className="hover:text-[#1C1C1C]">Decoration (Balloons & Floral)</a></li>
              <li><a href="#our-services-section" className="hover:text-[#1C1C1C]">Tents (German Hangars)</a></li>
              <li><a href="#our-services-section" className="hover:text-[#1C1C1C]">Catering & Live Chaat</a></li>
              <li><a href="#our-services-section" className="hover:text-[#1C1C1C]">DJ & JBL Line Arrays</a></li>
              <li><a href="#our-services-section" className="hover:text-[#1C1C1C]">Photography & 4K Cinema</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-[#1C1C1C] mb-3 text-[11px]">
              FOR VENDORS
            </h4>
            <ul className="space-y-2 text-[#696969]">
              <li><a href="#" className="hover:text-[#1C1C1C]">Partner With Us</a></li>
              <li><a href="#" className="hover:text-[#1C1C1C]">Vendor Guidelines</a></li>
              <li><a href="#" className="hover:text-[#1C1C1C]">Verification Desk</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-wider text-[#1C1C1C] mb-3 text-[11px]">
              LEARN MORE
            </h4>
            <ul className="space-y-2 text-[#696969]">
              <li><a href="#" className="hover:text-[#1C1C1C]">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#1C1C1C]">Security & Safety</a></li>
              <li><a href="#" className="hover:text-[#1C1C1C]">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#1C1C1C]">Cancellation Policy</a></li>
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
