'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Compass,
  Calendar,
  ArrowRight,
  Star,
  Heart,
  Flower2,
  Utensils,
  Camera,
  Speaker,
  Tent,
  MapPin,
  MoreHorizontal,
} from 'lucide-react';
import WireframeHeader from '@/components/header/WireframeHeader';
import BottomNav from '@/components/navigation/BottomNav';
import { Vendor } from '@/lib/data/marketplaceData';

const EVENT_TILES = [
  {
    id: 'wedding',
    label: 'Wedding',
    href: '/organise?occasion=Wedding',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'birthday',
    label: 'Birthday',
    href: '/organise?occasion=Birthday+Party',
    image:
      'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'corporate',
    label: 'Corporate',
    href: '/organise?occasion=Corporate+Event',
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'social',
    label: 'Social',
    href: '/organise?occasion=House+Party',
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'festival',
    label: 'Festival',
    href: '/organise?occasion=Pooja+at+Home',
    image:
      'https://images.unsplash.com/photo-1574265932292-3d3d43b3c893?auto=format&fit=crop&w=500&q=80',
  },
];

const SERVICE_TILES = [
  { id: 'decor', label: 'Decor &\nSetups', icon: Flower2, href: '/discover?category=decor' },
  { id: 'cater', label: 'Catering', icon: Utensils, href: '/discover?category=cater' },
  { id: 'photo', label: 'Photography', icon: Camera, href: '/discover?category=photo' },
  { id: 'dj', label: 'DJ &\nSound', icon: Speaker, href: '/discover?category=dj' },
  { id: 'tents', label: 'Tents &\nInfrastructure', icon: Tent, href: '/discover?category=tents' },
  { id: 'venues', label: 'Venues', icon: MapPin, href: '/discover?category=venues' },
];

export default function HomePage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('instadeq_saved_merchants');
      if (stored) setSavedIds(JSON.parse(stored));
    } catch {}

    let active = true;
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (active && data.success && Array.isArray(data.vendors) && data.vendors.length > 0) {
          setVendors(data.vendors);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('instadeq_saved_merchants', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return (
    <div
      className="min-h-screen flex flex-col bg-[#090205] text-white pb-24 sm:pb-12"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 90% 40% at 50% 0%, rgba(190, 12, 85, 0.22), transparent 65%)',
      }}
    >
      <WireframeHeader />

      <main className="flex-1 max-w-2xl sm:max-w-4xl mx-auto w-full px-4 sm:px-6 pt-4 pb-8 space-y-6">
        {/* 1. HERO 2-COLUMN ACTION CARDS: DISCOVER & ORGANISE */}
        <section className="grid grid-cols-2 gap-3 sm:gap-4">
          {/* Left Card: Discover */}
          <Link
            href="/discover"
            className="relative overflow-hidden rounded-3xl p-4 sm:p-5 border border-[#6E173D]/80 bg-gradient-to-br from-[#520828] via-[#260615] to-[#12030A] flex flex-col justify-between min-h-[168px] sm:min-h-[188px] group hover:border-[#EE136B]/70 transition-all shadow-lg"
          >
            {/* Subtle Flowing Wave SVG */}
            <svg
              className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
              viewBox="0 0 200 200"
              preserveAspectRatio="none"
            >
              <path
                d="M-20,120 C40,70 110,160 220,90 L220,200 L-20,200 Z"
                fill="url(#discWave)"
              />
              <defs>
                <linearGradient id="discWave" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#EE136B" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#12030A" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            <div className="relative z-10 w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
              <Compass className="w-5 h-5 text-white" />
            </div>

            <div className="relative z-10 mt-4">
              <h2 className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                Discover
              </h2>
              <div className="flex items-end justify-between gap-2 mt-1">
                <p className="text-[11px] sm:text-xs text-white/75 leading-snug">
                  Explore vendors, services &amp; packages
                </p>
                <span className="w-8 h-8 rounded-xl bg-[#EE136B] group-hover:bg-[#FF2A7D] text-white flex items-center justify-center flex-shrink-0 transition-transform group-hover:translate-x-0.5 shadow-md">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>

          {/* Right Card: Organise */}
          <Link
            href="/organise"
            className="relative overflow-hidden rounded-3xl p-4 sm:p-5 border border-[#FF5C9D]/40 bg-gradient-to-br from-[#F31670] via-[#D80A5C] to-[#98053F] flex flex-col justify-between min-h-[168px] sm:min-h-[188px] group hover:brightness-110 transition-all shadow-lg shadow-[#EE136B]/20"
          >
            {/* Subtle Flowing Wave SVG */}
            <svg
              className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
              viewBox="0 0 200 200"
              preserveAspectRatio="none"
            >
              <path
                d="M-20,60 C60,120 130,30 220,110 L220,200 L-20,200 Z"
                fill="#FFFFFF"
                fillOpacity="0.18"
              />
            </svg>

            <div className="relative z-10 w-10 h-10 rounded-full bg-white/20 border border-white/25 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-white" />
            </div>

            <div className="relative z-10 mt-4">
              <h2 className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                Organise
              </h2>
              <div className="flex items-end justify-between gap-2 mt-1">
                <p className="text-[11px] sm:text-xs text-white/90 leading-snug">
                  Plan your event with personalised support
                </p>
                <span className="w-8 h-8 rounded-xl bg-white/25 group-hover:bg-white/35 text-white flex items-center justify-center flex-shrink-0 transition-transform group-hover:translate-x-0.5 backdrop-blur-xs">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </section>

        {/* 2. EXPLORE BY EVENT */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Explore by Event
            </h3>
            <Link
              href="/organise"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#EE136B] hover:text-[#FF3D8B] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-6 gap-2 sm:gap-3">
            {EVENT_TILES.map((ev) => (
              <Link
                key={ev.id}
                href={ev.href}
                className="group relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-[#170911]"
              >
                <img
                  src={ev.image}
                  alt={ev.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <span className="absolute bottom-1.5 inset-x-1 text-center text-[10px] sm:text-xs font-semibold text-white truncate">
                  {ev.label}
                </span>
              </Link>
            ))}

            <Link
              href="/organise"
              className="group relative aspect-square rounded-2xl overflow-hidden border border-white/10 bg-[#1A0B13] hover:border-[#EE136B]/50 flex flex-col items-center justify-center transition-colors"
            >
              <MoreHorizontal className="w-5 h-5 sm:w-6 sm:h-6 text-white/80 group-hover:text-white" />
              <span className="text-[10px] sm:text-xs font-semibold text-white/80 mt-1">
                Other
              </span>
            </Link>
          </div>
        </section>

        {/* 3. EXPLORE BY SERVICE */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Explore by Service
            </h3>
            <Link
              href="/discover"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#EE136B] hover:text-[#FF3D8B] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-6 gap-2 sm:gap-3">
            {SERVICE_TILES.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.id}
                  href={svc.href}
                  className="group aspect-square rounded-2xl bg-[#1A0912] hover:bg-[#270D1B] border border-[#4D1833] hover:border-[#EE136B] p-1.5 sm:p-2.5 flex flex-col items-center justify-center text-center transition-all"
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#EE136B] group-hover:scale-110 transition-transform stroke-[1.75]" />
                  <span className="text-[9px] sm:text-[11px] font-medium text-white/90 mt-1.5 leading-tight whitespace-pre-line">
                    {svc.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 4. CURATED PACKAGES BANNER */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#C80D58] via-[#A90848] to-[#740430] border border-[#FF4F93]/30 p-5 sm:p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="space-y-2.5 text-left max-w-sm relative z-10">
              <h3 className="text-lg sm:text-2xl font-bold text-white leading-tight">
                Curated Packages
                <br />
                for Every Celebration
              </h3>
              <p className="text-[11px] sm:text-xs text-white/85 leading-relaxed">
                All-in-one event packages for weddings, birthdays, corporate events and more.
              </p>
              <Link
                href="/packages"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-stone-100 text-[#98053F] text-xs font-bold shadow-md transition-all"
              >
                <span>Explore Packages</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* 3 Fanned Photo Cards */}
            <div className="flex items-center justify-center -space-x-4 sm:-space-x-3 pt-2 sm:pt-0 pr-2 flex-shrink-0">
              <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-white/80 shadow-lg -rotate-12 bg-stone-900">
                <img
                  src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=400&q=80"
                  alt="Floral Wedding Setup"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-white/90 shadow-xl z-10 -translate-y-1.5 bg-stone-900">
                <img
                  src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=400&q=80"
                  alt="Stage & Lighting"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-2xl overflow-hidden border-2 border-white/80 shadow-lg rotate-12 bg-stone-900">
                <img
                  src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=400&q=80"
                  alt="Birthday Decor"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. TOP RATED MERCHANTS */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-1.5">
              <Star className="w-4 h-4 text-[#EE136B]" />
              <span>Top Rated Merchants</span>
            </h3>
            <Link
              href="/discover"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#EE136B] hover:text-[#FF3D8B] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {vendors.length === 0 ? (
            <div className="p-6 rounded-2xl bg-[#160810] border border-white/10 text-center space-y-1.5">
              <p className="text-xs font-semibold text-white/80">
                No partners onboarded yet
              </p>
              <p className="text-[11px] text-white/50">
                Verified partners onboarded in the Admin Portal will appear here live.
              </p>
            </div>
          ) : (
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              {vendors.slice(0, 8).map((vendor) => {
              const isSaved = savedIds.includes(vendor.id);
              const thumb =
                vendor.portfolioImages?.[0] ||
                'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80';
              return (
                <Link
                  key={vendor.id}
                  href={`/discover?search=${encodeURIComponent(vendor.businessName)}`}
                  className="w-[172px] sm:w-[210px] flex-shrink-0 rounded-2xl bg-[#160810] border border-white/10 hover:border-[#EE136B]/50 overflow-hidden group transition-all"
                >
                  <div className="relative h-28 sm:h-32 bg-stone-900 overflow-hidden">
                    <img
                      src={thumb}
                      alt={vendor.businessName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-xs text-[10px] font-bold text-white border border-white/10">
                      <Star className="w-2.5 h-2.5 text-[#EE136B] fill-[#EE136B]" />
                      <span>{vendor.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <div className="p-2.5 sm:p-3 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                        {vendor.businessName}
                      </h4>
                      <p className="text-[10px] sm:text-[11px] text-white/55 truncate mt-0.5">
                        {vendor.categoryTitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => toggleSave(e, vendor.id)}
                      className="p-1 text-white/60 hover:text-[#EE136B] transition-colors cursor-pointer flex-shrink-0"
                      aria-label="Save merchant"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isSaved ? 'fill-[#EE136B] text-[#EE136B]' : ''
                        }`}
                      />
                    </button>
                  </div>
                </Link>
              );
            })}
            </div>
          )}
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
