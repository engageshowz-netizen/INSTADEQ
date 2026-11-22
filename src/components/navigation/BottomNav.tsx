'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Sparkles, Layers, User } from 'lucide-react';
import { useAuth } from '@/lib/auth/authContext';

interface BottomNavProps {
  onScrollToCategories?: () => void;
}

export default function BottomNav({ onScrollToCategories }: BottomNavProps) {
  const pathname = usePathname();
  const { user, openAuthModal } = useAuth();

  const navItems = [
    { label: 'Home', href: '/', icon: Home, active: pathname === '/' },
    { label: 'Discover', href: '/discover', icon: Compass, active: pathname === '/discover' },
    { label: 'Organise', href: '/organise', icon: Sparkles, active: pathname === '/organise' },
    { label: 'Packages', href: '/packages', icon: Layers, active: pathname === '/packages' },
    { label: user ? 'Account' : 'Sign In', href: '/account', icon: User, active: pathname === '/account' },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200/80 px-1 py-1.5 safe-area-bottom">
      <div className="grid grid-cols-5 items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isAccount = item.href === '/account';

          if (isAccount && !user) {
            return (
              <button
                key={item.label}
                onClick={openAuthModal}
                className="flex flex-col items-center justify-center py-1 text-stone-500 hover:text-stone-900 group cursor-pointer"
              >
                <Icon className="w-5 h-5 text-stone-500" />
                <span className="text-[10px] font-medium mt-0.5 text-stone-500">
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 group transition-colors ${
                item.active ? 'text-[#E23744]' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              {isAccount && user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt="Profile"
                  className={`w-5 h-5 rounded-full object-cover ring-1 ${
                    item.active ? 'ring-[#E23744]' : 'ring-stone-300'
                  }`}
                />
              ) : (
                <Icon className={`w-5 h-5 ${item.active ? 'stroke-[2.5]' : ''}`} />
              )}
              <span
                className={`text-[10px] mt-0.5 ${
                  item.active ? 'font-bold text-[#E23744]' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
