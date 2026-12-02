'use client';

import React, { useState } from 'react';
import WireframeHeader from '@/components/header/WireframeHeader';
import ZomatoFooter from '@/components/footer/ZomatoFooter';
import BottomNav from '@/components/navigation/BottomNav';
import { useLocation } from '@/lib/location/locationContext';
import { useAuth } from '@/lib/auth/authContext';
import {
  INITIAL_PACKAGES,
  EventPackage
} from '@/lib/data/marketplaceData';
import {
  Sparkles,
  CheckCircle2,
  X,
  XCircle,
  Plus,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Users,
  MapPin,
  ShieldCheck,
  Loader2,
  ArrowUpRight
} from 'lucide-react';
import Link from 'next/link';

export default function PackagesPage() {
  const { location, openSelector } = useLocation();
  const { user } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [selectedPackage, setSelectedPackage] = useState<EventPackage | null>(null);

  // Add-on selection state for modal
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean;
    bookingNumber?: string;
    message?: string;
    error?: string;
  } | null>(null);

  const [bookingForm, setBookingForm] = useState({
    name: user?.fullName || '',
    phone: '',
    eventDate: '',
    venueAddress: location?.formattedAddress || '',
    customNotes: '',
  });

  const occasions = [
    'all',
    'Wedding',
    'Haldi',
    'Birthday',
    'Pooja',
    'Baby Shower',
    'Corporate',
  ];

  const filteredPackages = INITIAL_PACKAGES.filter((pkg) => {
    const matchOccasion =
      selectedOccasion === 'all' ||
      pkg.occasion.toLowerCase().includes(selectedOccasion.toLowerCase());
    const matchSearch =
      !searchQuery.trim() ||
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchOccasion && matchSearch;
  });

  const handleOpenPackage = (pkg: EventPackage) => {
    setSelectedPackage(pkg);
    setSelectedAddOns([]);
    setSubmissionResult(null);
  };

  const toggleAddOn = (addonId: string) => {
    if (selectedAddOns.includes(addonId)) {
      setSelectedAddOns(selectedAddOns.filter((id) => id !== addonId));
    } else {
      setSelectedAddOns([...selectedAddOns, addonId]);
    }
  };

  // Calculate dynamic total price including add-ons
  const addOnsTotal = selectedPackage
    ? selectedPackage.availableAddOns
        .filter((a) => selectedAddOns.includes(a.id))
        .reduce((sum, a) => sum + a.price, 0)
    : 0;

  const finalTotalPrice = (selectedPackage?.basePrice || 0) + addOnsTotal;

  const handleSubmitPackageBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPackage) return;

    if (!bookingForm.name.trim() || !bookingForm.phone.trim() || !bookingForm.eventDate) {
      alert('Please fill in your name, 10-digit phone, and event date.');
      return;
    }

    setIsSubmitting(true);
    setSubmissionResult(null);

    const chosenAddonNames = selectedPackage.availableAddOns
      .filter((a) => selectedAddOns.includes(a.id))
      .map((a) => `${a.name} (+₹${a.price})`);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || null,
          categoryId: 'packages',
          categoryTitle: `Package: ${selectedPackage.title}`,
          name: bookingForm.name.trim(),
          phone: bookingForm.phone.trim(),
          eventDate: bookingForm.eventDate,
          notes: `[CURATED PACKAGE BOOKING]\nPackage: ${selectedPackage.title}\nBase Price: ₹${selectedPackage.basePrice.toLocaleString('en-IN')}\nAdd-ons: ${chosenAddonNames.join(', ') || 'None'}\nTotal Estimated: ₹${finalTotalPrice.toLocaleString('en-IN')}\nVenue: ${bookingForm.venueAddress}\nClient Notes: ${bookingForm.customNotes}`,
          location: {
            locality: location?.locality || 'Sadar',
            city: 'Nagpur',
            pincode: location?.pincode,
            formattedAddress: bookingForm.venueAddress || location?.formattedAddress,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setSubmissionResult({
          success: false,
          error: data.error || 'Failed to submit booking request.',
        });
      } else {
        setSubmissionResult({
          success: true,
          bookingNumber: data.inquiryId || `PKG-${Date.now().toString().slice(-6)}`,
          message: 'Your package booking request has been registered in the database. Our team will verify vendor availability and lock your date.',
        });
      }
    } catch (err: any) {
      setSubmissionResult({
        success: false,
        error: err.message || 'Network error submitting package booking',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090205] text-white">
      <WireframeHeader />

      <main className="flex-1 max-w-md sm:max-w-xl md:max-w-3xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/65 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <span className="text-[11px] font-bold tracking-wider text-white/45 uppercase">
            Curated Packages
          </span>
        </div>

        {/* Section Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/55 bg-white/10 px-3 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#EE136B]" />
            All-In-One Experiences
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-white tracking-tight">
            Event Packages
          </h1>
          <p className="text-xs sm:text-sm text-white/65 font-normal mt-1 leading-relaxed">
            Everything you need for your celebration, together. Decor, tents, catering, DJ, and photography combined into ready-made experiences.
          </p>
        </div>

        {/* Occasion Filter Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto no-scrollbar py-1">
          {occasions.map((occ) => (
            <button
              key={occ}
              onClick={() => setSelectedOccasion(occ)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex-shrink-0 ${
                selectedOccasion === occ
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-white/10 text-white/65 hover:bg-white/15 hover:text-white'
              }`}
            >
              {occ === 'all' ? 'All Packages' : occ}
            </button>
          ))}
        </div>

        {/* Packages Feed */}
        <div className="space-y-6">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => handleOpenPackage(pkg)}
              className="bg-white rounded-3xl overflow-hidden border border-white/10/90 shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col"
            >
              {/* Cover Image & Badges */}
              <div className="relative h-56 sm:h-64 w-full bg-stone-900 overflow-hidden">
                <img
                  src={pkg.images[0]}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white text-white shadow-sm">
                    {pkg.occasion}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-black/60 text-white backdrop-blur-xs">
                    {pkg.guestCapacity}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-serif text-xl sm:text-2xl font-normal leading-tight text-white drop-shadow-sm">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-stone-200 line-clamp-1 mt-0.5">
                    {pkg.tagline}
                  </p>
                </div>
              </div>

              {/* Package Content Card */}
              <div className="p-5 sm:p-6 space-y-4">
                {/* Services included pills */}
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-white/45 mb-2">
                    Included in this bundle:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {pkg.includedServices.map((inc, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold bg-white/10 text-white/80 px-3 py-1 rounded-full"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {inc.category}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <div>
                    <span className="text-xs text-white/45 block -mb-0.5">All-inclusive from</span>
                    <span className="text-2xl font-black text-white">
                      ₹{pkg.basePrice.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-bold px-5 py-2.5 rounded-full bg-stone-900 text-white group-hover:bg-black transition-colors shadow-xs">
                    <span>View Package & Customise</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Package Detail & Customisation Modal */}
      {selectedPackage && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-white/10 flex flex-col my-auto">
            {/* Header */}
            <div className="relative h-60 w-full bg-stone-900 flex-shrink-0">
              <img
                src={selectedPackage.images[0]}
                alt={selectedPackage.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <button
                onClick={() => setSelectedPackage(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white text-white shadow-sm mb-1.5 inline-block">
                  {selectedPackage.occasion}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-normal leading-tight text-white">
                  {selectedPackage.title}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-6">
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                  Package Overview
                </h4>
                <p className="text-xs text-white/65 leading-relaxed">
                  {selectedPackage.description}
                </p>
              </div>

              {/* Inclusions */}
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2.5">
                  Detailed Services Included:
                </h4>
                <div className="space-y-2.5">
                  {selectedPackage.includedServices.map((inc, i) => (
                    <div key={i} className="p-3 rounded-2xl bg-[#11060C] border border-white/10/80">
                      <div className="flex items-center gap-1.5 font-bold text-xs text-white">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>{inc.title}</span>
                      </div>
                      <p className="text-[11px] text-white/55 mt-0.5 pl-5.5 leading-snug">
                        {inc.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exclusions */}
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                  Not Included:
                </h4>
                <div className="space-y-1">
                  {selectedPackage.excludedServices.map((exc, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-white/55">
                      <XCircle className="w-3.5 h-3.5 text-white/45 flex-shrink-0" />
                      <span>{exc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add-ons with live price update */}
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Available Add-Ons:</span>
                  <span className="text-[11px] font-normal text-white/55">Tap to include</span>
                </h4>
                <div className="space-y-2">
                  {selectedPackage.availableAddOns.map((addon) => {
                    const isSelected = selectedAddOns.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddOn(addon.id)}
                        className={`w-full p-3 rounded-2xl text-left border transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'bg-stone-900 text-white border-stone-900 shadow-xs'
                            : 'bg-white text-white border-white/10 hover:border-stone-300'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-bold">{addon.name}</p>
                          <p className={`text-[10px] mt-0.5 ${isSelected ? 'text-stone-300' : 'text-white/55'}`}>
                            {addon.description}
                          </p>
                        </div>
                        <span className="text-xs font-mono font-bold flex-shrink-0 ml-3">
                          +₹{addon.price.toLocaleString('en-IN')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Booking & Enquiry Form */}
              <div className="border-t border-white/10 pt-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-xs text-white/45 block -mb-0.5">Total Estimated Package</span>
                    <span className="text-2xl font-black text-white">
                      ₹{finalTotalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  {addOnsTotal > 0 && (
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      Includes ₹{addOnsTotal.toLocaleString('en-IN')} add-ons
                    </span>
                  )}
                </div>

                {submissionResult ? (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Package Booking Request Sent!</span>
                    </div>
                    <p className="text-xs leading-relaxed">{submissionResult.message}</p>
                    <div className="p-2.5 bg-white/80 rounded-xl text-xs font-mono">
                      Booking Tracking ID: <strong>{submissionResult.bookingNumber}</strong>
                    </div>
                    <button
                      onClick={() => setSelectedPackage(null)}
                      className="w-full mt-2 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitPackageBooking} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-white/80 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={bookingForm.name}
                          onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                          placeholder="Your Name"
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-[#EE136B]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-white/80 mb-1">
                          10-Digit Mobile *
                        </label>
                        <input
                          type="tel"
                          required
                          value={bookingForm.phone}
                          onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                          placeholder="9823099999"
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-[#EE136B]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-white/80 mb-1">
                          Event Date *
                        </label>
                        <input
                          type="date"
                          required
                          min={new Date().toISOString().split('T')[0]}
                          value={bookingForm.eventDate}
                          onChange={(e) => setBookingForm({ ...bookingForm, eventDate: e.target.value })}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-[#EE136B]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-white/80 mb-1">
                          Event Venue / Lawn
                        </label>
                        <input
                          type="text"
                          value={bookingForm.venueAddress}
                          onChange={(e) => setBookingForm({ ...bookingForm, venueAddress: e.target.value })}
                          placeholder="e.g. Wardha Road Lawn"
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-[#EE136B]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-2 py-3.5 rounded-2xl bg-[#EE136B] hover:bg-[#FF2A7D] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Package Request...</span>
                        </>
                      ) : (
                        <>
                          <span>Request Package Booking (₹{finalTotalPrice.toLocaleString('en-IN')})</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <ZomatoFooter />
      <BottomNav />
    </div>
  );
}
