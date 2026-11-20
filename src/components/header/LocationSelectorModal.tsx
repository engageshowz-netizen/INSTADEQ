'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  Navigation,
  MapPin,
  Loader2,
  AlertCircle,
  Building2,
  Check,
  ChevronRight,
} from 'lucide-react';
import { useLocation } from '@/lib/location/locationContext';
import { NAGPUR_LOCALITIES, searchNagpurLocalities } from '@/lib/location/nagpurLocalities';
import { searchPlacesOnline } from '@/lib/location/geocoding';
import { UserLocation, NagpurLocalityItem } from '@/lib/types/location';

export default function LocationSelectorModal() {
  const {
    location,
    isLocating,
    locationError,
    isSelectorOpen,
    closeSelector,
    setLocation,
    requestGpsLocation,
  } = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [onlineResults, setOnlineResults] = useState<UserLocation[]>([]);
  const [isSearchingOnline, setIsSearchingOnline] = useState(false);
  const [localMatches, setLocalMatches] = useState<NagpurLocalityItem[]>(NAGPUR_LOCALITIES.slice(0, 10));

  // Search filtering
  useEffect(() => {
    if (!searchQuery.trim()) {
      setLocalMatches(NAGPUR_LOCALITIES.slice(0, 10));
      setOnlineResults([]);
      return;
    }

    // 1. Instant match against local Nagpur areas
    const matches = searchNagpurLocalities(searchQuery);
    setLocalMatches(matches);

    // 2. Query real server geocoding search for broader Indian addresses
    const timer = setTimeout(async () => {
      if (searchQuery.trim().length >= 2) {
        setIsSearchingOnline(true);
        const results = await searchPlacesOnline(searchQuery);
        setOnlineResults(results);
        setIsSearchingOnline(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  if (!isSelectorOpen) return null;

  const handleSelectNagpurLocality = (item: NagpurLocalityItem) => {
    const newLoc: UserLocation = {
      locality: item.name,
      city: 'Nagpur',
      state: 'Maharashtra',
      pincode: item.pincode,
      formattedAddress: `${item.name}, Nagpur, Maharashtra ${item.pincode}`,
      isCustomManual: true,
      detectedViaGps: false,
    };
    setLocation(newLoc);
    closeSelector();
  };

  const handleSelectOnlineLocation = (item: UserLocation) => {
    setLocation(item);
    closeSelector();
  };

  const handleDetectGps = async () => {
    const success = await requestGpsLocation();
    if (success) {
      closeSelector();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={closeSelector}
      />

      {/* Sheet / Modal Container */}
      <div className="relative w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl z-50 max-h-[90vh] flex flex-col overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="px-5 pt-5 pb-3 border-b border-stone-100 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-stone-900">Select Event Location</h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Choose where decorators and artists will set up your celebration
            </p>
          </div>
          <button
            onClick={closeSelector}
            className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-stone-100 bg-stone-50/50">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search area, landmark or pincode (e.g. Dharampeth, Besa)"
              className="w-full pl-10 pr-9 py-2.5 bg-white border border-stone-200 rounded-xl text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all shadow-xs"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1 p-4 space-y-4">
          {/* GPS Detection CTA */}
          <button
            onClick={handleDetectGps}
            disabled={isLocating}
            className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-brand-200 bg-brand-50/50 hover:bg-brand-50 transition-all text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              {isLocating ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Navigation className="w-5 h-5 fill-white" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-brand-700">
                  {isLocating ? 'Detecting device GPS coordinates...' : 'Use Current GPS Location'}
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 bg-brand-200/60 text-brand-800 rounded">
                  GPS
                </span>
              </div>
              <p className="text-xs text-stone-600 mt-0.5 truncate">
                {isLocating
                  ? 'Requesting browser GPS permission and reverse geocoding...'
                  : 'Requests real device coordinates & reverse geocodes locality'}
              </p>
            </div>
          </button>

          {/* Location Error Warning if Permission Denied or Failed */}
          {locationError && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Location Access Notice</p>
                <p className="mt-0.5 text-amber-800 leading-relaxed">{locationError}</p>
                <p className="mt-1 text-[11px] text-amber-700">
                  You can select your locality from the list below or search your address manually.
                </p>
              </div>
            </div>
          )}

          {/* Current Selected Location Indicator */}
          {location ? (
            <div className="bg-stone-50 rounded-2xl p-3 border border-stone-200/60 flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-stone-500 font-medium uppercase tracking-wider">
                    Currently Selected
                  </p>
                  <p className="text-sm font-bold text-stone-900 truncate">{location.formattedAddress}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-amber-50/50 rounded-2xl p-3 border border-amber-200/50 text-xs text-amber-800">
              No event location selected yet. Tap &quot;Use Current GPS Location&quot; above or pick an area below.
            </div>
          )}

          {/* Real Online Search Results */}
          {onlineResults.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Search Results ({onlineResults.length})
                </h4>
                {isSearchingOnline && <Loader2 className="w-3.5 h-3.5 animate-spin text-stone-400" />}
              </div>
              <div className="space-y-1.5">
                {onlineResults.map((item, idx) => (
                  <button
                    key={`${item.formattedAddress}-${idx}`}
                    onClick={() => handleSelectOnlineLocation(item)}
                    className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-stone-100 text-left transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MapPin className="w-4 h-4 text-stone-400 group-hover:text-brand-600 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-stone-900 truncate">{item.locality}</p>
                        <p className="text-xs text-stone-500 truncate">{item.formattedAddress}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-stone-300 group-hover:text-stone-600 flex-shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Popular Localities in Nagpur */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                <span>Nagpur Service Areas ({localMatches.length})</span>
              </h4>
              <span className="text-[11px] text-brand-600 font-medium">All Pin Codes Supported</span>
            </div>

            {localMatches.length === 0 ? (
              <p className="text-xs text-stone-500 py-3 text-center">
                No matching locality found in Nagpur. Searching all-India places above...
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {localMatches.map((item) => {
                  const isSelected =
                    location &&
                    location.locality.toLowerCase() === item.name.toLowerCase() &&
                    location.city.toLowerCase() === 'nagpur';

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectNagpurLocality(item)}
                      className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50/50 shadow-xs'
                          : 'border-stone-200/80 hover:border-stone-300 hover:bg-stone-50'
                      }`}
                    >
                      <MapPin
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          isSelected ? 'text-brand-600' : 'text-stone-400'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`text-sm font-semibold truncate ${
                              isSelected ? 'text-brand-900' : 'text-stone-900'
                            }`}
                          >
                            {item.name}
                          </span>
                          <span className="text-[10px] font-mono text-stone-400 flex-shrink-0">
                            {item.pincode}
                          </span>
                        </div>
                        {item.popularLandmark && (
                          <p className="text-[11px] text-stone-500 truncate mt-0.5">
                            {item.popularLandmark}
                          </p>
                        )}
                        <span className="inline-block mt-1 text-[9px] font-semibold text-stone-500 bg-stone-100 px-1.5 py-0.2 rounded">
                          {item.zone} Nagpur
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer info note */}
        <div className="p-3 bg-stone-50 border-t border-stone-100 text-center">
          <p className="text-[11px] text-stone-500">
            🚚 Event decorators & service crews travel directly to your venue or residence.
          </p>
        </div>
      </div>
    </div>
  );
}
