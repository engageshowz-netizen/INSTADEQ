'use client';

import React, { useState } from 'react';
import { MapPin, ChevronDown, User, Sparkles, LogOut, ShieldCheck, Navigation } from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';
import { useAuth } from '@/lib/auth/authContext';

export default function AppHeader() {
  const { location, openSelector, isLocating } = useLocation();
  const { user, openAuthModal, signOut } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-3">
        {/* Left: Location Selector (Zomato Style) */}
        <button
          onClick={openSelector}
          className="flex items-center gap-2.5 text-left group px-2 py-1.5 -ml-2 rounded-xl hover:bg-stone-50 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/20 max-w-[68%] sm:max-w-md"
          title="Change event setup location"
          aria-label="Current event delivery location"
        >
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-transform shadow-xs ${
              location
                ? 'bg-brand-50 text-brand-600 group-hover:scale-105'
                : 'bg-amber-50 text-amber-600 animate-pulse'
            }`}
          >
            {isLocating ? (
              <Navigation className="w-5 h-5 animate-spin text-brand-600" />
            ) : (
              <MapPin className="w-5 h-5 fill-current/15" />
            )}
          </div>
          <div className="min-w-0">
            {location ? (
              <>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-stone-900 text-sm sm:text-base leading-tight truncate">
                    {location.locality}
                  </span>
                  <ChevronDown className="w-4 h-4 text-stone-500 group-hover:text-brand-600 transition-colors flex-shrink-0" />
                </div>
                <p className="text-xs text-stone-500 truncate leading-tight mt-0.5">
                  {location.city ? `${location.city}, ` : ''}
                  {location.pincode || location.state || ''}
                  {location.detectedViaGps && (
                    <span className="ml-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200/60">
                      GPS
                    </span>
                  )}
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-brand-600 text-sm sm:text-base leading-tight">
                    Set Your Location
                  </span>
                  <ChevronDown className="w-4 h-4 text-brand-600 flex-shrink-0" />
                </div>
                <p className="text-xs text-stone-400 truncate leading-tight mt-0.5">
                  Tap to detect GPS or search area
                </p>
              </>
            )}
          </div>
        </button>

        {/* Center/Brand: InstaDeq (desktop visible) */}
        <div className="hidden md:flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-600 to-brand-500 flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-stone-950 font-sans">
            Insta<span className="text-brand-600">Deq</span>
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-amber-50 text-amber-700 border border-amber-200/60 rounded-full ml-1">
            Nagpur
          </span>
        </div>

        {/* Right: Auth Profile / Sign In */}
        <div className="flex items-center gap-2">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1 pl-2 sm:pr-3 rounded-full border border-stone-200 hover:border-stone-300 bg-white hover:bg-stone-50 transition-all shadow-xs"
              >
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.fullName || 'User'}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-1 ring-stone-200"
                  />
                ) : (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-brand-100 text-brand-700 font-semibold flex items-center justify-center text-xs sm:text-sm">
                    {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
                  </div>
                )}
                <span className="text-xs sm:text-sm font-medium text-stone-800 hidden sm:inline max-w-[120px] truncate">
                  {user.fullName || 'My Account'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 hidden sm:inline" />
              </button>

              {/* User Dropdown */}
              {showUserMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowUserMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-stone-100 p-2 z-50 animate-fade-in">
                    <div className="px-3 py-2.5 border-b border-stone-100">
                      <p className="text-xs text-stone-500 font-medium">Signed in with Google</p>
                      <p className="text-sm font-bold text-stone-900 truncate mt-0.5">{user.fullName}</p>
                      <p className="text-xs text-stone-500 truncate">{user.email}</p>
                    </div>

                    <div className="py-1">
                      <div className="flex items-center gap-2 px-3 py-2 text-xs text-stone-600 bg-stone-50 rounded-xl my-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Verified Account</span>
                      </div>
                    </div>

                    <div className="pt-1 border-t border-stone-100">
                      <button
                        onClick={() => {
                          setShowUserMenu(false);
                          signOut();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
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
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-brand-600 bg-brand-50 hover:bg-brand-100 active:bg-brand-200 rounded-full transition-colors border border-brand-200/60"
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
