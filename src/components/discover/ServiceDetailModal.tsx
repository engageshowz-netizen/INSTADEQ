'use client';

import React, { useState } from 'react';
import {
  X,
  Star,
  MapPin,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Send,
  Loader2,
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { ServiceListing, Vendor } from '@/lib/data/marketplaceData';
import { useLocation } from '@/lib/location/locationContext';
import { useAuth } from '@/lib/auth/authContext';

interface ServiceDetailModalProps {
  service: ServiceListing | null;
  vendor?: Vendor;
  onClose: () => void;
}

export default function ServiceDetailModal({
  service,
  vendor,
  onClose,
}: ServiceDetailModalProps) {
  const { location, openSelector } = useLocation();
  const { user } = useAuth();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'details' | 'book'>('details');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean;
    bookingNumber?: string;
    message?: string;
    error?: string;
  } | null>(null);

  const [formData, setFormData] = useState({
    name: user?.fullName || '',
    phone: '',
    eventDate: '',
    venueAddress: location?.formattedAddress || '',
    notes: '',
  });

  if (!service) return null;

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim() || !formData.eventDate) {
      alert('Please fill in your name, 10-digit phone, and event date.');
      return;
    }

    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || null,
          categoryId: service.category,
          categoryTitle: `${service.title} (${service.vendorName})`,
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          eventDate: formData.eventDate,
          notes: `[MARKETPLACE BOOKING REQUEST]\nService ID: ${service.id}\nEstimated Price: ₹${service.price.toLocaleString('en-IN')}\nVenue: ${formData.venueAddress}\nClient Notes: ${formData.notes}`,
          location: {
            locality: location?.locality || service.locality,
            city: 'Nagpur',
            pincode: location?.pincode,
            formattedAddress: formData.venueAddress || location?.formattedAddress,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setSubmissionResult({
          success: false,
          error: data.error || 'Failed to submit booking request. Please try again.',
        });
      } else {
        setSubmissionResult({
          success: true,
          bookingNumber: data.inquiryId || `BK-${Date.now().toString().slice(-6)}`,
          message: 'Your booking request has been submitted directly to the verified vendor. Dates will be locked upon verification.',
        });
      }
    } catch (err: any) {
      setSubmissionResult({
        success: false,
        error: err.message || 'Network error submitting request',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-stone-200 flex flex-col my-auto">
        {/* Modal Header */}
        <div className="relative h-60 sm:h-72 w-full bg-stone-900 flex-shrink-0">
          <img
            src={service.images[activeImageIdx] || service.images[0]}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Image Navigation thumbnails */}
          {service.images.length > 1 && (
            <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2 overflow-x-auto no-scrollbar z-10">
              {service.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    activeImageIdx === idx ? 'border-white scale-105' : 'border-white/40 opacity-70'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Category Tag */}
          <div className="absolute top-4 left-4 z-10">
            <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white text-stone-900 shadow-sm">
              {service.categoryTitle}
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1 space-y-5">
          {/* Title & Price */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-stone-900 tracking-tight leading-snug">
                {service.title}
              </h2>
              <p className="text-xs text-stone-500 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-stone-400" />
                <span>{service.locality}, Nagpur</span>
                <span>•</span>
                <span className="text-emerald-700 font-medium">Serves all Nagpur</span>
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="text-xl sm:text-2xl font-black text-stone-900">
                ₹{service.price.toLocaleString('en-IN')}
              </span>
              <p className="text-[11px] text-stone-500">{service.priceUnit}</p>
            </div>
          </div>

          {/* Vendor Trust Card */}
          <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-stone-200 flex items-center justify-center font-bold text-stone-800 text-sm">
                {service.vendorName.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-xs sm:text-sm font-bold text-stone-900">
                    {service.vendorName}
                  </h4>
                  {service.verified && (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-[11px] text-stone-500 mt-0.5">
                  <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                    <Star className="w-3 h-3 fill-current" />
                    {service.rating}
                  </span>
                  <span>({service.reviewsCount} verified reviews)</span>
                </div>
              </div>
            </div>

            <span className="text-[11px] font-semibold text-stone-700 bg-white border border-stone-200 px-2.5 py-1 rounded-full">
              Verified Partner
            </span>
          </div>

          {/* Inclusions & Features */}
          <div>
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2">
              What&apos;s Included in this Setup:
            </h4>
            <div className="space-y-1.5">
              {service.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-1">
              About this Setup:
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              {service.description}
            </p>
          </div>

          {/* Booking / Enquiry Form Section */}
          <div className="border-t border-stone-200 pt-5">
            <h4 className="text-sm font-bold text-stone-900 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#E23744]" />
              Book This Service / Submit Enquiry
            </h4>
            <p className="text-xs text-stone-500 mb-4">
              Direct connection with {service.vendorName}. No middleman markup.
            </p>

            {submissionResult ? (
              <div
                className={`p-4 rounded-2xl ${
                  submissionResult.success
                    ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border border-rose-200 text-rose-900'
                }`}
              >
                {submissionResult.success ? (
                  <div>
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Request Successfully Submitted!</span>
                    </div>
                    <p className="text-xs mt-1.5 text-emerald-800 leading-relaxed">
                      {submissionResult.message}
                    </p>
                    <div className="mt-3 p-2.5 bg-white/80 rounded-xl text-xs font-mono">
                      Tracking ID: <strong>{submissionResult.bookingNumber}</strong>
                    </div>
                    <button
                      onClick={onClose}
                      className="mt-4 w-full py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-black"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs font-bold">{submissionResult.error}</p>
                    <button
                      onClick={() => setSubmissionResult(null)}
                      className="mt-2 text-xs underline font-semibold text-rose-800"
                    >
                      Try Again
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleSubmitBooking} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">
                      10-Digit Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9823099999"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-black"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 mb-1">
                      Event Locality / Lawn in Nagpur
                    </label>
                    <input
                      type="text"
                      value={formData.venueAddress}
                      onChange={(e) => setFormData({ ...formData, venueAddress: e.target.value })}
                      placeholder="e.g. Sadar Lawn, Wardha Road Hall"
                      className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 mb-1">
                    Special Requirements or Questions
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Color theme preference, timing, guest count..."
                    className="w-full text-xs px-3.5 py-2 rounded-xl border border-stone-300 focus:outline-none focus:border-black resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 py-3.5 rounded-2xl bg-stone-900 hover:bg-black text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting to Vendor...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Booking Request for ₹{service.price.toLocaleString('en-IN')}</span>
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
  );
}
