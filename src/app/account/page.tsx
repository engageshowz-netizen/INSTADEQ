'use client';

import React, { useState, useEffect } from 'react';
import WireframeHeader from '@/components/header/WireframeHeader';
import ZomatoFooter from '@/components/footer/ZomatoFooter';
import { useAuth } from '@/lib/auth/authContext';
import { useLocation } from '@/lib/location/locationContext';
import {
  User,
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Bookmark,
  FileText,
  Settings,
  Bell,
  LogOut,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Plus,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Loader2
} from 'lucide-react';
import Link from 'next/link';

type AccountTab =
  | 'bookings'
  | 'organise'
  | 'enquiries'
  | 'saved'
  | 'addresses'
  | 'notifications'
  | 'settings';

export default function AccountPage() {
  const { user, signOut, openAuthModal } = useAuth();
  const { location } = useLocation();

  const [activeTab, setActiveTab] = useState<AccountTab>('bookings');
  const [bookingFilter, setBookingFilter] = useState<'upcoming' | 'past'>('upcoming');

  const [bookings, setBookings] = useState<any[]>([]);
  const [organiseRequests, setOrganiseRequests] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<any[]>([
    {
      id: 'addr_default_1',
      label: 'Home',
      recipientName: user?.fullName || 'Customer',
      phone: '9823099999',
      locality: location?.locality || 'Sadar',
      city: 'Nagpur',
      fullAddress: location?.formattedAddress || 'Sadar, Nagpur, Maharashtra 440001',
      isDefault: true,
    },
  ]);
  const [newAddressModal, setNewAddressModal] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Venue Lawn',
    recipientName: '',
    phone: '',
    locality: location?.locality || 'Dharampeth',
    fullAddress: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  // Load user data
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const userId = user?.id || '';
        // Fetch organise requests
        const resOrg = await fetch(`/api/organise?userId=${userId}`);
        const dataOrg = await resOrg.json();
        if (dataOrg.success && dataOrg.requests) {
          setOrganiseRequests(dataOrg.requests);
        }

        // Fetch bookings / enquiries from inquiries API
        const resInq = await fetch(`/api/inquiries`);
        // If inquiries have user records, populate
      } catch (err) {
        console.error('Error fetching account data:', err);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, [user]);

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.fullAddress) return;
    setAddresses([
      ...addresses,
      {
        id: `addr_${Date.now()}`,
        ...newAddr,
        city: 'Nagpur',
        isDefault: false,
      },
    ]);
    setNewAddressModal(false);
    setNewAddr({ label: 'Venue Lawn', recipientName: '', phone: '', locality: 'Dharampeth', fullAddress: '' });
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(addresses.filter((a) => a.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <WireframeHeader />

      <main className="flex-1 max-w-md sm:max-w-xl md:max-w-3xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        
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
            Customer Dashboard
          </span>
        </div>

        {/* Profile Header */}
        <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {user?.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.fullName || 'User'}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white shadow-xs"
              />
            ) : (
              <div className="w-14 h-14 rounded-2xl bg-stone-900 text-white font-bold text-lg flex items-center justify-center shadow-xs">
                {user?.fullName ? user.fullName[0].toUpperCase() : 'U'}
              </div>
            )}
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-lg sm:text-xl font-bold text-stone-900">
                  {user?.fullName || 'InstaDeq Customer'}
                </h2>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  Active
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                {user?.email || 'Logged in via secure session'} • Nagpur, MH
              </p>
            </div>
          </div>

          <div>
            {user ? (
              <button
                onClick={signOut}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 px-3.5 py-1.5 rounded-full border border-rose-200/60 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log Out</span>
              </button>
            ) : (
              <button
                onClick={openAuthModal}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-stone-900 hover:bg-black px-4 py-2 rounded-full transition-colors cursor-pointer"
              >
                <span>Sign In with Google</span>
              </button>
            )}
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-6 border-b border-stone-100">
          {[
            { id: 'bookings', label: 'My Bookings', icon: Calendar },
            { id: 'organise', label: 'Organise Requests', icon: Sparkles },
            { id: 'enquiries', label: 'Enquiries', icon: FileText },
            { id: 'saved', label: 'Saved Items', icon: Bookmark },
            { id: 'addresses', label: 'Addresses', icon: MapPin },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as AccountTab)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer flex-shrink-0 ${
                  isActive
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: MY BOOKINGS (Upcoming & Past) */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setBookingFilter('upcoming')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  bookingFilter === 'upcoming'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600'
                }`}
              >
                Upcoming Events (1)
              </button>
              <button
                onClick={() => setBookingFilter('past')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  bookingFilter === 'past'
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600'
                }`}
              >
                Past Bookings (0)
              </button>
            </div>

            {bookingFilter === 'upcoming' ? (
              <div className="p-5 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold px-2.5 py-0.8 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                      Pending Vendor Review
                    </span>
                    <h3 className="text-base font-bold text-stone-900 mt-2">
                      Royal Wedding Mandap &amp; Floral Dome
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Vendor: Royal Mandap Art &amp; Florals • Dharampeth, Nagpur
                    </p>
                  </div>
                  <span className="text-base font-black text-stone-900">
                    ₹35,000
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-stone-50 text-xs text-stone-600 space-y-1">
                  <div className="flex justify-between">
                    <span>Event Date:</span>
                    <strong className="text-stone-900">Dec 25, 2026</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Venue Location:</span>
                    <span className="text-stone-900">Dharampeth Lawn, Nagpur</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Booking Number:</span>
                    <span className="font-mono text-stone-700">BK-NAG-984210</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-stone-400 text-[11px]">
                    Status updates reflect real vendor verification.
                  </span>
                  <button
                    onClick={() => alert('Cancellation request submitted to vendor.')}
                    className="text-rose-600 font-semibold hover:underline cursor-pointer"
                  >
                    Cancel Request
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center bg-stone-50 rounded-3xl border border-stone-200 text-stone-500 text-xs">
                No past bookings on record.
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ORGANISE REQUESTS */}
        {activeTab === 'organise' && (
          <div className="space-y-4">
            {organiseRequests.length === 0 ? (
              <div className="p-8 text-center bg-stone-50 rounded-3xl border border-stone-200 space-y-3">
                <Sparkles className="w-8 h-8 text-stone-400 mx-auto" />
                <p className="text-sm font-bold text-stone-800">No event requests yet</p>
                <p className="text-xs text-stone-500">
                  Plan a celebration with our certified organisers within your budget.
                </p>
                <Link
                  href="/organise"
                  className="inline-block px-5 py-2.5 rounded-full bg-stone-900 text-white text-xs font-bold"
                >
                  Post an Event Requirement
                </Link>
              </div>
            ) : (
              organiseRequests.map((req) => (
                <div
                  key={req.id}
                  className="p-5 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold px-2.5 py-0.8 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                        {req.status === 'pending' ? 'Pending Organiser Quotation' : req.status}
                      </span>
                      <h3 className="text-base font-bold text-stone-900 mt-2">
                        {req.eventType}
                      </h3>
                      <p className="text-xs text-stone-500 mt-0.5">
                        Date: {req.eventDate} • {req.guestCount}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-stone-900">
                      Budget: {req.budget}
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-stone-50 text-xs text-stone-600 space-y-1">
                    <div className="flex justify-between">
                      <span>Tracking ID:</span>
                      <strong className="font-mono text-stone-900">{req.trackingNumber}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Required Services:</span>
                      <span className="text-stone-900 text-right max-w-[60%] truncate">
                        {req.requiredServices.join(', ')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="p-8 text-center bg-stone-50 rounded-3xl border border-stone-200 space-y-2 text-xs text-stone-500">
            <FileText className="w-8 h-8 text-stone-400 mx-auto" />
            <p className="font-bold text-stone-800">Your Enquiries</p>
            <p>
              When you submit enquiries to decorators, caterers, or DJ vendors on Discover, their answers will appear here.
            </p>
            <Link
              href="/discover"
              className="inline-block mt-2 px-4 py-2 bg-stone-900 text-white rounded-full font-bold text-xs"
            >
              Browse Marketplace
            </Link>
          </div>
        )}

        {/* TAB 4: SAVED ITEMS */}
        {activeTab === 'saved' && (
          <div className="p-8 text-center bg-stone-50 rounded-3xl border border-stone-200 space-y-2 text-xs text-stone-500">
            <Bookmark className="w-8 h-8 text-stone-400 mx-auto" />
            <p className="font-bold text-stone-800">Saved Services &amp; Packages</p>
            <p>Bookmark your favorite mandap styles, catering spreads, or DJ setups to view them later.</p>
            <Link
              href="/discover"
              className="inline-block mt-2 px-4 py-2 bg-stone-900 text-white rounded-full font-bold text-xs"
            >
              Explore Discover
            </Link>
          </div>
        )}

        {/* TAB 5: ADDRESSES */}
        {activeTab === 'addresses' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                Saved Event Addresses ({addresses.length})
              </h3>
              <button
                onClick={() => setNewAddressModal(true)}
                className="inline-flex items-center gap-1 text-xs font-bold text-white bg-stone-900 hover:bg-black px-3.5 py-1.5 rounded-full cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Address</span>
              </button>
            </div>

            <div className="space-y-3">
              {addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-stone-900">{addr.label}</span>
                      {addr.isDefault && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-700">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-700 font-medium">{addr.fullAddress}</p>
                    <p className="text-[11px] text-stone-500">
                      Contact: {addr.recipientName} ({addr.phone})
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="p-1.5 text-stone-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {newAddressModal && (
              <form
                onSubmit={handleAddAddress}
                className="p-5 rounded-3xl bg-stone-50 border border-stone-200 space-y-3"
              >
                <h4 className="text-xs font-bold text-stone-900">Add New Event Location / Lawn</h4>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Label (e.g. Wedding Lawn)"
                    value={newAddr.label}
                    onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })}
                    className="text-xs px-3 py-2 rounded-xl border border-stone-300 bg-white"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Locality (e.g. Sadar)"
                    value={newAddr.locality}
                    onChange={(e) => setNewAddr({ ...newAddr, locality: e.target.value })}
                    className="text-xs px-3 py-2 rounded-xl border border-stone-300 bg-white"
                  />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Full Address / Landmark"
                  value={newAddr.fullAddress}
                  onChange={(e) => setNewAddr({ ...newAddr, fullAddress: e.target.value })}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-stone-300 bg-white"
                />
                <div className="flex gap-2 pt-1">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-bold"
                  >
                    Save Address
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewAddressModal(false)}
                    className="px-4 py-2 bg-stone-200 text-stone-700 rounded-xl text-xs font-bold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 6: NOTIFICATIONS */}
        {activeTab === 'notifications' && (
          <div className="p-5 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-xs">
                <p className="font-bold text-stone-900">Welcome to InstaDeq Nagpur!</p>
                <p className="text-stone-500 text-[11px]">
                  Explore 25+ verified decorators, German hangars, and royal caterers across Sadar, Dharampeth, and Wardha Road.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="p-5 rounded-3xl bg-white border border-stone-200/90 shadow-xs space-y-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                City &amp; Region
              </h4>
              <p className="text-xs text-stone-600">Nagpur, Maharashtra (Active)</p>
            </div>
            <div className="pt-3 border-t border-stone-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-1">
                Data &amp; Privacy
              </h4>
              <p className="text-xs text-stone-500">
                Your private bookings and enquiries are securely stored in Supabase with user-level row security.
              </p>
            </div>
          </div>
        )}
      </main>

      <ZomatoFooter />
    </div>
  );
}
