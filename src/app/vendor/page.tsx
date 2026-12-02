'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import WireframeHeader from '@/components/header/WireframeHeader';
import ZomatoFooter from '@/components/footer/ZomatoFooter';
import BottomNav from '@/components/navigation/BottomNav';
import { Vendor } from '@/lib/data/marketplaceData';
import { OrganiseRequest } from '@/lib/db/dataStore';
import {
  ShieldCheck,
  Lock,
  PhoneCall,
  Calendar,
  Users,
  MapPin,
  IndianRupee,
  Send,
  LogOut,
  RefreshCw,
  CheckCircle2,
  Loader2,
  ArrowRight,
  Briefcase,
  Sparkles,
} from 'lucide-react';

export default function VendorPartnerPage() {
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  // Login Form State
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Leads Dashboard State
  const [leads, setLeads] = useState<OrganiseRequest[]>([]);
  const [isLoadingLeads, setIsLoadingLeads] = useState(false);
  const [filterTab, setFilterTab] = useState<'all' | 'pending' | 'quoted'>('all');

  // Quote Form per Lead
  const [quoteInputs, setQuoteInputs] = useState<
    Record<string, { budget: string; message: string; sending: boolean }>
  >({});

  // Restore session on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('instadeq_vendor_session');
      if (saved) {
        const parsed = JSON.parse(saved) as Vendor;
        if (parsed?.id) {
          setVendor(parsed);
          fetchLeads(parsed.id);
        }
      }
    } catch {}
    setIsCheckingSession(false);
  }, []);

  const fetchLeads = async (vendorId: string) => {
    setIsLoadingLeads(true);
    try {
      const res = await fetch(`/api/vendor/leads?vendorId=${encodeURIComponent(vendorId)}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.leads)) {
        setLeads(data.leads);
      } else if (res.status === 401) {
        // Session invalid
        handleLogout();
      }
    } catch (err) {
      console.error('Failed to fetch leads:', err);
    } finally {
      setIsLoadingLeads(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10 || !pin.trim()) {
      setLoginError('Please enter your registered 10-digit mobile number and 4-digit PIN.');
      return;
    }

    setIsLoggingIn(true);
    try {
      const res = await fetch('/api/vendor/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, pin: pin.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setLoginError(data.error || 'Login failed. Please verify your credentials.');
      } else {
        setVendor(data.vendor);
        try {
          localStorage.setItem('instadeq_vendor_session', JSON.stringify(data.vendor));
        } catch {}
        fetchLeads(data.vendor.id);
      }
    } catch (err: any) {
      setLoginError(err.message || 'Network error logging in.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setVendor(null);
    setLeads([]);
    try {
      localStorage.removeItem('instadeq_vendor_session');
    } catch {}
  };

  const handleSendQuote = async (leadId: string) => {
    if (!vendor) return;
    const input = quoteInputs[leadId];
    if (!input?.budget?.trim()) return;

    setQuoteInputs((prev) => ({
      ...prev,
      [leadId]: { ...prev[leadId], sending: true },
    }));

    try {
      const res = await fetch('/api/vendor/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId,
          vendorId: vendor.id,
          vendorName: vendor.businessName,
          proposedBudget: input.budget.trim(),
          message: input.message?.trim() || '',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setLeads((prev) =>
          prev.map((l) =>
            l.id === leadId
              ? {
                  ...l,
                  status: 'quoted',
                  quotes: data.lead?.quotes || [
                    ...(l.quotes || []),
                    {
                      organiserName: vendor.businessName,
                      proposedBudget: input.budget.trim(),
                      message: input.message?.trim() || 'Quote submitted.',
                      quotedAt: new Date().toISOString(),
                    },
                  ],
                }
              : l
          )
        );
        setQuoteInputs((prev) => ({
          ...prev,
          [leadId]: { budget: '', message: '', sending: false },
        }));
      }
    } catch (err) {
      console.error('Error sending quote:', err);
      setQuoteInputs((prev) => ({
        ...prev,
        [leadId]: { ...prev[leadId], sending: false },
      }));
    }
  };

  const filteredLeads = leads.filter((l) => {
    if (filterTab === 'pending') return l.status === 'pending';
    if (filterTab === 'quoted') return l.status === 'quoted';
    return true;
  });

  const pendingCount = leads.filter((l) => l.status === 'pending').length;
  const quotedCount = leads.filter((l) => l.status === 'quoted').length;

  return (
    <div
      className="min-h-screen flex flex-col bg-[#090205] text-white"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 90% 35% at 50% 0%, rgba(190, 12, 85, 0.22), transparent 65%)',
      }}
    >
      <WireframeHeader />

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8">
        {isCheckingSession ? (
          <div className="py-20 flex items-center justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-[#EE136B]" />
          </div>
        ) : !vendor ? (
          /* ================================================================
             STRICT VENDOR PARTNER LOGIN GATE
             ================================================================ */
          <div className="max-w-md mx-auto space-y-5 animate-fade-in">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#3D0720] via-[#1B0711] to-[#11040A] border border-[#EE136B]/30 text-center space-y-2 shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-[#EE136B]/20 border border-[#EE136B]/40 flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6 text-[#FF4F93]" />
              </div>
              <h1 className="text-xl font-bold text-white tracking-tight">
                InstaDeq Partner Login
              </h1>
              <p className="text-xs text-white/70">
                Sign in with your registered vendor phone &amp; Partner PIN to view live Nagpur event leads.
              </p>
            </div>

            <form
              onSubmit={handleLogin}
              className="p-5 sm:p-6 rounded-3xl bg-[#160810] border border-white/10 space-y-4 shadow-lg"
            >
              {loginError && (
                <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-200 text-xs font-medium">
                  {loginError}
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/70 mb-1.5">
                  Registered Mobile Number *
                </label>
                <div className="relative">
                  <PhoneCall className="w-4 h-4 text-[#EE136B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="e.g. 9823011221"
                    className="w-full text-sm pl-10 pr-4 py-3 rounded-xl border border-white/15 bg-[#11060C] text-white placeholder-white/35 focus:outline-none focus:border-[#EE136B] font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-white/70 mb-1.5">
                  Partner PIN *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#EE136B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    maxLength={6}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Enter 4-digit PIN (default: 1234)"
                    className="w-full text-sm pl-10 pr-4 py-3 rounded-xl border border-white/15 bg-[#11060C] text-white placeholder-white/35 focus:outline-none focus:border-[#EE136B] font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#F31670] to-[#C80D58] hover:brightness-110 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#EE136B]/25 transition-all cursor-pointer disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying Partner...</span>
                  </>
                ) : (
                  <>
                    <span>Login to View Event Leads</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setPhone('9823011221');
                    setPin('1234');
                  }}
                  className="text-[#FF4F93] hover:underline font-semibold cursor-pointer"
                >
                  Fill Demo Partner (9823011221 / 1234)
                </button>
                <Link href="/admin" className="text-white/55 hover:text-white underline">
                  New vendor? Onboard in Admin &rarr;
                </Link>
              </div>
            </form>
          </div>
        ) : (
          /* ================================================================
             AUTHENTICATED VENDOR PARTNER LEADS DASHBOARD
             ================================================================ */
          <div className="space-y-5 animate-fade-in">
            {/* Partner Profile Header */}
            <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#3D0720] via-[#1B0711] to-[#11040A] border border-[#EE136B]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EE136B]/20 text-[#FF4F93] border border-[#EE136B]/30">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Partner
                  </span>
                  <span className="text-[11px] text-white/60">{vendor.locality}, Nagpur</span>
                </div>
                <h1 className="text-lg sm:text-xl font-bold text-white">
                  {vendor.businessName}
                </h1>
                <p className="text-xs text-white/65">
                  Category: <strong className="text-white/90">{vendor.categoryTitle}</strong> • {vendor.phone}
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => fetchLeads(vendor.id)}
                  disabled={isLoadingLeads}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-white cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingLeads ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-xs font-semibold text-rose-200 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              <div className="p-3.5 rounded-2xl bg-[#160810] border border-white/10 text-center">
                <div className="text-lg sm:text-xl font-black text-white">{leads.length}</div>
                <div className="text-[10px] sm:text-[11px] text-white/55 font-medium mt-0.5">
                  Total Leads
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#160810] border border-[#EE136B]/30 text-center">
                <div className="text-lg sm:text-xl font-black text-[#FF4F93]">{pendingCount}</div>
                <div className="text-[10px] sm:text-[11px] text-white/55 font-medium mt-0.5">
                  New / Pending
                </div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#160810] border border-white/10 text-center">
                <div className="text-lg sm:text-xl font-black text-emerald-400">{quotedCount}</div>
                <div className="text-[10px] sm:text-[11px] text-white/55 font-medium mt-0.5">
                  Quoted
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2">
              {(['all', 'pending', 'quoted'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterTab(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all cursor-pointer ${
                    filterTab === tab
                      ? 'bg-[#EE136B] text-white shadow-sm'
                      : 'bg-[#160810] text-white/65 border border-white/10 hover:text-white'
                  }`}
                >
                  {tab === 'all' ? 'All Event Leads' : tab === 'pending' ? 'New Leads' : 'Quoted'}
                </button>
              ))}
            </div>

            {/* Event Leads List */}
            {filteredLeads.length === 0 ? (
              <div className="p-10 rounded-2xl bg-[#160810] border border-white/10 text-center space-y-2">
                <Briefcase className="w-8 h-8 text-white/30 mx-auto" />
                <p className="text-sm font-semibold text-white">No event leads in this filter</p>
                <p className="text-xs text-white/50">
                  New customer requests submitted on /organise or /discover appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLeads.map((lead) => {
                  const qState = quoteInputs[lead.id] || {
                    budget: '',
                    message: '',
                    sending: false,
                  };
                  const isQuoted = lead.status === 'quoted';

                  return (
                    <div
                      key={lead.id}
                      className="p-4 sm:p-5 rounded-2xl bg-[#160810] border border-white/10 space-y-3.5"
                    >
                      {/* Top Row: Occasion + Status */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-mono text-white/50">
                              {lead.trackingNumber}
                            </span>
                            <span
                              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                isQuoted
                                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                  : 'bg-[#EE136B]/20 text-[#FF4F93] border border-[#EE136B]/30'
                              }`}
                            >
                              {isQuoted ? 'Quoted' : 'New Lead'}
                            </span>
                          </div>
                          <h2 className="text-base sm:text-lg font-bold text-white mt-1">
                            {lead.eventType}
                          </h2>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <span className="text-[10px] text-white/45 block">Client Budget</span>
                          <span className="text-sm font-black text-[#FF4F93]">
                            {lead.budget}
                          </span>
                        </div>
                      </div>

                      {/* Specs Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-white/80 bg-[#11060C] p-3 rounded-xl border border-white/[0.06]">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#EE136B] flex-shrink-0" />
                          <span className="truncate">{lead.eventDate}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-[#EE136B] flex-shrink-0" />
                          <span className="truncate">{lead.guestCount}</span>
                        </div>
                        <div className="flex items-center gap-1.5 col-span-2 sm:col-span-1">
                          <MapPin className="w-3.5 h-3.5 text-[#EE136B] flex-shrink-0" />
                          <span className="truncate">{lead.locality}</span>
                        </div>
                      </div>

                      {/* Required Services */}
                      {lead.requiredServices && lead.requiredServices.length > 0 && (
                        <div className="space-y-1">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/50 flex items-center gap-1">
                            <Sparkles className="w-3 h-3 text-[#EE136B]" />
                            Required Services
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {lead.requiredServices.map((srv, idx) => (
                              <span
                                key={idx}
                                className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/85"
                              >
                                {srv}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {lead.eventDetails && (
                        <p className="text-xs text-white/60 leading-relaxed bg-[#11060C]/60 p-2.5 rounded-xl border border-white/[0.05]">
                          {lead.eventDetails}
                        </p>
                      )}

                      {/* Customer Contact Row */}
                      <div className="flex items-center justify-between pt-2 border-t border-white/10">
                        <div className="text-xs">
                          <span className="text-white/50">Client: </span>
                          <strong className="text-white">{lead.customerName}</strong>
                        </div>
                        {lead.customerPhone && (
                          <a
                            href={`tel:${lead.customerPhone}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
                          >
                            <PhoneCall className="w-3.5 h-3.5 text-[#EE136B]" />
                            <span>Call {lead.customerPhone}</span>
                          </a>
                        )}
                      </div>

                      {/* Existing Quotes */}
                      {lead.quotes && lead.quotes.length > 0 && (
                        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-300">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Quote Submitted ({lead.quotes[lead.quotes.length - 1].proposedBudget})</span>
                          </div>
                          <p className="text-[11px] text-white/75">
                            {lead.quotes[lead.quotes.length - 1].message}
                          </p>
                        </div>
                      )}

                      {/* Send Quote Form */}
                      <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row gap-2">
                        <div className="relative sm:w-36">
                          <IndianRupee className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={qState.budget}
                            onChange={(e) =>
                              setQuoteInputs((prev) => ({
                                ...prev,
                                [lead.id]: { ...qState, budget: e.target.value },
                              }))
                            }
                            placeholder="Your Quote ₹"
                            className="w-full text-xs pl-8 pr-3 py-2 rounded-xl border border-white/15 bg-[#11060C] text-white placeholder-white/35 focus:outline-none focus:border-[#EE136B]"
                          />
                        </div>
                        <input
                          type="text"
                          value={qState.message}
                          onChange={(e) =>
                            setQuoteInputs((prev) => ({
                              ...prev,
                              [lead.id]: { ...qState, message: e.target.value },
                            }))
                          }
                          placeholder="Short note to client (optional)..."
                          className="flex-1 text-xs px-3 py-2 rounded-xl border border-white/15 bg-[#11060C] text-white placeholder-white/35 focus:outline-none focus:border-[#EE136B]"
                        />
                        <button
                          type="button"
                          disabled={qState.sending || !qState.budget.trim()}
                          onClick={() => handleSendQuote(lead.id)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#EE136B] hover:bg-[#FF2A7D] text-white text-xs font-bold transition-all cursor-pointer disabled:opacity-40 flex-shrink-0"
                        >
                          {qState.sending ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Send className="w-3.5 h-3.5" />
                          )}
                          <span>Send Quote</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      <ZomatoFooter />
      <BottomNav />
    </div>
  );
}
