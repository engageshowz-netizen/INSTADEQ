'use client';

import React from 'react';
import { ShieldCheck, Clock, BadgeIndianRupee, Headphones, Sparkles } from 'lucide-react';

export default function TrustGuarantees() {
  return (
    <section className="w-full mt-14 sm:mt-16 mb-16">
      <div className="bg-white text-[#1C1C1C] rounded-3xl p-6 sm:p-8 border border-[#E8E8E8] shadow-xs">
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE8E9] text-[#E23744] text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE INSTADEQ PROMISE</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#1C1C1C] tracking-tight">
            Nagpur&apos;s Most Reliable Event Setup Guarantee
          </h2>
          <p className="text-xs sm:text-sm text-[#696969] mt-1.5 leading-relaxed">
            Zero stress for hosts. Every birthday, wedding, pooja, and celebration executed with precision.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-[#E8E8E8]">
          <div className="p-4 rounded-2xl bg-[#F8F8F8] border border-[#E8E8E8] flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[#1C1C1C]">Vetted Nagpur Pros</h3>
            <p className="text-xs text-[#828282] mt-1">
              Physical verification of decorator inventory & past event track record.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8F8F8] border border-[#E8E8E8] flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[#1C1C1C]">100% On-Time Setup</h3>
            <p className="text-xs text-[#828282] mt-1">
              Crews arrive with lead time so the venue is ready before guests arrive.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8F8F8] border border-[#E8E8E8] flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-[#E23744] flex items-center justify-center mb-3">
              <BadgeIndianRupee className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[#1C1C1C]">Zero Hidden Charges</h3>
            <p className="text-xs text-[#828282] mt-1">
              Fixed quotes include setup, tear-down, and travel anywhere in Nagpur.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8F8F8] border border-[#E8E8E8] flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
              <Headphones className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-[#1C1C1C]">Local Support Desk</h3>
            <p className="text-xs text-[#828282] mt-1">
              Dedicated Nagpur team on WhatsApp & direct call on your event day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
