'use client';

import React from 'react';
import DiscoverMarketplaceView from '@/components/discover/DiscoverMarketplaceView';
import WireframeHeader from '@/components/header/WireframeHeader';
import ZomatoFooter from '@/components/footer/ZomatoFooter';
import BottomNav from '@/components/navigation/BottomNav';

export default function DiscoverPage() {
  return (
    <div
      className="min-h-screen flex flex-col bg-[#090205] text-white"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 90% 35% at 50% 0%, rgba(190, 12, 85, 0.2), transparent 65%)',
      }}
    >
      <WireframeHeader />
      <main className="flex-1">
        <DiscoverMarketplaceView />
      </main>
      <ZomatoFooter />
      <BottomNav />
    </div>
  );
}
