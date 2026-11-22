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
  FileText,
  Zap,
  PhoneCall,
  Mail,
  User,
  MapPin,
  Users,
  Building2,
  Home
} from 'lucide-react';
import Link from 'next/link';
import OccasionSelector from '@/components/organise/OccasionSelector';
import TextOnlyAIAssistant from '@/components/organise/TextOnlyAIAssistant';
import { getEventArchetype, EventArchetype } from '@/lib/data/occasionsData';
import { generateAITextPlan } from '@/lib/data/aiTextCurator';

const GUEST_RANGES = [
  '10 - 20 guests',
  '20 - 30 guests',
  '30 - 40 guests',
  '40 - 50 guests',
  '50 - 100 guests',
  '100 - 250 guests',
  '250 - 500 guests',
  '500 - 1,000+ guests'
];

export default function OrganisePage() {
  const { location } = useLocation();
  const { user } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [selectedArchetype, setSelectedArchetype] = useState<EventArchetype>('house_party');

  // Pre-fill initial dynamic requirements with recommended AI text blueprint
  const [aiRequirementsText, setAiRequirementsText] = useState(() =>
    generateAITextPlan({
      occasion: 'House Party',
      archetype: 'house_party',
      guestCount: GUEST_RANGES[1],
      locality: 'Nagpur',
    })
  );

  const [formData, setFormData] = useState({
    customerName: user?.fullName || '',
    customerPhone: '',
    customerEmail: user?.email || '',
    eventType: 'House Party',
    eventDate: '',
    eventTime: 'Evening (6 PM - 11 PM)',
    guestCount: GUEST_RANGES[1],
    budget: '',
    locality: location?.locality || 'Sadar',
    venueStatus: 'have_venue' as 'have_venue' | 'need_venue',
    venueAddress: location?.formattedAddress || '',
  });

  // When user picks a new occasion, automatically curate the AI text plan
  const handleSelectOccasion = (name: string, arch: EventArchetype) => {
    setFormData((prev) => ({ ...prev, eventType: name }));
    setSelectedArchetype(arch);
    const newText = generateAITextPlan({
      occasion: name,
      archetype: arch,
      guestCount: formData.guestCount,
      locality: location?.locality || 'Nagpur',
      venueStatus: formData.venueStatus,
    });
    setAiRequirementsText(newText);
  };

  const handleGuestCountChange = (count: string) => {
    setFormData((prev) => ({ ...prev, guestCount: count }));
    const newText = generateAITextPlan({
      occasion: formData.eventType,
      archetype: selectedArchetype,
      guestCount: count,
      locality: location?.locality || 'Nagpur',
      venueStatus: formData.venueStatus,
    });
    setAiRequirementsText(newText);
  };

  const handleVenueStatusChange = (status: 'have_venue' | 'need_venue') => {
    setFormData((prev) => ({ ...prev, venueStatus: status }));
    const newText = generateAITextPlan({
      occasion: formData.eventType,
      archetype: selectedArchetype,
      guestCount: formData.guestCount,
      locality: location?.locality || 'Nagpur',
      venueStatus: status,
    });
    setAiRequirementsText(newText);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customerName.trim() || !formData.customerPhone.trim() || !formData.customerEmail.trim() || !formData.eventDate) {
      alert('Please fill in your name, 10-digit phone number, email address, and event date.');
      return;
    }

    if (!formData.budget.trim()) {
      alert('Please write your estimated budget so certified organisers can tailor quotations accurately.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    const extractedBulletServices = aiRequirementsText
      .split('\n')
      .filter((line) => line.trim().startsWith('•') || line.trim().startsWith('-'))
      .map((line) => line.replace(/^[•\-]\s*/, '').trim())
      .filter(Boolean);

    try {
      const res = await fetch('/api/organise', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || null,
          customerName: formData.customerName.trim(),
          customerPhone: formData.customerPhone.trim(),
          customerEmail: formData.customerEmail.trim(),
          eventType: formData.eventType,
          eventDate: formData.eventDate,
          eventTime: formData.eventTime,
          guestCount: formData.guestCount,
          budget: formData.budget.trim(),
          locality: location?.locality || formData.locality || 'Nagpur',
          venueStatus: formData.venueStatus,
          venueAddress: formData.venueAddress,
          requiredServices: extractedBulletServices.length > 0 ? extractedBulletServices : [formData.eventType],
          eventDetails: aiRequirementsText.trim(),
          themePreference: formData.eventType,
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

        {/* 1. WHAT IS ORGANISE EXPLAINER CARD (Clean & Professional, Zero Emojis) */}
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
              <strong>Organise</strong> connects you directly with certified professional event organisers in Nagpur to build <em>exactly what your ask is</em>.
            </p>

            {/* Clear Example Box */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 border border-white/15 text-xs space-y-2">
              <p className="font-bold text-white flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>Tell us your requirements:</span>
              </p>
              <p className="text-[11px] sm:text-xs text-stone-200 leading-relaxed">
                Whether you need an office conference with LED video walls, an intimate house party with cocktail bar &amp; BBQ, a traditional Griha Pravesh with hawan setup, or a grand wedding—our organizers execute it strictly within <strong>your stated budget</strong>.
              </p>
              <div className="pt-1 flex items-center gap-1.5 text-emerald-300 font-semibold text-[11px] sm:text-xs">
                <PhoneCall className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Fill the form below and submit — verified organisers will contact you within 5–10 minutes.</span>
              </div>
            </div>

            {/* 3 Step Flow */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
              <div className="p-1.5">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/15 text-white text-xs font-bold mb-1">1</span>
                <span className="text-[10px] sm:text-[11px] font-bold text-white block">Search &amp; Post Ask</span>
                <span className="text-[9px] text-stone-400 hidden sm:block">Context-matched requirements</span>
              </div>
              <div className="p-1.5 border-x border-white/10">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/30 text-emerald-300 text-xs font-bold mb-1">2</span>
                <span className="text-[10px] sm:text-[11px] font-bold text-emerald-300 block">5–10 Min Callback</span>
                <span className="text-[9px] text-stone-400 hidden sm:block">Organisers reach out fast</span>
              </div>
              <div className="p-1.5">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/15 text-white text-xs font-bold mb-1">3</span>
                <span className="text-[10px] sm:text-[11px] font-bold text-white block">Within Your Budget</span>
                <span className="text-[9px] text-stone-400 hidden sm:block">Transparent competitive bids</span>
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
              <strong>{submittedRequest.eventDate}</strong> saved to the database. Quotation summary will also be sent to <strong>{formData.customerEmail}</strong>.
            </p>

            <div className="p-4 rounded-2xl bg-white border border-stone-200 max-w-sm mx-auto text-left space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-stone-500">
                <span>Tracking Number:</span>
                <strong className="text-stone-900">{submittedRequest.trackingNumber}</strong>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Stated Budget:</span>
                <strong className="text-stone-900">{formData.budget}</strong>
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
          /* FORM WITH TARGETED DYNAMIC FIELDS */
          <form onSubmit={handleSubmit} className="space-y-6">
            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            {/* Section 1: Event Occasion (Smart Search Autocomplete, No Giant List) */}
            <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#E23744]" />
                  1. Select or Search Event Occasion
                </h3>
                <span className="text-[10px] sm:text-[11px] font-bold text-stone-700 bg-stone-100 border border-stone-200 px-2.5 py-0.5 rounded-full">
                  200+ Events in System
                </span>
              </div>
              <p className="text-xs text-stone-500 leading-relaxed">
                Type even a few letters (e.g. &ldquo;off&rdquo; for Office Party, &ldquo;corp&rdquo; for Conference, &ldquo;hou&rdquo; for House Party, &ldquo;poo&rdquo; for Pooja, &ldquo;wed&rdquo; for Wedding):
              </p>
              <OccasionSelector
                selectedOccasion={formData.eventType}
                onSelectOccasion={handleSelectOccasion}
              />
            </div>

            {/* Section 2: Date, Scale & Venue in Nagpur */}
            <div className="p-5 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#E23744]" />
                2. Date, Venue &amp; Scale in Nagpur
              </h3>

              {/* Event Date */}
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

              {/* Venue Status Question: Do you have a venue or need one? */}
              <div className="space-y-2 pt-1">
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wide">
                  Venue: Do you have a venue or need one? *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* Option 1: I have a venue */}
                  <button
                    type="button"
                    onClick={() => handleVenueStatusChange('have_venue')}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                      formData.venueStatus === 'have_venue'
                        ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                        : 'bg-white text-stone-800 border-stone-300 hover:border-stone-400'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full border-2 mt-0.5 flex items-center justify-center flex-shrink-0 ${
                      formData.venueStatus === 'have_venue' ? 'border-white bg-white' : 'border-stone-400'
                    }`}>
                      {formData.venueStatus === 'have_venue' && (
                        <div className="w-2 h-2 rounded-full bg-stone-900" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-bold flex items-center gap-1">
                        <Home className="w-3.5 h-3.5" />
                        <span>I have a venue</span>
                      </div>
                      <div className={`text-[11px] mt-0.5 leading-snug ${
                        formData.venueStatus === 'have_venue' ? 'text-stone-300' : 'text-stone-500'
                      }`}>
                        Home, terrace, own garden, or booked hall
                      </div>
                    </div>
                  </button>

                  {/* Option 2: I need a venue */}
                  <button
                    type="button"
                    onClick={() => handleVenueStatusChange('need_venue')}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                      formData.venueStatus === 'need_venue'
                        ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                        : 'bg-white text-stone-800 border-stone-300 hover:border-stone-400'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full border-2 mt-0.5 flex items-center justify-center flex-shrink-0 ${
                      formData.venueStatus === 'need_venue' ? 'border-white bg-white' : 'border-stone-400'
                    }`}>
                      {formData.venueStatus === 'need_venue' && (
                        <div className="w-2 h-2 rounded-full bg-stone-900" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs font-bold flex items-center gap-1">
                        <Building2 className="w-3.5 h-3.5" />
                        <span>I need a venue</span>
                      </div>
                      <div className={`text-[11px] mt-0.5 leading-snug ${
                        formData.venueStatus === 'need_venue' ? 'text-stone-300' : 'text-stone-500'
                      }`}>
                        Help me find &amp; book lawns, halls, or resorts
                      </div>
                    </div>
                  </button>
                </div>

                {/* Conditional Address or Preference Input */}
                {formData.venueStatus === 'have_venue' ? (
                  <div className="pt-1">
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#E23744]" />
                      <span>Your Venue Address / Location in Nagpur *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.venueAddress}
                      onChange={(e) => setFormData({ ...formData, venueAddress: e.target.value })}
                      placeholder="e.g. 14 Dharampeth Extension, or Society Terrace, Sadar"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-medium"
                    />
                  </div>
                ) : (
                  <div className="pt-1">
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1 flex items-center gap-1">
                      <Building2 className="w-3 h-3 text-[#E23744]" />
                      <span>Preferred Area &amp; Venue Type in Nagpur *</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.venueAddress}
                      onChange={(e) => setFormData({ ...formData, venueAddress: e.target.value })}
                      placeholder="e.g. AC Banquet Hall or Shaded Lawn near Dharampeth / Wardha Road / Sadar"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-medium"
                    />
                    <p className="text-[10px] text-stone-500 mt-1">
                      Verified organisers will present matching venue options and negotiate package rates on your behalf.
                    </p>
                  </div>
                )}
              </div>

              {/* Guest Count */}
              <div className="pt-1 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] font-semibold text-stone-600 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-stone-400" />
                    <span>Estimated Number of Guests *</span>
                  </label>
                  <span className="text-[10px] text-stone-400">
                    Selected: <strong className="text-stone-800">{formData.guestCount}</strong>
                  </span>
                </div>

                {/* 10-20, 20-30, 30-40, 40-50, 50-100, 100-250, 250-500, 500+ */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {GUEST_RANGES.map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => handleGuestCountChange(range)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-medium text-center transition-all cursor-pointer ${
                        formData.guestCount === range
                          ? 'bg-stone-900 text-white shadow-xs font-bold ring-1 ring-stone-900'
                          : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400 hover:bg-stone-50'
                      }`}
                    >
                      {range}
                    </button>
                  ))}
                </div>

                {/* Direct exact number input option */}
                <div className="flex items-center gap-2 pt-0.5">
                  <span className="text-[11px] text-stone-500 whitespace-nowrap">
                    Or exact count:
                  </span>
                  <input
                    type="text"
                    value={
                      GUEST_RANGES.includes(formData.guestCount)
                        ? ''
                        : formData.guestCount
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!val) {
                        handleGuestCountChange(GUEST_RANGES[0]);
                      } else {
                        handleGuestCountChange(val.toLowerCase().includes('guest') ? val : `${val} guests`);
                      }
                    }}
                    placeholder="e.g. 15 guests, 25 guests, 35 guests"
                    className="flex-1 text-xs px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: AI Text-Only Assistant (100% Editable Text) */}
            <TextOnlyAIAssistant
              occasion={formData.eventType}
              guestCount={formData.guestCount}
              locality={location?.locality || formData.locality || 'Nagpur'}
              venueStatus={formData.venueStatus}
              requirementsText={aiRequirementsText}
              onChangeText={(newText) => setAiRequirementsText(newText)}
            />

            {/* Section 4: Write Your Budget Directly (NO Range Dropdowns) */}
            <div className="p-5 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                <IndianRupee className="w-3.5 h-3.5 text-[#E23744]" />
                4. Write Your Budget
              </h3>

              {/* DIRECT BUDGET INPUT (Client writes exact budget figure) */}
              <div>
                <label className="block text-[11px] font-bold text-stone-800 mb-1">
                  Your Estimated Budget (₹) *
                </label>
                <input
                  type="text"
                  required
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  placeholder="Write your budget (e.g. ₹50,000 or ₹2,50,000 or ₹8 Lakhs or Flexible)"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-semibold text-sm"
                />
                <p className="text-[10px] text-stone-500 mt-1">
                  Organisers will formulate their proposals and vendor packages strictly within this budget figure.
                </p>
              </div>
            </div>

            {/* Section 5: Contact Information (Name, 10-Digit Mobile & Email) */}
            <div className="p-5 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-[#E23744]" />
                  5. Contact Details for Organiser Callbacks
                </h3>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Callback within 5–10 mins
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Full Name */}
                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1 flex items-center gap-1">
                    <User className="w-3 h-3 text-stone-400" />
                    <span>Your Full Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-medium"
                  />
                </div>

                {/* 10-Digit Mobile */}
                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1 flex items-center gap-1">
                    <PhoneCall className="w-3 h-3 text-stone-400" />
                    <span>10-Digit Mobile *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={formData.customerPhone}
                    onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value.replace(/\D/g, '') })}
                    placeholder="e.g. 9823099999"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-medium"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1 flex items-center gap-1">
                    <Mail className="w-3 h-3 text-stone-400" />
                    <span>Email Address *</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.customerEmail}
                    onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                    placeholder="e.g. rahul@example.com"
                    className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-medium"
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
                  <span>Submitting to Database &amp; Certified Organisers...</span>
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
