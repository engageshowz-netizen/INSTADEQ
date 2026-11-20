'use client';

import React from 'react';
import { MapPin, Palette, Clock, PartyPopper } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Pick Your Nagpur Locality',
    description: 'Auto-detect via GPS or choose your area from Dharampeth to Besa to find decorators serving your neighborhood.',
    icon: MapPin,
  },
  {
    step: '02',
    title: 'Choose Decor & Rental Style',
    description: 'Browse authentic service categories—from balloon rings and floral torans to concert line arrays and catering.',
    icon: Palette,
  },
  {
    step: '03',
    title: 'Verified Crews Arrive Early',
    description: 'Pre-screened decorators arrive on schedule and complete the full installation at least 1 hour before your event.',
    icon: Clock,
  },
  {
    step: '04',
    title: 'Celebrate Without Hassle',
    description: 'Enjoy your special occasion with loved ones while our team handles post-event teardown and clean-up smoothly.',
    icon: PartyPopper,
  },
];

export default function HowItWorksSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14">
      <div className="bg-stone-100/70 rounded-3xl p-6 sm:p-10 border border-stone-200/60">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[11px] uppercase font-bold tracking-wider text-brand-600 bg-brand-50 border border-brand-200/60 px-3 py-1 rounded-full">
            Simple 4-Step Process
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-stone-900 tracking-tight mt-3">
            How InstaDeq Works
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Say goodbye to endless phone calls and unreliable decorator commitments
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-stone-200/80 shadow-2xs relative group hover:border-brand-200 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-black text-stone-200 font-mono group-hover:text-brand-200 transition-colors">
                    {s.step}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-stone-900 mb-1.5 leading-snug">
                  {s.title}
                </h3>
                <p className="text-xs text-stone-500 leading-relaxed">
                  {s.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
