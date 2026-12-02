'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  ChevronDown,
  Navigation,
  User,
  Bell,
  ShieldCheck,
  LogOut,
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
    ? 'Detecting...'
    : isGeneric
    ? 'Jaripatka'
    : rawLocality;

  return (
    <header className="sticky top-0 z-40 bg-[#0A0306]/95 backdrop-blur-md border-b border-white/[0.07]">
      <div className="max-w-2xl sm:max-w-4xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Left: InstaDeq. wordmark + Location Pill underneath */}
        <div className="flex flex-col items-start min-w-0">
          <Link href="/" className="inline-flex items-baseline group">
            <span className="text-2xl sm:text-[26px] font-black tracking-tight text-white leading-none">
              InstaDeq
            </span>
            <span className="text-2xl sm:text-[26px] font-black text-[#EE136B] leading-none">
              .
            </span>
          </Link>

          <button
            type="button"
            onClick={openSelector}
            className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1C0E16] hover:bg-[#28131F] border border-white/10 text-xs font-semibold text-white/90 transition-colors cursor-pointer max-w-[200px]"
            title="Change location"
          >
            {isLocating ? (
              <Navigation className="w-3 h-3 animate-spin text-[#EE136B] flex-shrink-0" />
            ) : (
              <MapPin className="w-3 h-3 text-[#EE136B] fill-[#EE136B]/20 flex-shrink-0" />
            )}
            <span className="truncate">{areaName}</span>
            <ChevronDown className="w-3 h-3 text-white/50 flex-shrink-0" />
          </button>
        </div>

        {/* Right: Notification Bell & User Profile */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <Link
            href="/chat"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1C0E16] hover:bg-[#2A1420] border border-white/10 text-xs font-semibold text-white/90 transition-all"
            title="AI Event Planner"
          >
            <Bot className="w-3.5 h-3.5 text-[#EE136B]" />
            <span>AI Chat</span>
          </Link>

          <Link
            href="/account"
            className="relative w-10 h-10 rounded-full bg-[#1C0E16] hover:bg-[#2A1420] border border-white/10 flex items-center justify-center text-white/90 transition-colors"
            title="Updates & Inquiries"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#EE136B] ring-2 ring-[#1C0E16]" />
          </Link>

          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-10 h-10 rounded-full bg-[#1C0E16] hover:bg-[#2A1420] border border-white/15 flex items-center justify-center overflow-hidden transition-colors cursor-pointer"
                title={user.fullName || 'Account'}
              >
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.fullName || 'User'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xs font-bold text-[#EE136B]">
                    {user.fullName ? user.fullName[0].toUpperCase() : 'U'}
                  </span>
                )}
              </button>

              {showUserMenu && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowUserMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-60 bg-[#180B12] rounded-2xl shadow-2xl border border-white/10 p-2 z-50 text-white">
                    <div className="px-3 py-2 border-b border-white/10">
                      <p className="text-[10px] text-white/50">Signed in</p>
                      <p className="text-sm font-bold text-white truncate mt-0.5">
                        {user.fullName}
                      </p>
                      <p className="text-[11px] text-white/60 truncate">{user.email}</p>
                    </div>
                    <Link
                      href="/account"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-white/90 hover:bg-white/10 mt-1"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#EE136B]" />
                      <span>My Bookings &amp; Account</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        setShowUserMenu(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-white/10 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={openAuthModal}
              className="w-10 h-10 rounded-full bg-[#1C0E16] hover:bg-[#2A1420] border border-white/10 flex items-center justify-center text-white/90 transition-colors cursor-pointer"
              title="Sign In"
            >
              <User className="w-4.5 h-4.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
