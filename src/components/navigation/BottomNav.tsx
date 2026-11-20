'use client';

import React, { useState } from 'react';
import { Home, Grid, Bookmark, CalendarDays, User, Sparkles, X } from 'lucide-react';
import { useAuth } from '@/lib/auth/authContext';

interface BottomNavProps {
  onScrollToCategories: () => void;
}

export default function BottomNav({ onScrollToCategories }: BottomNavProps) {
  const { user, openAuthModal } = useAuth();
  const [activeTabNotice, setActiveTabNotice] = useState<string | null>(null);

  const handleTabClick = (tabName: string) => {
    if (!user) {
      openAuthModal();
    } else {
      setActiveTabNotice(tabName);
    }
  };

  return (
    <>
      {/* Notice dialog if logged-in user clicks Saved or Bookings */}
      {activeTabNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl border border-stone-200 animate-slide-up">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2 text-brand-600">
                <Sparkles className="w-5 h-5" />
                <h4 className="font-bold text-stone-900 text-sm">{activeTabNotice}</h4>
              </div>
              <button
                onClick={() => setActiveTabNotice(null)}
                className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center text-stone-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-stone-600 mt-2.5 leading-relaxed">
              You are signed in as <strong>{user?.email}</strong>. Individual vendor shortlist and order management will activate when the marketplace vendor listings launch in Phase 2.
            </p>
            <button
              onClick={() => setActiveTabNotice(null)}
              className="w-full mt-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-xl"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200/80 px-2 py-1.5 safe-area-bottom">
        <div className="grid grid-cols-5 items-center">
          {/* Home */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex flex-col items-center justify-center py-1 text-brand-600 group"
          >
            <Home className="w-5 h-5 stroke-[2.2]" />
            <span className="text-[10px] font-bold mt-0.5">Explore</span>
          </button>

          {/* Categories */}
          <button
            onClick={onScrollToCategories}
            className="flex flex-col items-center justify-center py-1 text-stone-500 hover:text-stone-900 group"
          >
            <Grid className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5">Services</span>
          </button>

          {/* Saved */}
          <button
            onClick={() => handleTabClick('Saved Shortlists')}
            className="flex flex-col items-center justify-center py-1 text-stone-500 hover:text-stone-900 group"
          >
            <Bookmark className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5">Saved</span>
          </button>

          {/* Bookings */}
          <button
            onClick={() => handleTabClick('My Bookings')}
            className="flex flex-col items-center justify-center py-1 text-stone-500 hover:text-stone-900 group"
          >
            <CalendarDays className="w-5 h-5" />
            <span className="text-[10px] font-medium mt-0.5">Bookings</span>
          </button>

          {/* Account */}
          <button
            onClick={openAuthModal}
            className="flex flex-col items-center justify-center py-1 text-stone-500 hover:text-stone-900 group"
          >
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt="Profile"
                className="w-5 h-5 rounded-full object-cover ring-1 ring-brand-500"
              />
            ) : (
              <User className="w-5 h-5" />
            )}
            <span className="text-[10px] font-medium mt-0.5">
              {user ? 'Account' : 'Sign In'}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
