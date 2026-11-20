'use client';

import React, { useState } from 'react';
import {
  X,
  Clock,
  CheckCircle2,
  MapPin,
  Send,
  Sparkles,
  Check,
  Loader2,
  AlertCircle,
  Tag,
} from 'lucide-react';
import { CoreServiceOption } from '@/lib/data/servicesData';
import { useLocation } from '@/lib/location/locationContext';
import { useAuth } from '@/lib/auth/authContext';

interface CategoryDetailModalProps {
  category: CoreServiceOption | null;
  onClose: () => void;
}

export default function CategoryDetailModal({
  category,
  onClose,
}: CategoryDetailModalProps) {
  const { location, openSelector } = useLocation();
  const { user } = useAuth();

  const [selectedSubOption, setSelectedSubOption] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inquiryResult, setInquiryResult] = useState<{
    success: boolean;
    message?: string;
    inquiryId?: string;
    error?: string;
  } | null>(null);

  const [formData, setFormData] = useState({
    name: user?.fullName || '',
    phone: '',
    eventDate: '',
    notes: '',
  });

  if (!category) return null;

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!location) {
      alert('Please set your event location first so we can check decorators serving your area.');
      openSelector();
      return;
    }

    if (!formData.name.trim() || !formData.phone.trim()) {
      alert('Please enter your name and 10-digit mobile number.');
      return;
    }

    setIsSubmitting(true);
    setInquiryResult(null);

    const subName = category.subOptions.find((s) => s.id === selectedSubOption)?.name || 'General';

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          categoryId: category.id,
          categoryTitle: `${category.title} (${subName})`,
          name: formData.name,
          phone: formData.phone,
          eventDate: formData.eventDate,
          notes: formData.notes ? `${formData.notes} [Selected: ${subName}]` : `Selected: ${subName}`,
          location: {
            locality: location.locality,
            city: location.city,
            pincode: location.pincode,
            formattedAddress: location.formattedAddress,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setInquiryResult({
          success: false,
          error: data.error || 'Failed to submit inquiry. Please try again.',
        });
      } else {
        setInquiryResult({
          success: true,
          message: data.message,
          inquiryId: data.inquiryId,
        });
      }
    } catch (err: any) {
      setInquiryResult({
        success: false,
        error: err.message || 'Network error submitting inquiry.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden z-10 border border-stone-100 my-auto animate-slide-up max-h-[92vh] flex flex-col">
        {/* Cover Image & Header */}
        <div className="relative h-56 sm:h-64 w-full flex-shrink-0 bg-stone-900">
          <img
            src={category.image}
            alt={category.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-stone-700 transition-colors shadow-xs"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Badge & Lead time */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            {category.badge && (
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-brand-600 text-white rounded-full shadow-xs">
                {category.badge}
              </span>
            )}
            <span className="text-[11px] font-medium px-2.5 py-1 bg-black/60 text-white backdrop-blur-md rounded-full flex items-center gap-1">
              <Clock className="w-3 h-3 text-amber-300" />
              <span>{category.estimatedLeadTime}</span>
            </span>
          </div>

          {/* Title on cover */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              {category.title}
            </h2>
            <p className="text-xs sm:text-sm text-stone-200 mt-1">{category.tagline}</p>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Locality notice */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 border border-stone-200/80 text-xs text-stone-700">
            <div className="flex items-center gap-2 min-w-0">
              <MapPin className="w-4 h-4 text-brand-600 flex-shrink-0" />
              <span className="truncate">
                {location ? (
                  <>Target Locality: <strong className="text-stone-900">{location.locality}, {location.city}</strong></>
                ) : (
                  <span className="text-amber-800 font-medium">No event location selected yet</span>
                )}
              </span>
            </div>
            <button
              onClick={openSelector}
              className="text-[11px] font-bold text-brand-600 hover:text-brand-700 underline flex-shrink-0 ml-2"
            >
              Change
            </button>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
              Overview & Standards
            </h4>
            <p className="text-sm text-stone-700 leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Sub-Service Types Breakdown */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2.5">
              Available Styles & Options
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {category.subOptions.map((sub) => {
                const isSelected = selectedSubOption === sub.id;
                return (
                  <div
                    key={sub.id}
                    onClick={() => setSelectedSubOption(isSelected ? '' : sub.id)}
                    className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'border-brand-600 bg-brand-50/70 shadow-xs ring-2 ring-brand-500/20'
                        : 'border-stone-200/80 bg-stone-50/60 hover:bg-stone-50 hover:border-stone-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-stone-900">{sub.name}</span>
                      <span className="text-[9px] font-semibold text-brand-700 bg-brand-100/70 px-1.5 py-0.5 rounded">
                        {sub.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-500 mt-1 leading-snug">
                      {sub.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Key Deliverables & Standards */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2.5">
              Quality Deliverables
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {category.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2 rounded-xl bg-stone-50/70">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <span className="text-xs text-stone-700 leading-normal">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Requirement Submission Section */}
          <div className="p-5 rounded-2xl border border-brand-200 bg-brand-50/40">
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles className="w-4 h-4 text-brand-600" />
              <h4 className="text-sm font-bold text-stone-900">
                Direct Requirement for {location?.locality || 'Nagpur'}
              </h4>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed mb-4">
              Verified vendor listings and direct booking are onboarding for {location?.locality || 'Nagpur'}. Submit your requirements below to receive custom quotes from top verified partners.
            </p>

            {inquiryResult?.success ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-sm">Requirement Registered</p>
                  <p className="mt-1 text-emerald-700">
                    {inquiryResult.message}
                  </p>
                  <p className="mt-1.5 font-mono text-[10px] text-emerald-600">
                    Reference ID: {inquiryResult.inquiryId}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-3">
                {inquiryResult?.error && (
                  <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{inquiryResult.error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Deshmukh"
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Mobile Number (10 digits)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 9823012345"
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Event Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                      Event Locality
                    </label>
                    <input
                      type="text"
                      value={location ? `${location.locality}, ${location.city}` : 'No location set'}
                      disabled
                      className="w-full px-3 py-2 bg-stone-100 border border-stone-200 rounded-xl text-xs text-stone-600 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    Event Notes / Preferences (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Outdoor garden setup, approx 150 guests, preferred color theme..."
                    className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 bg-brand-600 hover:bg-brand-700 active:bg-brand-800 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isSubmitting
                      ? 'Submitting...'
                      : `Request Quote for ${category.shortTitle} in ${location?.locality || 'Nagpur'}`}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
