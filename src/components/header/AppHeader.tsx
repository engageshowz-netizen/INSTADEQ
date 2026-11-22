'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  MapPin,
  ChevronDown,
  Search,
  User,
  Sparkles,
  LogOut,
  ShieldCheck,
  Navigation,
  X,
  ArrowUpRight,
  Bot,
} from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';
import { useAuth } from '@/lib/auth/authContext';
import { FIVE_CORE_SERVICES, CoreServiceOption } from '@/lib/data/servicesData';

interface AppHeaderProps {
  onSelectCategory?: (category: CoreServiceOption) => void;
}

const PLACEHOLDER_QUERIES = [
  'Search for decoration, balloons, mandap...',
  'Search for tents, German hangars, canopies...',
  'Search for catering, live chaat, thali...',
  'Search for DJ, JBL sound arrays, party lights...',
  'Search for photography, candid shots, 4K drones...',
];

export default function AppHeader({ onSelectCategory }: AppHeaderProps) {
  const { location, openSelector, isLocating } = useLocation();
  const { user, openAuthModal, signOut } = useAuth();

  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    if (isSearchFocused) return;
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % PLACEHOLDER_QUERIES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isSearchFocused]);

  const filteredServices = searchQuery.trim()
    ? FIVE_CORE_SERVICES.filter(
        (s) =>
          s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.subOptions.some((sub) =>
            sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            sub.description.toLowerCase().includes(searchQuery.toLowerCase())
          )
      )
    : [];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E8E8E8] shadow-xs transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-3 sm:gap-6">
        {/* Left: Brand Logo (Zomato-style bold typography) */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <a href="/" className="flex items-center gap-1.5 group">
            <span className="text-2xl sm:text-3xl font-black tracking-tight text-[#1C1C1C]">
              Insta<span className="text-[#E23744]">Deq</span>
            </span>
          </a>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-[#FCE8E9] text-[#E23744] rounded-full hidden sm:inline-block">
            Nagpur
          </span>
        </div>

        {/* Center: The Iconic Zomato Unified Location + Search Bar (Desktop) */}
        <div className="hidden md:flex flex-1 max-w-2xl relative">
          <div
            className={`flex items-center w-full bg-white border rounded-xl px-3 py-2 transition-all shadow-xs ${
              isSearchFocused
                ? 'border-[#E23744] ring-2 ring-[#E23744]/15 shadow-sm'
                : 'border-[#E8E8E8] hover:border-[#D0D0D0]'
            }`}
          >
            {/* 1. Location Pill Selector */}
            <button
              onClick={openSelector}
              type="button"
              className="flex items-center gap-2 text-left group pr-3 flex-shrink-0 max-w-[210px] focus:outline-none"
              title="Change event setup locality"
            >
              <div className="text-[#E23744] flex-shrink-0">
                {isLocating ? (
                  <Navigation className="w-4 h-4 animate-spin text-[#E23744]" />
                ) : (
                  <MapPin className="w-4 h-4 fill-current/20" />
                )}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-[#1C1C1C] truncate leading-tight">
                {location?.locality ? `${location.locality}, ${location.city || 'Nagpur'}` : 'Nagpur, MH'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#828282] group-hover:text-[#E23744] transition-colors flex-shrink-0" />
            </button>

            {/* Vertical Divider */}
            <div className="h-5 w-px bg-[#E8E8E8] mx-1 flex-shrink-0" />

            {/* 2. Unified Search Input */}
            <div className="flex items-center gap-2 flex-1 pl-2">
              <Search className="w-4 h-4 text-[#828282] flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 250)}
                placeholder={PLACEHOLDER_QUERIES[placeholderIndex]}
                className="w-full bg-transparent text-xs sm:text-sm text-[#1C1C1C] placeholder-[#828282] focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1 rounded-full text-[#828282] hover:text-[#1C1C1C]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Desktop Search Dropdown */}
          {isSearchFocused && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-[#E8E8E8] p-2 z-50 animate-fade-in max-h-80 overflow-y-auto">
              {filteredServices.length === 0 ? (
                <div className="p-4 text-center">
                  <p className="text-xs font-semibold text-[#1C1C1C]">
                    No exact match for &quot;{searchQuery}&quot;
                  </p>
                  <p className="text-[11px] text-[#828282] mt-0.5">
                    Browse the 5 core options: Decoration, Tents, Catering, DJ, Photography
                  </p>
                </div>
              ) : (
                <div>
                  <p className="px-3 py-1.5 text-[10px] font-bold text-[#828282] uppercase tracking-wider">
                    5 Event Essentials ({filteredServices.length})
                  </p>
                  {filteredServices.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => {
                        if (onSelectCategory) onSelectCategory(service);
                        setSearchQuery('');
                      }}
                      className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[#F8F8F8] text-left transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-9 h-9 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#1C1C1C] group-hover:text-[#E23744] transition-colors truncate">
                            {service.title}
                          </p>
                          <p className="text-[11px] text-[#828282] truncate">{service.tagline}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#828282] group-hover:text-[#E23744] flex-shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: AI Chat + Auth Profile / Sign In (Zomato Style) */}
        <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
          <Link
            href="/chat"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-900 text-white hover:bg-black text-xs font-semibold transition-all shadow-xs"
          >
            <Bot className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">AI Planner</span>
            <span className="sm:hidden">Chat</span>
          </Link>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1 pl-2 sm:pr-3 rounded-full border border-[#E8E8E8] hover:border-[#D0D0D0] bg-white transition-all shadow-xs"
              >
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.fullName || 'User'}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-1 ring-[#E8E8E8]"
                  />
                ) : (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FCE8E9] text-[#E23744] font-bold flex items-center justify-center text-xs">
                    {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
                  </div>
                )}
                <span className="text-xs sm:text-sm font-semibold text-[#1C1C1C] hidden sm:inline max-w-[120px] truncate">
                  {user.fullName?.split(' ')[0] || 'My Account'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#828282] hidden sm:inline" />
              </button>

              {/* User Dropdown */}
              {showUserMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowUserMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-[#E8E8E8] p-2 z-50 animate-fade-in">
                    <div className="px-3 py-2.5 border-b border-[#E8E8E8]">
                      <p className="text-[11px] text-[#828282]">Signed in with Google</p>
                      <p className="text-sm font-bold text-[#1C1C1C] truncate mt-0.5">{user.fullName}</p>
                      <p className="text-xs text-[#828282] truncate">{user.email}</p>
                    </div>

                    <div className="py-1">
                      <div className="flex items-center gap-2 px-3 py-2 text-xs text-[#363636] bg-[#F8F8F8] rounded-lg my-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span className="font-medium">Verified Nagpur Account</span>
                      </div>
                    </div>

                    <div className="pt-1 border-t border-[#E8E8E8]">
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          signOut();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#E23744] hover:bg-[#FCE8E9] rounded-lg transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={openAuthModal}
                className="text-xs sm:text-sm font-medium text-[#696969] hover:text-[#1C1C1C] px-2 py-1.5 transition-colors cursor-pointer"
              >
                Log in
              </button>
              <button
                onClick={openAuthModal}
                className="text-xs sm:text-sm font-semibold text-[#E23744] hover:text-white bg-[#FCE8E9] hover:bg-[#E23744] px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg transition-all cursor-pointer"
              >
                Sign up
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Location Pill Bar (Visible only on mobile devices) */}
      <div className="md:hidden px-4 pb-2.5 flex items-center gap-2">
        <button
          onClick={openSelector}
          className="flex-1 flex items-center justify-between bg-[#F8F8F8] border border-[#E8E8E8] rounded-xl px-3 py-2 text-left"
        >
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="w-4 h-4 text-[#E23744] flex-shrink-0" />
            <span className="text-xs font-semibold text-[#1C1C1C] truncate">
              {location?.locality ? `${location.locality}, Nagpur` : 'Select Nagpur Locality'}
            </span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-[#828282] flex-shrink-0" />
        </button>
      </div>
    </header>
  );
}
