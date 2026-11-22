'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  ChevronDown,
  Navigation,
  User,
  ShieldCheck,
  LogOut,
  Sparkles,
  Bot,
} from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';
import { useAuth } from '@/lib/auth/authContext';

export default function WireframeHeader() {
  const { location, openSelector, isLocating } = useLocation();
  const { user, openAuthModal, signOut } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Priority: Detected Area Name (Never generic 'Nagpur' only)
  const rawLocality = location?.locality || '';
  const isGeneric =
    !rawLocality ||
    rawLocality.toLowerCase().trim() === 'nagpur' ||
    rawLocality.toLowerCase().trim() === 'nagpur city' ||
    rawLocality.toLowerCase().trim() === 'current location';

  const areaName = isLocating
    ? 'DETECTING AREA...'
    : (isGeneric ? 'SADAR' : rawLocality).toUpperCase();

  const cityName = location?.city || 'Nagpur';
  const areaPincode = location?.pincode ? `• ${location.pincode}` : '';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
      <div className="max-w-2xl sm:max-w-4xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between">
        {/* Top-Left: Clean auto-detected locality display */}
        <div className="flex items-center gap-3">
          <button
            onClick={openSelector}
            className="text-left group focus:outline-none cursor-pointer flex items-center gap-2 p-1 rounded-xl hover:bg-stone-50 transition-colors"
            title="Change setup location (Click to switch or detect GPS)"
          >
            {isLocating ? (
              <Navigation className="w-5 h-5 animate-spin text-[#E23744] flex-shrink-0" />
            ) : (
              <MapPin className="w-5 h-5 fill-[#E23744] text-[#E23744] flex-shrink-0" />
            )}
            <div className="flex flex-col text-left min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-base sm:text-lg font-black text-stone-900 tracking-tight leading-none group-hover:text-[#E23744] transition-colors truncate">
                  {areaName}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-stone-700 transition-colors flex-shrink-0" />
              </div>
              {!isLocating && (
                <span className="text-[10px] sm:text-[11px] font-medium text-stone-400 leading-tight mt-0.5 truncate">
                  {cityName} {areaPincode}
                </span>
              )}
            </div>
          </button>
        </div>

        {/* Center/Brand: InstaDeq */}
        <div className="flex items-center gap-1.5">
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#1C1C1C]">
            Insta<span className="text-[#E23744]">Deq</span>
          </span>
        </div>

        {/* Top-Right: AI Chat + Auth Profile / Sign In */}
        <div className="flex items-center gap-2">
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
                className="flex items-center gap-2 p-1 pl-2 sm:pr-3 rounded-full border border-[#E8E8E8] hover:border-[#D0D0D0] bg-white transition-all shadow-xs cursor-pointer"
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
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#E8E8E8] p-2 z-50 animate-fade-in">
                    <div className="px-3 py-2.5 border-b border-[#E8E8E8]">
                      <p className="text-[11px] text-[#828282]">Signed in with Google</p>
                      <p className="text-sm font-bold text-[#1C1C1C] truncate mt-0.5">{user.fullName}</p>
                      <p className="text-xs text-[#828282] truncate">{user.email}</p>
                    </div>

                    <div className="py-1 space-y-0.5">
                      <Link
                        href="/account"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 rounded-xl transition-colors"
                      >
                        <span>My Account &amp; Bookings</span>
                        <span className="text-[10px] bg-stone-100 px-2 py-0.5 rounded-full font-bold">Dashboard</span>
                      </Link>

                      <Link
                        href="/organise"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 rounded-xl transition-colors"
                      >
                        <span>Organise an Event</span>
                        <span className="text-[10px] text-stone-400">Custom</span>
                      </Link>

                      <Link
                        href="/discover"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 rounded-xl transition-colors"
                      >
                        <span>Discover Marketplace</span>
                        <span className="text-[10px] text-stone-400">9 Categories</span>
                      </Link>

                      <Link
                        href="/packages"
                        onClick={() => setShowUserMenu(false)}
                        className="flex items-center justify-between px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-100 rounded-xl transition-colors"
                      >
                        <span>Event Packages</span>
                        <span className="text-[10px] text-stone-400">Bundles</span>
                      </Link>
                    </div>

                    <div className="pt-1 border-t border-[#E8E8E8]">
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          signOut();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#E23744] hover:bg-[#FCE8E9] rounded-xl transition-colors cursor-pointer"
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
            <button
              onClick={openAuthModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold text-[#E23744] bg-[#FCE8E9] hover:bg-[#E23744] hover:text-white rounded-full transition-colors cursor-pointer"
            >
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
