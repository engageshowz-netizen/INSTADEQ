'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import WireframeHeader from '@/components/header/WireframeHeader';
import ZomatoFooter from '@/components/footer/ZomatoFooter';
import BottomNav from '@/components/navigation/BottomNav';
import {
  ADMIN_LISTING_CATEGORIES,
  Vendor,
  ServiceListing,
} from '@/lib/data/marketplaceData';
import { NAGPUR_LOCALITIES } from '@/lib/data/eventIntelligence';
import {
  Store,
  PackagePlus,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  IndianRupee,
  Loader2,
  ExternalLink,
  MapPin,
  Phone,
  Tag,
  Upload,
  ShieldCheck,
  FileCheck,
} from 'lucide-react';

function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 800;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas not supported'));
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = ev.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'onboard' | 'product'>('onboard');
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [services, setServices] = useState<ServiceListing[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Step 1: Onboard Partner State
  const [vendorForm, setVendorForm] = useState({
    businessName: '',
    phone: '',
    email: '',
    partnerPin: '',
    locality: 'Dharampeth',
    categoryId: ADMIN_LISTING_CATEGORIES[0].id,
    yearsInBusiness: '3',
    bio: '',
    shopPhoto: '',
    licenceType: 'ghumasta' as 'ghumasta' | 'event_licence',
    licenceNumber: '',
    licencePhoto: '',
    fssaiNumber: '',
  });

  const isCateringVendor = vendorForm.categoryId.startsWith('catering');

  // Step 2: List Product State
  const [selectedVendorId, setSelectedVendorId] = useState('');
  const [productForm, setProductForm] = useState({
    title: '',
    categoryId: ADMIN_LISTING_CATEGORIES[0].id,
    mrp: '',
    sellingPrice: '',
    priceUnit: 'per setup',
    description: '',
    imageUrl: '',
  });

  const fetchInventory = async () => {
    setIsLoadingData(true);
    try {
      const res = await fetch('/api/admin/vendors');
      const data = await res.json();
      if (data.success) {
        setVendors(data.vendors || []);
        setServices(data.services || []);
        if (!selectedVendorId && data.vendors?.length > 0) {
          setSelectedVendorId(data.vendors[0].id);
        }
      }
    } catch (err) {
      console.error('Failed to load inventory:', err);
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    fetchInventory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOnboardVendor = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!vendorForm.businessName.trim() || !vendorForm.phone.trim() || !vendorForm.email.trim() || !vendorForm.locality.trim()) {
      setStatusMessage({ type: 'error', text: 'Please fill in Business Name, Phone, Email, and Locality.' });
      return;
    }

    if (vendorForm.phone.replace(/\D/g, '').length < 10) {
      setStatusMessage({ type: 'error', text: 'Please enter a valid 10-digit phone number.' });
      return;
    }

    if (vendorForm.partnerPin.replace(/\D/g, '').length !== 5) {
      setStatusMessage({ type: 'error', text: 'Please set a 5-digit Partner Login PIN.' });
      return;
    }

    if (!vendorForm.shopPhoto.trim()) {
      setStatusMessage({ type: 'error', text: 'Shop photo is required to onboard a vendor.' });
      return;
    }

    if (!vendorForm.licenceNumber.trim()) {
      setStatusMessage({
        type: 'error',
        text: `Please enter the ${vendorForm.licenceType === 'ghumasta' ? 'Ghumasta' : 'Event Licence'} number.`,
      });
      return;
    }

    const cleanFssai = vendorForm.fssaiNumber.replace(/\D/g, '');
    if (isCateringVendor && cleanFssai.length !== 14) {
      setStatusMessage({
        type: 'error',
        text: 'Catering vendors cannot be registered without a valid 14-digit FSSAI number.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/admin/vendors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'onboard_vendor',
          ...vendorForm,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatusMessage({ type: 'error', text: data.error || 'Failed to onboard vendor.' });
      } else {
        const newVendor: Vendor = data.vendor;
        setVendors((prev) => [newVendor, ...prev]);
        setSelectedVendorId(newVendor.id);
        setProductForm((prev) => ({
          ...prev,
          categoryId: vendorForm.categoryId,
        }));
        setVendorForm({
          businessName: '',
          phone: '',
          email: '',
          partnerPin: '',
          locality: 'Dharampeth',
          categoryId: ADMIN_LISTING_CATEGORIES[0].id,
          yearsInBusiness: '3',
          bio: '',
          shopPhoto: '',
          licenceType: 'ghumasta',
          licenceNumber: '',
          licencePhoto: '',
          fssaiNumber: '',
        });
        setStatusMessage({
          type: 'success',
          text: `Vendor "${newVendor.businessName}" onboarded! Now list their products below.`,
        });
        setActiveTab('product');
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Network error onboarding vendor.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    const activeVendor = vendors.find((v) => v.id === selectedVendorId);
    if (!activeVendor) {
      setStatusMessage({ type: 'error', text: 'Please select or onboard a vendor first.' });
      return;
    }

    if (!productForm.title.trim() || !productForm.sellingPrice || !productForm.description.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Product title, selling price, and description are required.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/admin/vendors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'add_product',
          vendorId: activeVendor.id,
          vendorName: activeVendor.businessName,
          locality: activeVendor.locality,
          title: productForm.title,
          categoryId: productForm.categoryId,
          mrp: productForm.mrp,
          sellingPrice: productForm.sellingPrice,
          priceUnit: productForm.priceUnit,
          description: productForm.description,
          imageUrl: productForm.imageUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setStatusMessage({ type: 'error', text: data.error || 'Failed to list product.' });
      } else {
        const newService: ServiceListing = data.service;
        setServices((prev) => [newService, ...prev]);
        setProductForm({
          title: '',
          categoryId: productForm.categoryId,
          mrp: '',
          sellingPrice: '',
          priceUnit: 'per setup',
          description: '',
          imageUrl: '',
        });
        setStatusMessage({
          type: 'success',
          text: `Product "${newService.title}" is now live in Discover!`,
        });
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: err.message || 'Network error listing product.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const mrpNum = Number(productForm.mrp) || 0;
  const sellingNum = Number(productForm.sellingPrice) || 0;
  const discountPercent =
    mrpNum > sellingNum && sellingNum > 0
      ? Math.round(((mrpNum - sellingNum) / mrpNum) * 100)
      : 0;

  return (
    <div
      className="min-h-screen flex flex-col bg-[#090205] text-white"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 90% 35% at 50% 0%, rgba(190, 12, 85, 0.2), transparent 65%)',
      }}
    >
      <WireframeHeader />

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 py-5 sm:py-8 space-y-5">
        {/* Top Navigation */}
        <div className="flex items-center justify-between">
          <Link
            href="/discover"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Discover</span>
          </Link>
          <Link
            href="/discover"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF4F93] hover:underline"
          >
            <span>View Live Marketplace</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Admin Header & Step Switcher */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#3D0720] via-[#1B0711] to-[#11040A] text-white border border-[#EE136B]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF4F93]">
              InstaDeq Admin Portal
            </span>
            <h1 className="text-xl font-bold tracking-tight mt-0.5">
              Partner Onboarding &amp; Product Listing
            </h1>
            <p className="text-xs text-white/70 mt-0.5">
              1. Onboard Partner &rarr; 2. List Products directly to Discover
            </p>
          </div>

          <div className="flex items-center bg-black/35 p-1 rounded-xl border border-white/10 self-start sm:self-auto flex-shrink-0">
            <button
              type="button"
              onClick={() => {
                setStatusMessage(null);
                setActiveTab('onboard');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'onboard'
                  ? 'bg-white text-[#090205] shadow-xs'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span>1. Onboard Partner</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setStatusMessage(null);
                setActiveTab('product');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'product'
                  ? 'bg-[#EE136B] text-white shadow-xs'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              <PackagePlus className="w-3.5 h-3.5" />
              <span>2. List Product</span>
            </button>
          </div>
        </div>

        {/* Status Alert */}
        {statusMessage && (
          <div
            className={`p-3.5 rounded-xl border text-xs font-medium flex items-center justify-between gap-2 ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            <div className="flex items-center gap-2">
              {statusMessage.type === 'success' && (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              )}
              <span>{statusMessage.text}</span>
            </div>
            {statusMessage.type === 'success' && activeTab === 'product' && (
              <Link
                href="/discover"
                className="text-[11px] font-bold underline whitespace-nowrap text-emerald-800"
              >
                Open Discover &rarr;
              </Link>
            )}
          </div>
        )}

        {/* TAB 1: ONBOARD VENDOR */}
        {activeTab === 'onboard' ? (
          <form
            onSubmit={handleOnboardVendor}
            className="p-5 sm:p-6 rounded-2xl bg-[#160810] border border-white/10 shadow-2xs space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <div>
                <h2 className="text-sm font-bold text-white">Step 1: Onboard Partner</h2>
                <p className="text-xs text-white/55">
                  Register the partner profile first, then add their products &amp; pricing.
                </p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-white/65">
                {vendors.length} Partners
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  Partner / Business Name *
                </label>
                <input
                  type="text"
                  required
                  value={vendorForm.businessName}
                  onChange={(e) => setVendorForm({ ...vendorForm, businessName: e.target.value })}
                  placeholder="e.g. Celebrations Decor Nagpur"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={vendorForm.phone}
                  onChange={(e) =>
                    setVendorForm({ ...vendorForm, phone: e.target.value.replace(/\D/g, '') })
                  }
                  placeholder="10-digit mobile number"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={vendorForm.email}
                  onChange={(e) => setVendorForm({ ...vendorForm, email: e.target.value })}
                  placeholder="e.g. partner@business.com"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  5-Digit Partner Login PIN *
                </label>
                <input
                  type="text"
                  required
                  maxLength={5}
                  value={vendorForm.partnerPin}
                  onChange={(e) =>
                    setVendorForm({ ...vendorForm, partnerPin: e.target.value.replace(/\D/g, '') })
                  }
                  placeholder="Set 5-digit PIN (e.g. 54321)"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium tracking-widest"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  Primary Category *
                </label>
                <select
                  value={vendorForm.categoryId}
                  onChange={(e) => setVendorForm({ ...vendorForm, categoryId: e.target.value })}
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                >
                  {ADMIN_LISTING_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  Nagpur Locality *
                </label>
                <select
                  value={vendorForm.locality}
                  onChange={(e) => setVendorForm({ ...vendorForm, locality: e.target.value })}
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                >
                  {NAGPUR_LOCALITIES.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Verification & Compliance Documents */}
            <div className="p-3.5 rounded-xl bg-[#11060C] border border-white/10/80 space-y-3.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white/90">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Business Verification &amp; Licences</span>
              </div>

              {/* Shop Photo Upload */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65">
                  Shop / Storefront Photo *
                </label>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 bg-[#11060C] text-white hover:bg-white/10 text-xs font-semibold text-white/90 cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5 text-white/65" />
                    <span>{vendorForm.shopPhoto ? 'Change Shop Photo' : 'Upload Shop Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        try {
                          const dataUrl = await compressImageFile(f);
                          setVendorForm((prev) => ({ ...prev, shopPhoto: dataUrl }));
                        } catch {
                          setStatusMessage({ type: 'error', text: 'Failed to process shop photo.' });
                        }
                      }}
                    />
                  </label>
                  {vendorForm.shopPhoto ? (
                    <div className="flex items-center gap-2">
                      <img
                        src={vendorForm.shopPhoto}
                        alt="Shop preview"
                        className="w-10 h-10 rounded-lg object-cover border border-stone-300"
                      />
                      <span className="text-[11px] font-semibold text-emerald-700">Uploaded</span>
                    </div>
                  ) : (
                    <span className="text-[11px] text-white/45">Required</span>
                  )}
                </div>
              </div>

              {/* Ghumasta or Event Licence */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                    Licence Type *
                  </label>
                  <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-stone-200/70">
                    <button
                      type="button"
                      onClick={() => setVendorForm({ ...vendorForm, licenceType: 'ghumasta' })}
                      className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        vendorForm.licenceType === 'ghumasta'
                          ? 'bg-stone-900 text-white'
                          : 'text-white/65 hover:text-white'
                      }`}
                    >
                      Ghumasta
                    </button>
                    <button
                      type="button"
                      onClick={() => setVendorForm({ ...vendorForm, licenceType: 'event_licence' })}
                      className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        vendorForm.licenceType === 'event_licence'
                          ? 'bg-stone-900 text-white'
                          : 'text-white/65 hover:text-white'
                      }`}
                    >
                      Event Licence
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                    {vendorForm.licenceType === 'ghumasta' ? 'Ghumasta Number *' : 'Event Licence Number *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={vendorForm.licenceNumber}
                    onChange={(e) => setVendorForm({ ...vendorForm, licenceNumber: e.target.value })}
                    placeholder={
                      vendorForm.licenceType === 'ghumasta'
                        ? 'e.g. MH-NGP-123456'
                        : 'e.g. EVT-LIC-98765'
                    }
                    className="w-full text-xs sm:text-sm px-3.5 py-2 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                  />
                </div>
              </div>

              {/* Licence Document Photo Upload */}
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-[#11060C] text-white hover:bg-white/10 text-[11px] font-semibold text-white/80 cursor-pointer transition-colors">
                  <FileCheck className="w-3.5 h-3.5 text-white/55" />
                  <span>
                    {vendorForm.licencePhoto
                      ? 'Change Licence Copy'
                      : `Upload ${vendorForm.licenceType === 'ghumasta' ? 'Ghumasta' : 'Event Licence'} Copy`}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      try {
                        const dataUrl = await compressImageFile(f);
                        setVendorForm((prev) => ({ ...prev, licencePhoto: dataUrl }));
                      } catch {
                        setStatusMessage({ type: 'error', text: 'Failed to process licence image.' });
                      }
                    }}
                  />
                </label>
                {vendorForm.licencePhoto && (
                  <span className="text-[11px] font-semibold text-emerald-700">Copy attached</span>
                )}
              </div>

              {/* Mandatory FSSAI for Catering */}
              {isCateringVendor && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-amber-900">
                    FSSAI Licence Number (14-Digit Mandatory for Catering) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={14}
                    value={vendorForm.fssaiNumber}
                    onChange={(e) =>
                      setVendorForm({
                        ...vendorForm,
                        fssaiNumber: e.target.value.replace(/\D/g, ''),
                      })
                    }
                    placeholder="Enter 14-digit FSSAI Number (e.g. 11524001000123)"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-amber-300 bg-white focus:outline-none focus:border-amber-900 font-semibold text-white"
                  />
                  <p className="text-[10px] text-amber-800">
                    Catering vendors cannot be registered without a valid 14-digit FSSAI number.
                  </p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                Partner Bio / Specialty <span className="text-white/45 font-normal">(Optional)</span>
              </label>
              <textarea
                rows={2}
                value={vendorForm.bio}
                onChange={(e) => setVendorForm({ ...vendorForm, bio: e.target.value })}
                placeholder="Brief overview of vendor experience and specialty..."
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-5 rounded-xl bg-[#EE136B] hover:bg-[#FF2A7D] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Onboarding Partner...</span>
                </>
              ) : (
                <>
                  <span>Onboard Partner &amp; List Products</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          /* TAB 2: LIST PRODUCT */
          <form
            onSubmit={handleAddProduct}
            className="p-5 sm:p-6 rounded-2xl bg-[#160810] border border-white/10 shadow-2xs space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <div>
                <h2 className="text-sm font-bold text-white">
                  Step 2: List Partner Product to Discover
                </h2>
                <p className="text-xs text-white/55">
                  Add product title, MRP, selling price, description, and category.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('onboard')}
                className="text-[11px] font-semibold text-white/65 hover:text-white underline cursor-pointer"
              >
                + New Partner
              </button>
            </div>

            {/* Select Vendor */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                Select Onboarded Partner *
              </label>
              <select
                required
                value={selectedVendorId}
                onChange={(e) => setSelectedVendorId(e.target.value)}
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
              >
                <option value="" disabled>
                  Select a partner...
                </option>
                {vendors.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.businessName} ({v.locality})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  Product / Service Title *
                </label>
                <input
                  type="text"
                  required
                  value={productForm.title}
                  onChange={(e) => setProductForm({ ...productForm, title: e.target.value })}
                  placeholder="e.g. Pastel Ring Home Birthday Setup"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  Category *
                </label>
                <select
                  required
                  value={productForm.categoryId}
                  onChange={(e) => setProductForm({ ...productForm, categoryId: e.target.value })}
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                >
                  {ADMIN_LISTING_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  Product MRP (₹)
                </label>
                <div className="relative">
                  <IndianRupee className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    min={0}
                    value={productForm.mrp}
                    onChange={(e) => setProductForm({ ...productForm, mrp: e.target.value })}
                    placeholder="e.g. 6500"
                    className="w-full text-xs sm:text-sm pl-8 pr-3 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1 flex items-center justify-between">
                  <span>Selling Price (₹) *</span>
                  {discountPercent > 0 && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      {discountPercent}% OFF
                    </span>
                  )}
                </label>
                <div className="relative">
                  <IndianRupee className="w-3.5 h-3.5 text-white/45 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    required
                    min={1}
                    value={productForm.sellingPrice}
                    onChange={(e) =>
                      setProductForm({ ...productForm, sellingPrice: e.target.value })
                    }
                    placeholder="e.g. 4999"
                    className="w-full text-xs sm:text-sm pl-8 pr-3 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  Price Unit
                </label>
                <input
                  type="text"
                  value={productForm.priceUnit}
                  onChange={(e) => setProductForm({ ...productForm, priceUnit: e.target.value })}
                  placeholder="per setup / per plate / per event"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                  Product Image URL <span className="text-white/45 font-normal">(Optional)</span>
                </label>
                <input
                  type="url"
                  value={productForm.imageUrl}
                  onChange={(e) => setProductForm({ ...productForm, imageUrl: e.target.value })}
                  placeholder="https://... (auto-filled if blank)"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/65 mb-1">
                Product Description *
              </label>
              <textarea
                rows={3}
                required
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                placeholder="Describe inclusions, setup dimensions, menu items, or deliverables..."
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-white/15 bg-[#11060C] text-white focus:outline-none focus:border-[#EE136B] font-medium resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-5 rounded-xl bg-[#EE136B] hover:bg-[#FF2A7D] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Publishing to Discover...</span>
                </>
              ) : (
                <>
                  <PackagePlus className="w-4 h-4 text-emerald-400" />
                  <span>Publish Product to Discover</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Live Listings Preview */}
        <div className="p-5 rounded-2xl bg-[#160810] border border-white/10 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/80">
              Live Listings in Discover ({services.length})
            </h3>
            {isLoadingData && <Loader2 className="w-3.5 h-3.5 animate-spin text-white/45" />}
          </div>

          <div className="divide-y divide-white/[0.06] max-h-80 overflow-y-auto no-scrollbar">
            {services.slice(0, 12).map((srv) => (
              <div key={srv.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white truncate">
                      {srv.title}
                    </span>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white/10 text-white/75 whitespace-nowrap">
                      {srv.subCategory || srv.categoryTitle}
                    </span>
                  </div>
                  <p className="text-[11px] text-white/50 flex items-center gap-2 mt-0.5">
                    <span>{srv.vendorName}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-0.5">
                      <MapPin className="w-2.5 h-2.5 text-[#EE136B]" />
                      {srv.locality}
                    </span>
                  </p>
                </div>

                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-bold text-white">
                    ₹{srv.price.toLocaleString('en-IN')}
                  </div>
                  {srv.mrp && srv.mrp > srv.price && (
                    <div className="text-[10px] text-white/40 line-through">
                      ₹{srv.mrp.toLocaleString('en-IN')}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <ZomatoFooter />
      <BottomNav />
    </div>
  );
}
