'use client';

import React, { useState } from 'react';
import WireframeHeader from '@/components/header/WireframeHeader';
import ZomatoFooter from '@/components/footer/ZomatoFooter';
import { useLocation } from '@/lib/location/locationContext';
import { useAuth } from '@/lib/auth/authContext';
import {
  Calendar,
  IndianRupee,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Loader2,
  ShieldCheck,
  FileText,
  Zap,
  PhoneCall,
  Clock
} from 'lucide-react';
import Link from 'next/link';
import OccasionSelector from '@/components/organise/OccasionSelector';
import { ALL_EVENT_OCCASIONS } from '@/lib/data/occasionsData';

const BUDGET_RANGES = [
  'Under ₹50,000',
  '₹50,000 - ₹1,50,000',
  '₹1,50,000 - ₹5,00,000',
  '₹5,00,000 - ₹15,00,000',
  '₹15,00,000+'
];

const GUEST_RANGES = [
  'Under 50 guests',
  '50 - 150 guests',
  '150 - 300 guests',
  '300 - 600 guests',
  '600 - 1,200+ guests'
];

const AVAILABLE_SERVICES = [
  'Mandap & Floral Decoration',
  'German Hangar / Lawn Tent',
  'Buffet Catering & Live Chaat',
  'Concert DJ & Sound System',
  'Candid Photography & 4K Drone',
  'Special FX (Cold Pyro & Low Fog)',
  'Celebrity Host / Emcee',
  'Man Power & 2+ Bouncers',
  'Valet Drivers & Ushers',
  'Lawn / Banquet Hall Booking'
];

export default function OrganisePage() {
  const { location, openSelector } = useLocation();
  const { user } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    customerName: user?.fullName || '',
    customerPhone: '',
    customerEmail: user?.email || '',
    eventType: ALL_EVENT_OCCASIONS[0].name,
    customOccasion: '',
    eventDate: '',
    eventTime: 'Evening (6 PM - 11 PM)',
    guestCount: GUEST_RANGES[2],
    budget: BUDGET_RANGES[2],
    locality: location?.locality || 'Sadar',
    venueAddress: location?.formattedAddress || '',
    // Detailed Ask breakdown
    tentSizeRequirement: '',
    decorRequirement: '',
    cateringPreference: 'Pure Veg Catering with Live Chaat',
    securityRequirement: '2 Security Bouncers + Valet Drivers',
    requiredServices: [
      'Mandap & Floral Decoration',
      'German Hangar / Lawn Tent',
      'Buffet Catering & Live Chaat',
      'Man Power & 2+ Bouncers'
    ] as string[],
    themePreference: '',
    eventDetails: '',
  });

  const toggleService = (srv: string) => {
    if (formData.requiredServices.includes(srv)) {
      setFormData({
        ...formData,
        requiredServices: formData.requiredServices.filter((s) => s !== srv),
      });
    } else {
      setFormData({
        ...formData,
        requiredServices: [...formData.requiredServices, srv],
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.customerName.trim() || !formData.customerPhone.trim() || !formData.eventDate) {
      alert('Please fill in your name, 10-digit phone number, and event date.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const fullCustomDetails = `
[CUSTOM ASKS]
- Tent Requirement: ${formData.tentSizeRequirement || 'Not specified (to be advised)'}
- Decor Style: ${formData.decorRequirement || 'Standard wedding decor'}
- Catering: ${formData.cateringPreference} (${formData.guestCount})
- Security/Manpower: ${formData.securityRequirement}
- Additional Notes: ${formData.eventDetails || 'None'}
`.trim();

    const finalEventType =
      (formData.eventType === 'Other / Custom Event' || formData.eventType === 'Custom / Other Celebration') && formData.customOccasion?.trim()
        ? `${formData.customOccasion.trim()} (Custom Event)`
        : formData.eventType;

    try {
      const res = await fetch('/api/organise', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || null,
          customerName: formData.customerName,
          customerPhone: formData.customerPhone,
          customerEmail: formData.customerEmail,
          eventType: finalEventType,
          eventDate: formData.eventDate,
          eventTime: formData.eventTime,
          guestCount: formData.guestCount,
          budget: formData.budget,
          locality: location?.locality || formData.locality || 'Nagpur',
          venueAddress: formData.venueAddress,
          requiredServices: formData.requiredServices,
          eventDetails: fullCustomDetails,
          themePreference: formData.themePreference,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Failed to submit event request.');
      } else {
        setSubmittedRequest(data.request);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error submitting request');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <WireframeHeader />

      <main className="flex-1 max-w-md sm:max-w-xl md:max-w-2xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <span className="text-[11px] font-bold tracking-wider text-stone-400 uppercase">
            Organise Request
          </span>
        </div>

        {/* 1. COMPREHENSIVE WHAT IS ORGANISE EXPLAINER CARD */}
        <div className="p-5 sm:p-6 rounded-3xl bg-[#111827] text-white shadow-xl mb-7 relative overflow-hidden">
          <div className="relative z-10 space-y-3.5">
            {/* Guarantee Pill */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold tracking-wider uppercase border border-emerald-500/30">
              <Zap className="w-3.5 h-3.5 text-emerald-400 fill-current" />
              <span>Organisers Contact You Within 5–10 Minutes</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-normal text-white leading-snug">
              What is Organise?
            </h1>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              <strong>Organise</strong> is where you get verified professional event organisers in Nagpur to build <em>exactly what your ask is</em>.
            </p>

            {/* Clear Example Box */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 border border-white/15 text-xs space-y-2">
              <p className="font-bold text-white flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>Tell us all your requirements:</span>
              </p>
              <p className="text-[11px] sm:text-xs text-stone-200 leading-relaxed">
                Whether you need a <strong>tent of a specific size</strong> (like a 60×100ft AC German Hangar), <strong>custom floral or mandap decor</strong>, <strong>pure-veg catering for 300 guests</strong>, <strong>2 security bouncers</strong>, valet parking, and concert DJ sound—all tailored to <strong>your exact budget</strong>.
              </p>
              <div className="pt-1 flex items-center gap-1.5 text-emerald-300 font-semibold text-[11px] sm:text-xs">
                <PhoneCall className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Fill the form below and post it — certified organisers will contact you within 5–10 minutes.</span>
              </div>
            </div>

            {/* 3 Step Flow */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
              <div className="p-1.5">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/15 text-white text-xs font-bold mb-1">1</span>
                <span className="text-[10px] sm:text-[11px] font-bold text-white block">Post Your Ask</span>
                <span className="text-[9px] text-stone-400 hidden sm:block">Tent, decor, food, bouncers</span>
              </div>
              <div className="p-1.5 border-x border-white/10">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/30 text-emerald-300 text-xs font-bold mb-1">2</span>
                <span className="text-[10px] sm:text-[11px] font-bold text-emerald-300 block">5–10 Min Callback</span>
                <span className="text-[9px] text-stone-400 hidden sm:block">Organisers reach out fast</span>
              </div>
              <div className="p-1.5">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/15 text-white text-xs font-bold mb-1">3</span>
                <span className="text-[10px] sm:text-[11px] font-bold text-white block">Within Budget</span>
                <span className="text-[9px] text-stone-400 hidden sm:block">Compare &amp; execute</span>
              </div>
            </div>
          </div>
        </div>

        {submittedRequest ? (
          /* SUCCESS SCREEN */
          <div className="p-6 sm:p-8 rounded-3xl bg-stone-50 border border-stone-200 text-center space-y-4 animate-fade-in">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-stone-900">
              Requirement Posted Successfully!
            </h2>
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold flex items-center justify-center gap-1.5">
              <Zap className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Certified Nagpur event organisers have received your request and will call you at{' '}
              <strong>{submittedRequest.customerPhone}</strong> within 5–10 minutes.</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto leading-relaxed">
              Requirement for <strong>{submittedRequest.eventType}</strong> on{' '}
              <strong>{submittedRequest.eventDate}</strong> saved to the database.
            </p>

            <div className="p-4 rounded-2xl bg-white border border-stone-200 max-w-sm mx-auto text-left space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-stone-500">
                <span>Tracking Number:</span>
                <strong className="text-stone-900">{submittedRequest.trackingNumber}</strong>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Status:</span>
                <span className="font-bold text-amber-600 uppercase">Organisers Reviewing</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Location:</span>
                <span className="text-stone-900">{submittedRequest.locality}, Nagpur</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/account"
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-stone-900 text-white text-xs font-bold hover:bg-black transition-colors"
              >
                Track in My Account
              </Link>
              <Link
                href="/discover"
                className="w-full sm:w-auto px-6 py-3 rounded-full border border-stone-300 text-stone-700 text-xs font-bold hover:bg-stone-100 transition-colors"
              >
                Browse Marketplace Meanwhile
              </Link>
              <Link
                href="/"
                className="w-full sm:w-auto px-6 py-3 rounded-full border border-stone-300 text-stone-700 text-xs font-bold hover:bg-stone-100 transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        ) : (
          /* FORM WITH TARGETED REQUIREMENT FIELDS */
          <form onSubmit={handleSubmit} className="space-y-6">
            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            {/* Section 1: Event Occasion (40+ Occasions across Weddings, Birthdays, Religious, Corporate, Social) */}
            <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#E23744]" />
                  1. Select Event Occasion
                </h3>
                <span className="text-[10px] sm:text-[11px] font-bold text-stone-700 bg-stone-100 border border-stone-200 px-2.5 py-0.5 rounded-full">
                  65+ Events &amp; Generic Options
                </span>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed">
                Choose a common option (House Party, Pooja, Wedding, Birthday) or search any specific celebration:
              </p>
              <OccasionSelector
                selectedOccasion={formData.eventType}
                customOccasionDetails={formData.customOccasion}
                onSelectOccasion={(occ) => setFormData({ ...formData, eventType: occ })}
                onCustomDetailsChange={(details) => setFormData({ ...formData, customOccasion: details })}
              />
            </div>

            {/* Section 2: Date, Time & Locality */}
            <div className="p-5 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#E23744]" />
                2. Date &amp; Location in Nagpur
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Area / Lawn in Nagpur
                  </label>
                  <input
                    type="text"
                    value={formData.venueAddress}
                    onChange={(e) => setFormData({ ...formData, venueAddress: e.target.value })}
                    placeholder="e.g. Sadar Lawn, Wardha Road Hall"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: SPECIFIC ASKS (Tent Size, Decor, Catering, Bouncers) */}
            <div className="p-5 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#E23744]" />
                3. Your Exact Requirements &amp; Setup Asks
              </h3>
              <p className="text-[11px] text-stone-500">
                Specify sizes, food preferences, and staffing so organisers quote accurately:
              </p>

              {/* Tent Size */}
              <div>
                <label className="block text-[11px] font-bold text-stone-800 mb-1">
                  🎪 Tent / Structure Size Needed
                </label>
                <input
                  type="text"
                  value={formData.tentSizeRequirement}
                  onChange={(e) => setFormData({ ...formData, tentSizeRequirement: e.target.value })}
                  placeholder="e.g. 60x100ft German Hangar, 40x50ft waterproof tent, or open lawn canopy"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black"
                />
              </div>

              {/* Decor Style */}
              <div>
                <label className="block text-[11px] font-bold text-stone-800 mb-1">
                  💐 Decor Style &amp; Theme
                </label>
                <input
                  type="text"
                  value={formData.decorRequirement}
                  onChange={(e) => setFormData({ ...formData, decorRequirement: e.target.value })}
                  placeholder="e.g. Royal Marigold & Rose Mandap, Pastel floral arch, Haldi swing setup"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black"
                />
              </div>

              {/* Catering */}
              <div>
                <label className="block text-[11px] font-bold text-stone-800 mb-1">
                  🍽️ Catering &amp; Food Preferences
                </label>
                <input
                  type="text"
                  value={formData.cateringPreference}
                  onChange={(e) => setFormData({ ...formData, cateringPreference: e.target.value })}
                  placeholder="e.g. Pure-Veg Maharashtrian feast + Live Chaat counter for 300 guests"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black"
                />
              </div>

              {/* Security & Bouncers */}
              <div>
                <label className="block text-[11px] font-bold text-stone-800 mb-1">
                  🛡️ Manpower, Bouncers &amp; Valet
                </label>
                <input
                  type="text"
                  value={formData.securityRequirement}
                  onChange={(e) => setFormData({ ...formData, securityRequirement: e.target.value })}
                  placeholder="e.g. 2 Security Bouncers + 4 Valet drivers + 2 Guest ushers"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black"
                />
              </div>

              {/* Required Services Checkboxes */}
              <div className="pt-2">
                <label className="block text-[11px] font-bold text-stone-800 mb-2">
                  Select all services to bundle:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {AVAILABLE_SERVICES.map((srv) => {
                    const isChecked = formData.requiredServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => toggleService(srv)}
                        className={`p-2.5 rounded-xl text-xs font-medium text-left flex items-center justify-between transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-stone-900 text-white shadow-xs'
                            : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <span className="truncate">{srv}</span>
                        <CheckCircle2 className={`w-4 h-4 ml-1 flex-shrink-0 ${isChecked ? 'text-white' : 'text-stone-300'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Section 4: Budget & Scale */}
            <div className="p-5 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                <IndianRupee className="w-3.5 h-3.5 text-[#E23744]" />
                4. Number of Guests &amp; Total Budget
              </h3>
              <div>
                <label className="block text-[11px] font-semibold text-stone-600 mb-2">
                  Estimated Guest Count
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {GUEST_RANGES.map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setFormData({ ...formData, guestCount: range })}
                      className={`p-2.5 rounded-xl text-xs font-medium text-center transition-all cursor-pointer ${
                        formData.guestCount === range
                          ? 'bg-stone-900 text-white shadow-xs'
                          : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-stone-600 mb-2">
                  Your Total Budget Range
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {BUDGET_RANGES.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setFormData({ ...formData, budget: b })}
                      className={`p-2.5 rounded-xl text-xs font-medium text-center transition-all cursor-pointer ${
                        formData.budget === b
                          ? 'bg-stone-900 text-white shadow-xs'
                          : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 5: Contact Details & Callback Promise */}
            <div className="p-5 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                  5. Where Should Organisers Contact You?
                </h3>
                <span className="text-[11px] font-bold text-emerald-700">
                  ⚡ 5–10 min callback
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    10-Digit Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.customerPhone}
                    onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                    placeholder="e.g. 9823099999"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-stone-900 hover:bg-black text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting to Database & Organisers...</span>
                </>
              ) : (
                <>
                  <span>Post Requirement (Get Callbacks in 5–10 Mins)</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </main>

      <ZomatoFooter />
    </div>
  );
}
