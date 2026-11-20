'use client';

import React from 'react';
import { ShieldCheck, Clock, BadgeIndianRupee, Headphones, Sparkles } from 'lucide-react';

export default function TrustGuarantees() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-14 mb-24 sm:mb-16">
      <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-10 border border-stone-800 shadow-xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-xl">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-brand-300">
              The InstaDeq Promise
            </span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight">
            Every celebration handled with care, precision & respect.
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
            We understand how important birthdays, weddings, poojas, and family milestones are in Nagpur. That’s why our standard operating procedure ensures zero stress for hosts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/10">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center flex-shrink-0 mt-0.5">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Vetted Nagpur Pros</h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Physical verification of vendor inventory, team size & past event track record.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">100% On-Time Setup</h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Crews arrive with sufficient lead time so your venue is ready before any guest steps in.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
              <BadgeIndianRupee className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Zero Hidden Charges</h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Fixed quote includes setup, tear-down, and travel anywhere within Nagpur city limits.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Local Support Desk</h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Dedicated Nagpur helpline on WhatsApp & call on your event day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
