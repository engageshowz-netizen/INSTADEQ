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
  Zap,
  PhoneCall,
  Mail,
  User,
  MapPin,
  Users,
  Building2,
  Home,
  Edit2,
  X,
} from 'lucide-react';
import Link from 'next/link';
import OccasionSelector from '@/components/organise/OccasionSelector';
import ServiceSearchSelector, {
  ALL_EVENT_SERVICES,
  getServicesForOccasion,
} from '@/components/organise/ServiceSearchSelector';
import EventAgentChatbot from '@/components/organise/EventAgentChatbot';
import { getEventArchetype, EventArchetype } from '@/lib/data/occasionsData';

export default function OrganisePage() {
  const { location } = useLocation();
  const { user } = useAuth();

  // Workflow state: Step 1 (Event Brief) -> Step 2 (AI Checklist & Chat)
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState<any | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [selectedArchetype, setSelectedArchetype] = useState<EventArchetype>('general');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [aiRequirementsText, setAiRequirementsText] = useState('');

  const [formData, setFormData] = useState({
    customerName: user?.fullName || '',
    customerPhone: '',
    customerEmail: user?.email || '',
    eventType: '',
    eventDate: '',
    eventTime: 'Evening (6 PM - 11 PM)',
    guestCount: '',
    budget: '',
    locality: location?.locality || 'Sadar',
    venueStatus: 'have_venue' as 'have_venue' | 'need_venue',
    pincode: location?.pincode || '',
  });

  const formTopRef = useRef<HTMLDivElement>(null);

  // Preload plan if user originated from /chat or ?occasion= query param
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const occParam = params.get('occasion');
      if (occParam) {
        setFormData((prev) => ({ ...prev, eventType: occParam }));
        setSelectedArchetype(getEventArchetype(occParam));
      }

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
        setCurrentStep(2);
        sessionStorage.removeItem('instadeq_chat_plan');
      }
    } catch {}
  }, []);

  const handleSelectOccasion = (name: string, arch: EventArchetype) => {
    setFormData((prev) => ({ ...prev, eventType: name }));
    setSelectedArchetype(arch);

    // Keep only services relevant to the newly selected occasion (plus any custom ones)
    const allowedNames = new Set(getServicesForOccasion(name, arch).map((s) => s.name));
    const allKnownNames = new Set(ALL_EVENT_SERVICES.map((s) => s.name));
    setSelectedServices((prev) =>
      prev.filter((svc) => allowedNames.has(svc) || !allKnownNames.has(svc))
    );
  };

  const handleVenueStatusChange = (status: 'have_venue' | 'need_venue') => {
    setFormData((prev) => ({ ...prev, venueStatus: status }));
  };

  // Step 1 Validation -> Transition to Step 2 (Go to AI)
  const handleProceedToAI = () => {
    setErrorMessage('');

    if (!formData.eventType.trim()) {
      setErrorMessage('Please search and select your event occasion.');
      formTopRef.current?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (!formData.eventDate) {
      setErrorMessage('Please select an event date.');
      return;
    }

    if (!formData.pincode.trim() || formData.pincode.trim().length < 6) {
      setErrorMessage('Please enter a valid 6-digit Pincode (e.g. 440001).');
      return;
    }

    if (!formData.guestCount.trim()) {
      setErrorMessage('Please enter the number of guests.');
      return;
    }

    // Prime AI checklist if user added services in the search bar
    if (selectedServices.length > 0 && !aiRequirementsText.trim()) {
      const generatedBrief =
        `• Members: ${formData.guestCount}\n` +
        selectedServices.map((s) => `• ${s}: Verified Nagpur provider`).join('\n');
      setAiRequirementsText(generatedBrief);
    }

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

    if (!formData.budget.trim()) {
      setErrorMessage('Please enter your estimated event budget.');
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
          locality: formData.pincode ? `Pincode ${formData.pincode}` : (location?.locality || formData.locality || 'Nagpur'),
          venueStatus: formData.venueStatus,
          venueAddress: `PIN: ${formData.pincode}`,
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
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      <WireframeHeader />

      <main className="flex-1 max-w-xl md:max-w-2xl mx-auto w-full px-3.5 sm:px-6 py-4 sm:py-6">
        <div ref={formTopRef} />

        {/* Compact Top Bar */}
        <div className="flex items-center justify-between mb-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </Link>
          <span className="text-[11px] font-medium text-stone-500 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Nagpur Verified Organisers
          </span>
        </div>

        {/* Sleek Smart Header */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0B0F17] text-white shadow-sm mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-stone-800">
          <div>
            <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
              Organise Your Event
            </h1>
            <p className="text-[11px] text-stone-400 mt-0.5">
              Smart AI checklist &amp; direct Nagpur organiser callbacks in 5–10 mins.
            </p>
          </div>

          <div className="flex items-center bg-white/10 p-1 rounded-xl border border-white/10 self-start sm:self-auto flex-shrink-0">
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                currentStep === 1
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              1. Brief
            </button>
            <button
              type="button"
              onClick={() => {
                if (formData.eventType && formData.eventDate) setCurrentStep(2);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                currentStep === 2
                  ? 'bg-emerald-500 text-stone-950 font-semibold shadow-xs'
                  : 'text-stone-400 hover:text-white'
              }`}
            >
              2. AI Plan
            </button>
          </div>
        </div>

        {submittedRequest ? (
          /* SUCCESS SCREEN */
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-stone-200 text-center space-y-4 animate-fade-in">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900">
              Requirement Posted Successfully
            </h2>
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium flex items-center justify-center gap-1.5">
              <Zap className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>
                Certified Nagpur organisers will call you at{' '}
                <strong>{submittedRequest.customerPhone}</strong> within 5–10 minutes.
              </span>
            </div>
            <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
              Saved for <strong>{submittedRequest.eventType}</strong> on{' '}
              <strong>{submittedRequest.eventDate}</strong>. Summary sent to{' '}
              <strong>{formData.customerEmail}</strong>.
            </p>

            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 max-w-sm mx-auto text-left space-y-1.5 font-mono text-xs">
              <div className="flex justify-between text-stone-500">
                <span>Tracking ID:</span>
                <strong className="text-stone-900">{submittedRequest.trackingNumber}</strong>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Budget:</span>
                <strong className="text-stone-900">{formData.budget}</strong>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Status:</span>
                <span className="font-semibold text-amber-600 uppercase">Reviewing</span>
              </div>
              <div className="flex justify-between text-stone-500">
                <span>Location:</span>
                <span className="text-stone-900">{submittedRequest.locality}, Nagpur</span>
              </div>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <Link
                href="/account"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-black transition-colors"
              >
                Track in Account
              </Link>
              <Link
                href="/discover"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 text-xs font-semibold hover:bg-stone-100 transition-colors"
              >
                Browse Marketplace
              </Link>
            </div>
          </div>
        ) : currentStep === 1 ? (
          /* ========================================================
             STEP 1: ULTRA-COMPACT SMART SEARCH BRIEF
             ======================================================== */
          <div className="space-y-3.5">
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
                {errorMessage}
              </div>
            )}

            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-4">
              {/* 1. Occasion Search Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                    Event Occasion *
                  </label>
                  <span className="text-[10px] text-stone-400">200+ occasions</span>
                </div>
                <OccasionSelector
                  selectedOccasion={formData.eventType}
                  onSelectOccasion={handleSelectOccasion}
                />
              </div>

              {/* 2. Services Search Bar (Optional) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                    Services Needed <span className="text-stone-400 font-normal normal-case">(Optional)</span>
                  </label>
                  <span className="text-[10px] text-stone-400">
                    {selectedServices.length > 0 ? `${selectedServices.length} added` : 'Search & add'}
                  </span>
                </div>
                <ServiceSearchSelector
                  selectedOccasion={formData.eventType}
                  selectedArchetype={selectedArchetype}
                  selectedServices={selectedServices}
                  onChangeServices={setSelectedServices}
                  hideSelectedTags
                />
              </div>

              {/* 3. Date & Guest Count (Compact 2-Column Row) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-600 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-stone-400" />
                    <span>Event Date *</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-stone-900 font-medium text-stone-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-600 flex items-center gap-1">
                    <Users className="w-3 h-3 text-stone-400" />
                    <span>Guests (Number) *</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={50000}
                    value={formData.guestCount ? formData.guestCount.replace(/\D/g, '') : ''}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '');
                      setFormData({
                        ...formData,
                        guestCount: val ? `${val} guests` : '',
                      });
                    }}
                    placeholder="e.g. 50"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-stone-900 font-medium text-stone-900"
                  />
                </div>
              </div>

              {/* 4. Venue Status & Pincode (Compact) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                    Venue *
                  </label>
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-stone-100 border border-stone-200/80">
                    <button
                      type="button"
                      onClick={() => handleVenueStatusChange('have_venue')}
                      className={`py-2 px-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-all cursor-pointer ${
                        formData.venueStatus === 'have_venue'
                          ? 'bg-stone-900 text-white shadow-2xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Home className="w-3 h-3" />
                      <span>I have venue</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleVenueStatusChange('need_venue')}
                      className={`py-2 px-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-all cursor-pointer ${
                        formData.venueStatus === 'need_venue'
                          ? 'bg-stone-900 text-white shadow-2xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Building2 className="w-3 h-3" />
                      <span>Need venue</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-600 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-stone-400" />
                    <span>Pincode *</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                    placeholder="e.g. 440010"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-stone-900 font-medium text-stone-900"
                  />
                </div>
              </div>
            </div>

            {/* ACTION BUTTON: GO TO AI */}
            <button
              type="button"
              onClick={handleProceedToAI}
              className="w-full py-3.5 px-5 rounded-xl bg-stone-900 hover:bg-black text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer group"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Go to AI Planner</span>
              <ArrowRight className="w-4 h-4 text-stone-400 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* SHORTLISTED SERVICES LIST (Below AI Planner Button) */}
            {selectedServices.length > 0 && (
              <div className="p-3.5 sm:p-4 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-600">
                    Shortlisted Services ({selectedServices.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedServices([])}
                    className="text-[11px] font-medium text-stone-400 hover:text-stone-700 cursor-pointer"
                  >
                    Clear all
                  </button>
                </div>
                <div className="divide-y divide-stone-100">
                  {selectedServices.map((svc, idx) => (
                    <div
                      key={svc}
                      className="py-2 flex items-center justify-between text-xs text-stone-800"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[11px] font-mono text-stone-400 w-4">
                          {idx + 1}.
                        </span>
                        <span className="font-medium truncate">{svc}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedServices(selectedServices.filter((s) => s !== svc))
                        }
                        className="p-1 rounded-md text-stone-400 hover:text-stone-900 hover:bg-stone-100 cursor-pointer flex-shrink-0"
                        aria-label={`Remove ${svc}`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* ========================================================
             STEP 2: AI FORMULATES CHECKLIST + CHAT + FINAL LEAD CAPTURE
             ======================================================== */
          <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
                {errorMessage}
              </div>
            )}

            {/* Event Specs Summary Bar */}
            <div className="p-3.5 rounded-xl bg-white border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-stone-900">
                    {formData.eventType}
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-stone-100 text-stone-700">
                    {formData.guestCount}
                  </span>
                  {formData.budget && (
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {formData.budget}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-stone-500 flex items-center gap-1.5 flex-wrap">
                  <span>{formData.eventDate}</span>
                  <span>•</span>
                  <span>{formData.venueStatus === 'have_venue' ? 'Has Venue' : 'Needs Venue'}</span>
                  <span>•</span>
                  <span>PIN {formData.pincode}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 text-xs font-medium text-stone-700 transition-colors self-start sm:self-auto cursor-pointer"
              >
                <Edit2 className="w-3 h-3 text-stone-500" />
                <span>Edit</span>
              </button>
            </div>

            {/* AI Assistant */}
            <EventAgentChatbot
              occasion={formData.eventType}
              guestCount={formData.guestCount}
              locality={location?.locality || formData.locality || 'Nagpur'}
              venueStatus={formData.venueStatus}
              budget={formData.budget}
              requirementsText={aiRequirementsText}
              onChangeText={(newText) => setAiRequirementsText(newText)}
            />

            {/* Contact Details & Budget for Organiser Callbacks */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-stone-500" />
                  <span>Contact Details &amp; Budget</span>
                </h3>
                <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  Callback in 5–10 mins
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium text-stone-600 mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full text-xs pl-8 pr-3 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-stone-900 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-600 mb-1">
                    10-Digit Mobile *
                  </label>
                  <div className="relative">
                    <PhoneCall className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={formData.customerPhone}
                      onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value.replace(/\D/g, '') })}
                      placeholder="e.g. 9823099999"
                      className="w-full text-xs pl-8 pr-3 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-stone-900 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-600 mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={formData.customerEmail}
                      onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                      placeholder="e.g. rahul@example.com"
                      className="w-full text-xs pl-8 pr-3 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-stone-900 font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-stone-600 mb-1">
                    Estimated Budget (₹) *
                  </label>
                  <div className="relative">
                    <IndianRupee className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      placeholder="e.g. ₹35,000 or Flexible"
                      className="w-full text-xs pl-8 pr-3 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-stone-900 font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Final Submission Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-stone-900 hover:bg-black text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Submitting to Organisers...</span>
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
