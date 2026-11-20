'use client';

import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Clock, ArrowRight, X } from 'lucide-react';
import { useAuth } from '@/lib/auth/authContext';
import GoogleAuthButton from './GoogleAuthButton';

export default function WelcomeOnboardingModal() {
  const {
    hasDismissedOnboarding,
    isAuthModalOpen,
    dismissOnboarding,
    closeAuthModal,
    user,
  } = useAuth();

  // If user already logged in, don't show welcome
  if (user) return null;

  // Show if not dismissed or explicitly opened
  const shouldShow = !hasDismissedOnboarding || isAuthModalOpen;
  if (!shouldShow) return null;

  const handleExploreGuest = () => {
    dismissOnboarding();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm transition-opacity"
        onClick={closeAuthModal}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-stone-100 animate-slide-up my-auto">
        {/* Top Dismiss Button */}
        <button
          onClick={dismissOnboarding}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-stone-500 hover:text-stone-800 transition-colors shadow-xs"
          aria-label="Skip to browse"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Visual Header / Cover */}
        <div className="relative h-44 bg-gradient-to-br from-brand-600 via-rose-700 to-amber-700 p-6 flex flex-col justify-end text-white overflow-hidden">
          {/* Subtle decorative background glow */}
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full bg-amber-400/20 blur-xl pointer-events-none" />

          {/* Logo Badge */}
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-white text-brand-600 flex items-center justify-center shadow-md font-black">
              <Sparkles className="w-5 h-5 fill-brand-600" />
            </div>
            <span className="text-2xl font-black tracking-tight text-white">
              Insta<span className="text-amber-300">Deq</span>
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-white/20 text-white rounded-full ml-1">
              Nagpur
            </span>
          </div>

          <h2 className="text-lg font-bold text-white/95 leading-snug">
            Celebrate Every Moment, Stress-Free.
          </h2>
          <p className="text-xs text-white/80 mt-0.5">
            Nagpur’s verified event decor & rental services marketplace
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {/* Value Highlights */}
          <div className="space-y-3 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-stone-900">100% Verified Local Artists</h4>
                <p className="text-xs text-stone-500">
                  Background-verified decorators, mandap specialists & sound technicians across Nagpur.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-stone-900">Guaranteed On-Time Setup</h4>
                <p className="text-xs text-stone-500">
                  Setup completed at least 1 hour before your event starts, or we make it right.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-stone-900">Transparent Fixed Packages</h4>
                <p className="text-xs text-stone-500">
                  Zero hidden travel fees or last-minute surprise charges.
                </p>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3">
            {/* Real Continue with Google */}
            <GoogleAuthButton
              label="Continue with Google"
              onSuccess={dismissOnboarding}
            />

            {/* Skip / Guest Explore CTA */}
            <button
              onClick={handleExploreGuest}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-stone-600 hover:text-stone-900 hover:bg-stone-50 rounded-2xl transition-colors"
            >
              <span>Explore services in Nagpur without signing in</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Privacy Note */}
          <p className="text-[11px] text-center text-stone-400 mt-4 leading-normal">
            By continuing, you agree to our Terms of Service & Privacy Policy. We never post without your permission.
          </p>
        </div>
      </div>
    </div>
  );
}
