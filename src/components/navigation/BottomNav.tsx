'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Calendar, Heart } from 'lucide-react';
import { useAuth } from '@/lib/auth/authContext';

interface BottomNavProps {
  onScrollToCategories?: () => void;
}

export default function BottomNav({ onScrollToCategories }: BottomNavProps) {
  const pathname = usePathname();
  const { user, openAuthModal } = useAuth();

  const navItems = [
    { label: 'Home', href: '/', icon: Home, active: pathname === '/' },
    { label: 'Discover', href: '/discover', icon: Search, active: pathname === '/discover' },
    { label: 'Organise', href: '/organise', icon: Calendar, active: pathname === '/organise' },
    { label: 'Saved', href: '/account', icon: Heart, active: pathname === '/account' },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#11060C]/95 backdrop-blur-xl border-t border-white/10 px-3 py-2 safe-area-bottom">
      <div className="grid grid-cols-4 items-center gap-1 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isSaved = item.href === '/account';

          if (isSaved && !user) {
            return (
              <button
                key={item.label}
                type="button"
                onClick={openAuthModal}
                className="flex flex-col items-center justify-center py-1.5 rounded-2xl text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium mt-0.5">{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition-all ${
                item.active
                  ? 'bg-gradient-to-b from-[#690D35]/80 to-[#470823]/80 text-[#FF2A7D] shadow-sm border border-[#EE136B]/30'
                  : 'text-white/65 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${item.active ? 'fill-[#FF2A7D]/25 stroke-[2.2]' : ''}`} />
              <span className={`text-[10px] mt-0.5 ${item.active ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
