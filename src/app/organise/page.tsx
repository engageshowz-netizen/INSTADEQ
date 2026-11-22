'use client';

import React, { useState, useEffect, useRef } from 'react';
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
  Home,
  Check,
  Edit2
} from 'lucide-react';
import Link from 'next/link';
import OccasionSelector from '@/components/organise/OccasionSelector';
import EventAgentChatbot from '@/components/organise/EventAgentChatbot';
import { getEventArchetype, EventArchetype } from '@/lib/data/occasionsData';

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

  // Workflow state: Step 1 (Event Details) -> Step 2 (AI Checklist & Chat)
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [selectedArchetype, setSelectedArchetype] = useState<EventArchetype>('house_party');
  const [aiRequirementsText, setAiRequirementsText] = useState('');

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

  const formTopRef = useRef<HTMLDivElement>(null);

  // Preload plan if user originated from /chat
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('instadeq_chat_plan');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.requirementsText) {
          setAiRequirementsText(parsed.requirementsText);
        }
        if (parsed.occasion) {
          setFormData((prev) => ({
            ...prev,
            eventType: parsed.occasion,
            guestCount: parsed.guestCount || prev.guestCount,
            budget: parsed.budget || prev.budget,
          }));
          setSelectedArchetype(getEventArchetype(parsed.occasion));
        }
        // Jump directly to Step 2 since the user already planned in chat
        setCurrentStep(2);
        sessionStorage.removeItem('instadeq_chat_plan');
      }
    } catch {}
  }, []);

  const handleSelectOccasion = (name: string, arch: EventArchetype) => {
    setFormData((prev) => ({ ...prev, eventType: name }));
    setSelectedArchetype(arch);
  };

  const handleGuestCountChange = (count: string) => {
    setFormData((prev) => ({ ...prev, guestCount: count }));
  };

  const handleVenueStatusChange = (status: 'have_venue' | 'need_venue') => {
    setFormData((prev) => ({ ...prev, venueStatus: status }));
  };

  // Step 1 Validation -> Transition to Step 2 (Go to AI)
  const handleProceedToAI = () => {
    setErrorMessage('');

    if (!formData.eventType.trim()) {
      setErrorMessage('Please select or search your event occasion.');
      formTopRef.current?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (!formData.eventDate) {
      setErrorMessage('Please pick an event date.');
      return;
    }

    if (formData.venueStatus === 'have_venue' && !formData.venueAddress.trim()) {
      setErrorMessage('Please enter your venue address or locality in Nagpur.');
      return;
    }

    if (formData.venueStatus === 'need_venue' && !formData.venueAddress.trim()) {
      setErrorMessage('Please enter your preferred area in Nagpur (e.g. Sadar, Dharampeth, Wardha Road).');
      return;
    }

    if (!formData.budget.trim()) {
      setErrorMessage('Please provide your estimated budget (e.g. ₹25,000, ₹50,000, Flexible).');
      return;
    }

    // Advance to Step 2
    setCurrentStep(2);
    setTimeout(() => {
      formTopRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.customerName.trim() || !formData.customerPhone.trim() || !formData.customerEmail.trim()) {
      setErrorMessage('Please fill in your name, 10-digit mobile number, and email address.');
      return;
    }

    if (formData.customerPhone.trim().length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number for organiser callback.');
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
          eventDetails: aiRequirementsText.trim() || `Setup for ${formData.eventType} (${formData.guestCount})`,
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
        <div ref={formTopRef} />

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

        {/* WHAT IS ORGANISE EXPLAINER CARD */}
        <div className="p-5 sm:p-6 rounded-3xl bg-[#111827] text-white shadow-xl mb-6 relative overflow-hidden">
          <div className="relative z-10 space-y-3.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold tracking-wider uppercase border border-emerald-500/30">
              <Zap className="w-3.5 h-3.5 text-emerald-400 fill-current" />
              <span>Organisers Contact You Within 5–10 Minutes</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl font-normal text-white leading-snug">
              What is Organise?
            </h1>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              <strong>Organise</strong> connects you directly with certified professional event organisers in Nagpur to build <em>exactly what your ask is</em> within your stated budget.
            </p>

            {/* 2-Step Visual Flow Stepper */}
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/10 text-center">
              <div
                onClick={() => setCurrentStep(1)}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  currentStep === 1
                    ? 'bg-white/20 border border-white/30 text-white'
                    : 'bg-white/5 text-stone-400 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/20 text-[11px]">1</span>
                  <span>Event Details</span>
                </div>
                <span className="text-[10px] text-stone-300 block mt-0.5">Occasion, Date &amp; Guests</span>
              </div>

              <div
                onClick={() => {
                  if (formData.eventType && formData.eventDate) {
                    setCurrentStep(2);
                  }
                }}
                className={`p-2 rounded-xl transition-all ${
                  currentStep === 2
                    ? 'bg-emerald-500/25 border border-emerald-500/40 text-emerald-300'
                    : 'bg-white/5 text-stone-400'
                }`}
              >
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/30 text-[11px]">2</span>
                  <span>AI Plan &amp; Chat</span>
                </div>
                <span className="text-[10px] text-stone-300 block mt-0.5">Checklist &amp; Callbacks</span>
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
        ) : currentStep === 1 ? (
          /* ========================================================
             STEP 1: SELECT OCCASION, DATE, VENUE, GUESTS & BUDGET
             (User inputs everything without any premature AI scroll!)
             ======================================================== */
          <div className="space-y-6">
            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            {/* Section 1: Event Occasion */}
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
                Type your occasion (e.g. Birthday, Office Party, Conference, House Party, Pooja, Wedding):
              </p>
              <OccasionSelector
                selectedOccasion={formData.eventType}
                onSelectOccasion={handleSelectOccasion}
              />
            </div>

            {/* Section 2: Date, Scale & Venue in Nagpur */}
            <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-4">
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

              {/* Venue Status Question */}
              <div className="space-y-2 pt-1">
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wide">
                  Venue: Do you have a venue or need one? *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                        Home, terrace, own garden, or hall
                      </div>
                    </div>
                  </button>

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
                        Banquet halls, lawns or resorts in Nagpur
                      </div>
                    </div>
                  </button>
                </div>

                {formData.venueStatus === 'have_venue' ? (
                  <div className="pt-1">
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#E23744]" />
                      <span>Your Venue Address / Area in Nagpur *</span>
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
                      placeholder="e.g. AC Banquet Hall or Shaded Lawn near Dharampeth / Sadar / Wardha Road"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-medium"
                    />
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

                <div className="flex items-center gap-2 pt-0.5">
                  <span className="text-[11px] text-stone-500 whitespace-nowrap">
                    Or exact count:
                  </span>
                  <input
                    type="text"
                    value={GUEST_RANGES.includes(formData.guestCount) ? '' : formData.guestCount}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (!val) {
                        handleGuestCountChange(GUEST_RANGES[1]);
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

            {/* Section 3: Estimated Budget */}
            <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                <IndianRupee className="w-3.5 h-3.5 text-[#E23744]" />
                3. Estimated Budget (₹) *
              </h3>
              <div>
                <input
                  type="text"
                  required
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  placeholder="e.g. ₹25,000 or ₹50,000 or ₹1,50,000 or Flexible"
                  className="w-full text-xs px-3.5 py-3 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-semibold text-sm"
                />
                <p className="text-[10px] text-stone-500 mt-1">
                  Organisers will formulate their proposals strictly within this budget figure.
                </p>
              </div>
            </div>

            {/* ACTION BUTTON: GO TO AI */}
            <button
              type="button"
              onClick={handleProceedToAI}
              className="w-full py-4 px-6 rounded-2xl bg-stone-900 hover:bg-black text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer group"
            >
              <Sparkles className="w-4 h-4 text-emerald-400 group-hover:rotate-12 transition-transform" />
              <span>Go to AI Planner (Formulate Checklist)</span>
              <ArrowRight className="w-4 h-4 text-stone-300 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ) : (
          /* ========================================================
             STEP 2: AI FORMULATES INITIAL CHECKLIST + CHAT TO PERFECT
             (AI-made list generated first, then interactive chat!)
             ======================================================== */
          <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
            {errorMessage && (
              <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            {/* Event Specs Summary Card with Edit Button */}
            <div className="p-4 rounded-2xl bg-[#F8F9FA] border border-stone-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-stone-900">
                    {formData.eventType}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-200 text-stone-800">
                    {formData.guestCount}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {formData.budget}
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-stone-400" />
                  <span>{formData.eventDate || 'Date not set'}</span>
                  <span>•</span>
                  <MapPin className="w-3 h-3 text-stone-400" />
                  <span className="truncate max-w-[200px]">{formData.venueAddress || formData.locality}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-xs font-semibold text-stone-700 transition-colors self-start sm:self-auto cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5 text-stone-500" />
                <span>Edit Event Details</span>
              </button>
            </div>

            {/* AI Assistant: Formulates AI Checklist First, Then Lets User Chat */}
            <EventAgentChatbot
              occasion={formData.eventType}
              guestCount={formData.guestCount}
              locality={location?.locality || formData.locality || 'Nagpur'}
              venueStatus={formData.venueStatus}
              budget={formData.budget}
              requirementsText={aiRequirementsText}
              onChangeText={(newText) => setAiRequirementsText(newText)}
            />

            {/* Contact Details for Callbacks */}
            <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-[#E23744]" />
                  Contact Details for Organiser Callbacks
                </h3>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Callback within 5–10 mins
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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

            {/* Final Submission Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl bg-stone-900 hover:bg-black text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting to Verified Organisers...</span>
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
