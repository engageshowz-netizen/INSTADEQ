'use client';

import React from 'react';
import DiscoverMarketplaceView from '@/components/discover/DiscoverMarketplaceView';
import WireframeHeader from '@/components/header/WireframeHeader';
import ZomatoFooter from '@/components/footer/ZomatoFooter';

export default function DiscoverPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <WireframeHeader />
      <main className="flex-1">
        <DiscoverMarketplaceView />
      </main>
      <ZomatoFooter />
    </div>
  );
}
