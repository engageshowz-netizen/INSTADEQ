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
  Check,
  Edit2,
  Flame,
  Music,
  Camera,
  Layers,
  HeartHandshake
} from 'lucide-react';
import Link from 'next/link';
import OccasionSelector from '@/components/organise/OccasionSelector';
import EventAgentChatbot from '@/components/organise/EventAgentChatbot';
import { getEventArchetype, EventArchetype } from '@/lib/data/occasionsData';

const GENZ_VIBES = [
  { id: 'pinterest', name: 'Pinterest Aesthetic', icon: '✨', event: 'Birthday Party', hint: 'Fairy lights, pastel rings & minimal theme' },
  { id: 'cocktail', name: 'Cocktail Sundowner', icon: '🍸', event: 'Cocktail Party', hint: 'Rooftop vibe, mixologist & acoustic jam' },
  { id: 'sangeet_glam', name: 'Bollywood Glam Sangeet', icon: '💃', event: 'Sangeet', hint: 'Choreographer, cold pyro & high-energy DJ' },
  { id: 'cyber_neon', name: 'Cyber Neon Rave', icon: '🕶️', event: 'House Party', hint: 'LED neon signs, UV glow & JBL bass' },
  { id: 'haldi_boho', name: 'Boho Sunset Haldi', icon: '🌿', event: 'Haldi', hint: 'Genda phool, low baithak & herbal mehendi' },
  { id: 'lofi_chill', name: 'Chill Terrace Jam', icon: '🎧', event: 'House Party', hint: 'Terrace sound, ambient lights & snacks' },
];

const POPULAR_SERVICES = [
  { id: 'choreo', name: 'Choreographer', icon: '💃', desc: 'Sangeet / Flashmob' },
  { id: 'designer', name: 'Outfits & Styling', icon: '👗', desc: 'Lehenga & Sherwani' },
  { id: 'mehendi', name: 'Mehendi Artist', icon: '🌿', desc: 'Bridal & Guests' },
  { id: 'mua', name: 'Makeup & Glam (MUA)', icon: '💄', desc: 'HD / Airbrush' },
  { id: 'booth360', name: '360 Video Booth', icon: '📸', desc: 'Instant QR / AirDrop' },
  { id: 'dj', name: 'DJ & Sound System', icon: '🎧', desc: 'Moving Heads & Bass' },
  { id: 'bar', name: 'Cocktail Bartender', icon: '🍸', desc: 'Flair & Mocktails' },
  { id: 'dhol', name: 'Nagpur Nasik Dhol', icon: '🥁', desc: 'High-Energy Entry' },
  { id: 'pyro', name: 'Cold Pyro & Smoke', icon: '✨', desc: 'Indoor Safe FX' },
  { id: 'food', name: 'Saoji / Veg Buffet', icon: '🍽️', desc: 'Live Counters' },
  { id: 'cake', name: 'Custom Bento Cake', icon: '🎂', desc: 'Theme Desserts' },
  { id: 'drone', name: '4K Drone & Video', icon: '🚁', desc: 'Cinematic Reel' },
];

const BUDGET_PRESETS = [
  { label: '₹15,000 – ₹25,000', tag: 'Essential' },
  { label: '₹30,000 – ₹50,000', tag: 'Popular' },
  { label: '₹75,000 – ₹1,20,000', tag: 'Premium' },
  { label: '₹1,50,000 – ₹3,00,000+', tag: 'Luxury' },
  { label: 'Flexible Budget', tag: 'Custom' },
];

const GUEST_CHIPS = [
  { count: '15 guests', label: '15', tag: 'Intimate' },
  { count: '30 guests', label: '30', tag: 'Party' },
  { count: '50 guests', label: '50', tag: 'Vibe' },
  { count: '100 guests', label: '100', tag: 'Crowd' },
  { count: '250 guests', label: '250+', tag: 'Grand' },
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
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [aiRequirementsText, setAiRequirementsText] = useState('');

  const [formData, setFormData] = useState({
    customerName: user?.fullName || '',
    customerPhone: '',
    customerEmail: user?.email || '',
    eventType: 'House Party',
    eventDate: '',
    eventTime: 'Evening (6 PM - 11 PM)',
    guestCount: '25 guests',
    budget: '',
    locality: location?.locality || 'Sadar',
    venueStatus: 'have_venue' as 'have_venue' | 'need_venue',
    pincode: location?.pincode || '',
  });

  const formTopRef = useRef<HTMLDivElement>(null);

  // Date shortcuts
  const getUpcomingSaturday = (weeksAhead = 0) => {
    const now = new Date();
    const day = now.getDay();
    const daysUntilSaturday = (6 - day + 7) % 7 + (weeksAhead * 7);
    const target = new Date(now.getTime() + (daysUntilSaturday === 0 ? 7 : daysUntilSaturday) * 24 * 60 * 60 * 1000);
    return target.toISOString().split('T')[0];
  };

  const getFutureDate = (daysAhead: number) => {
    const now = new Date();
    const target = new Date(now.getTime() + daysAhead * 24 * 60 * 60 * 1000);
    return target.toISOString().split('T')[0];
  };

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
        setCurrentStep(2);
        sessionStorage.removeItem('instadeq_chat_plan');
      }
    } catch {}
  }, []);

  const handleSelectOccasion = (name: string, arch: EventArchetype) => {
    setFormData((prev) => ({ ...prev, eventType: name }));
    setSelectedArchetype(arch);
  };

  const handleVenueStatusChange = (status: 'have_venue' | 'need_venue') => {
    setFormData((prev) => ({ ...prev, venueStatus: status }));
  };

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleSelectVibe = (vibe: typeof GENZ_VIBES[0]) => {
    setFormData((prev) => ({ ...prev, eventType: vibe.name }));
    setSelectedArchetype(getEventArchetype(vibe.event));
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

    if (!formData.pincode.trim() || formData.pincode.trim().length < 6) {
      setErrorMessage('Please enter a valid 6-digit Pincode (e.g. 440001).');
      return;
    }

    if (!formData.guestCount.trim()) {
      setErrorMessage('Please enter the estimated number of guests in numbers.');
      return;
    }

    // If user pre-selected services, prime the AI requirements text
    if (selectedServices.length > 0 && !aiRequirementsText.trim()) {
      const serviceNames = selectedServices
        .map((sId) => POPULAR_SERVICES.find((s) => s.id === sId)?.name)
        .filter(Boolean);
      const generatedBrief = `• Members: ${formData.guestCount}\n` +
        serviceNames.map((s) => `• ${s}: Verified Nagpur provider`).join('\n');
      setAiRequirementsText(generatedBrief);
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

    if (!formData.budget.trim()) {
      setErrorMessage('Please choose or enter your estimated event budget.');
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
    <div className="min-h-screen flex flex-col bg-[#FDFDFD]">
      <WireframeHeader />

      <main className="flex-1 max-w-xl md:max-w-2xl mx-auto w-full px-3.5 sm:px-6 py-4 sm:py-6">
        <div ref={formTopRef} />

        {/* Compact Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-stone-100 text-[10px] font-bold text-stone-600 uppercase tracking-wider border border-stone-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Nagpur Verified Organisers</span>
          </div>
        </div>

        {/* ULTRA-POSH GEN-Z HERO HEADER */}
        <div className="p-4 sm:p-5 rounded-3xl bg-[#090D16] text-white shadow-xl mb-4 relative overflow-hidden border border-white/10">
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold tracking-wider uppercase border border-emerald-500/30">
                <Zap className="w-3 h-3 text-emerald-400 fill-current" />
                <span>Call Within 5–10 Minutes</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1.5">
                Curate Your Event <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">In 30 Seconds</span>
              </h1>
            </div>

            {/* Stepper Pill Toggle */}
            <div className="flex items-center bg-white/10 p-1 rounded-2xl border border-white/15 self-start sm:self-auto flex-shrink-0">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentStep === 1
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                1. Specs
              </button>
              <button
                type="button"
                onClick={() => {
                  if (formData.eventType && formData.eventDate) setCurrentStep(2);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  currentStep === 2
                    ? 'bg-emerald-500 text-stone-950 shadow-sm'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                2. AI Plan ⚡
              </button>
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
             STEP 1: POSH, ULTRA-FAST GEN-Z SPEC SELECTOR
             (Zero space wasted, swipeable vibes, 1-tap chips!)
             ======================================================== */
          <div className="space-y-4">
            {errorMessage && (
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            {/* 1. TRENDING AESTHETIC VIBE BAR (1-Tap Mood Selector) */}
            <div className="p-3.5 sm:p-4 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-amber-500" />
                  <span>Trending Gen-Z Vibes</span>
                </span>
                <span className="text-[10px] text-stone-400 font-medium">Swipe &amp; 1-tap</span>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                {GENZ_VIBES.map((v) => {
                  const isSelected = formData.eventType.toLowerCase().includes(v.name.toLowerCase());
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => handleSelectVibe(v)}
                      className={`flex-shrink-0 px-3 py-1.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                          : 'bg-[#F8F9FA] text-stone-700 border-stone-200/80 hover:border-stone-300'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold whitespace-nowrap">
                        <span>{v.icon}</span>
                        <span>{v.name}</span>
                      </div>
                      <div className={`text-[10px] truncate max-w-[140px] mt-0.5 ${
                        isSelected ? 'text-stone-300' : 'text-stone-400'
                      }`}>
                        {v.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. OCCASION SELECTOR */}
            <div className="p-4 sm:p-5 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#E23744]" />
                  <span>Event Occasion</span>
                </label>
                <span className="text-[10px] font-semibold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full border border-stone-200">
                  200+ Occasions
                </span>
              </div>
              <OccasionSelector
                selectedOccasion={formData.eventType}
                onSelectOccasion={handleSelectOccasion}
              />
            </div>

            {/* 3. MULTI-SERVICE EXPLORER (Gen-Z Loves Exploring in Small Scroll) */}
            <div className="p-4 sm:p-5 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Explore &amp; Add Services to Brief</span>
                </span>
                {selectedServices.length > 0 ? (
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {selectedServices.length} Selected
                  </span>
                ) : (
                  <span className="text-[10px] text-stone-400">Optional (Tap to pick)</span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {POPULAR_SERVICES.map((s) => {
                  const isChecked = selectedServices.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleService(s.id)}
                      className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-2 ${
                        isChecked
                          ? 'bg-emerald-50/80 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500/20'
                          : 'bg-[#F9FAFB] border-stone-200/80 text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      <span className="text-base flex-shrink-0">{s.icon}</span>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-bold truncate leading-tight flex items-center justify-between">
                          <span>{s.name}</span>
                          {isChecked && <Check className="w-3 h-3 text-emerald-600 stroke-[3]" />}
                        </div>
                        <div className="text-[9px] text-stone-400 truncate mt-0.5">{s.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. DATE & TIMELINE (With Quick Sat/Weekend Chips) */}
            <div className="p-4 sm:p-5 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#E23744]" />
                  <span>Event Date *</span>
                </label>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, eventDate: getUpcomingSaturday(0) })}
                    className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                  >
                    This Sat
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, eventDate: getUpcomingSaturday(1) })}
                    className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                  >
                    Next Sat
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, eventDate: getFutureDate(14) })}
                    className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 cursor-pointer"
                  >
                    +2 Weeks
                  </button>
                </div>
              </div>
              <input
                type="date"
                required
                min={new Date().toISOString().split('T')[0]}
                value={formData.eventDate}
                onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-semibold text-stone-900"
              />
            </div>

            {/* 5. VENUE STATUS & PINCODE */}
            <div className="p-4 sm:p-5 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#E23744]" />
                  <span>Venue &amp; Location in Nagpur *</span>
                </label>
                <span className="text-[10px] text-stone-400 font-medium">Pincode matches verified vendors</span>
              </div>

              {/* Segmented Venue Toggle */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F4F4F5] border border-stone-200/80">
                <button
                  type="button"
                  onClick={() => handleVenueStatusChange('have_venue')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    formData.venueStatus === 'have_venue'
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>I Have a Spot</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleVenueStatusChange('need_venue')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    formData.venueStatus === 'need_venue'
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Find Me a Venue</span>
                </button>
              </div>

              {/* 6-Digit Pincode Input */}
              <div>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                  placeholder="Enter 6-digit Pincode (e.g. 440001, 440010, 440022)"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-semibold"
                />
              </div>
            </div>

            {/* 6. GUEST COUNT (Quick Chips + Direct Input) */}
            <div className="p-4 sm:p-5 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-stone-400" />
                  <span>Guest Count (in numbers) *</span>
                </label>
                {formData.guestCount && (
                  <span className="text-[11px] font-bold text-stone-900 bg-stone-100 px-2 py-0.5 rounded-full border border-stone-200">
                    {formData.guestCount}
                  </span>
                )}
              </div>

              {/* Quick Guest Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                {GUEST_CHIPS.map((g) => {
                  const isMatch = formData.guestCount === g.count;
                  return (
                    <button
                      key={g.count}
                      type="button"
                      onClick={() => setFormData({ ...formData, guestCount: g.count })}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex-shrink-0 ${
                        isMatch
                          ? 'bg-stone-900 text-white shadow-xs'
                          : 'bg-[#F4F4F5] text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      <span>{g.label}</span>
                      <span className="text-[10px] opacity-70 ml-1">({g.tag})</span>
                    </button>
                  );
                })}
              </div>

              {/* Direct numeric input */}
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
                placeholder="Or type exact number of guests (e.g. 35, 75, 120)"
                className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-semibold text-sm"
              />
            </div>

            {/* ACTION BUTTON: GO TO AI */}
            <button
              type="button"
              onClick={handleProceedToAI}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-stone-950 via-stone-900 to-black hover:from-black hover:to-stone-900 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all cursor-pointer group border border-white/10"
            >
              <Sparkles className="w-4 h-4 text-emerald-400 group-hover:rotate-12 transition-transform" />
              <span>Launch AI Planner &amp; Checklist ⚡</span>
              <ArrowRight className="w-4 h-4 text-stone-300 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        ) : (
          /* ========================================================
             STEP 2: AI FORMULATES INITIAL CHECKLIST + CHAT TO PERFECT
             (Interactive AI plan, gen-z chips, quick budget pills)
             ======================================================== */
          <form onSubmit={handleSubmit} className="space-y-4 animate-fade-in">
            {errorMessage && (
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                {errorMessage}
              </div>
            )}

            {/* Event Specs Summary Card with Edit Button */}
            <div className="p-3.5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-bold text-stone-900">
                    {formData.eventType}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-800 border border-stone-200">
                    {formData.guestCount}
                  </span>
                  {formData.budget && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Budget: {formData.budget}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-stone-500 flex items-center gap-1 flex-wrap">
                  <Calendar className="w-3 h-3 text-stone-400" />
                  <span>{formData.eventDate || 'Date not set'}</span>
                  <span>•</span>
                  <span>{formData.venueStatus === 'have_venue' ? 'Has Venue' : 'Needs Venue'}</span>
                  <span>•</span>
                  <MapPin className="w-3 h-3 text-[#E23744]" />
                  <span>PIN: {formData.pincode}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-stone-300 bg-stone-50 hover:bg-stone-100 text-[11px] font-semibold text-stone-700 transition-colors self-start sm:self-auto cursor-pointer"
              >
                <Edit2 className="w-3 h-3 text-stone-500" />
                <span>Edit Specs</span>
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

            {/* Contact Details & Budget for Organiser Callbacks */}
            <div className="p-4 sm:p-5 rounded-3xl bg-white border border-stone-200/90 shadow-2xs space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-[#E23744]" />
                  <span>Contact Details &amp; Budget for Callbacks</span>
                </h3>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Call in 5–10 mins
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[10px] font-semibold text-stone-500 mb-1 flex items-center gap-1">
                    <User className="w-3 h-3 text-stone-400" />
                    <span>Your Full Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-stone-500 mb-1 flex items-center gap-1">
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
                    className="w-full text-xs px-3 py-2 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-medium"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold text-stone-500 mb-1 flex items-center gap-1">
                    <Mail className="w-3 h-3 text-stone-400" />
                    <span>Email Address *</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.customerEmail}
                    onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                    placeholder="e.g. rahul@example.com"
                    className="w-full text-xs px-3 py-2 rounded-xl border border-stone-300 bg-white focus:outline-none focus:border-black font-medium"
                  />
                </div>
              </div>

              {/* Estimated Budget: 1-Tap Preset Pills + Direct Input */}
              <div className="pt-2 border-t border-stone-100 space-y-2">
                <label className="block text-[11px] font-semibold text-stone-700 flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <IndianRupee className="w-3.5 h-3.5 text-[#E23744]" />
                    <span>Your Estimated Event Budget (₹) *</span>
                  </span>
                  <span className="text-[10px] text-stone-400 font-normal">
                    Organisers bid strictly within this figure
                  </span>
                </label>

                {/* 1-Tap Budget Presets */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                  {BUDGET_PRESETS.map((b) => {
                    const isSelected = formData.budget === b.label;
                    return (
                      <button
                        key={b.label}
                        type="button"
                        onClick={() => setFormData({ ...formData, budget: b.label })}
                        className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex-shrink-0 ${
                          isSelected
                            ? 'bg-stone-900 text-white shadow-xs'
                            : 'bg-[#F4F4F5] text-stone-600 hover:bg-stone-200'
                        }`}
                      >
                        <span>{b.label}</span>
                        <span className="text-[10px] opacity-70 ml-1">({b.tag})</span>
                      </button>
                    );
                  })}
                </div>

                <input
                  type="text"
                  required
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  placeholder="Or type custom budget: e.g. ₹25,000 or ₹60,000"
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-semibold text-sm"
                />
              </div>
            </div>

            {/* Final Submission Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-stone-950 via-stone-900 to-black hover:from-black hover:to-stone-900 text-white text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl cursor-pointer disabled:opacity-50 border border-white/10"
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
