'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserLocation } from '../types/location';
import { reverseGeocodeCoordinates } from './geocoding';

interface LocationContextType {
  location: UserLocation | null;
  isLocating: boolean;
  locationError: string | null;
  isSelectorOpen: boolean;
  openSelector: () => void;
  closeSelector: () => void;
  setLocation: (loc: UserLocation) => void;
  requestGpsLocation: () => Promise<boolean>;
  clearLocation: () => void;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

const STORAGE_KEY = 'instadeq_user_location';

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocationState] = useState<UserLocation | null>(null);
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isSelectorOpen, setIsSelectorOpen] = useState<boolean>(false);

  const setLocation = useCallback((newLoc: UserLocation) => {
    setLocationState(newLoc);
    setLocationError(null);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newLoc));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const clearLocation = useCallback(() => {
    setLocationState(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const requestGpsLocation = useCallback(async (): Promise<boolean> => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return false;
    }

    setIsLocating(true);
    setLocationError(null);

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const detected = await reverseGeocodeCoordinates(latitude, longitude);
            setLocation(detected);
            setIsLocating(false);
            resolve(true);
          } catch (err: any) {
            console.error('GPS reverse-geocode failure:', err);
            setLocationError(
              err.message || 'Could not resolve address from GPS coordinates. Please select your area manually.'
            );
            setIsLocating(false);
            resolve(false);
          }
        },
        (error) => {
          setIsLocating(false);
          switch (error.code) {
            case error.PERMISSION_DENIED:
              setLocationError(
                'Location permission was denied. Please allow location access in your browser or search your locality manually.'
              );
              break;
            case error.POSITION_UNAVAILABLE:
              setLocationError('GPS position is currently unavailable from your device.');
              break;
            case error.TIMEOUT:
              setLocationError('GPS location request timed out. Please try again or select manually.');
              break;
            default:
              setLocationError('An unexpected error occurred while detecting GPS location.');
          }
          resolve(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 12000,
          maximumAge: 0,
        }
      );
    });
  }, [setLocation]);

  // Auto-detect GPS location once user opens the app
  useEffect(() => {
    let hasSavedLocation = false;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.locality && parsed?.formattedAddress) {
          const locLower = parsed.locality.toLowerCase().trim();
          // Never lock into generic 'nagpur' only from cache; re-detect exact area
          if (locLower !== 'nagpur' && locLower !== 'nagpur city' && locLower !== 'current location') {
            setLocationState(parsed);
            hasSavedLocation = true;
          }
        }
      }
    } catch {
      // Ignore storage errors
    }

    // Automatically trigger GPS detection if browser supports it
    if (typeof window !== 'undefined' && navigator.geolocation) {
      if (!hasSavedLocation) {
        requestGpsLocation();
      }
    }
  }, [requestGpsLocation]);

  return (
    <LocationContext.Provider
      value={{
        location,
        isLocating,
        locationError,
        isSelectorOpen,
        openSelector: () => setIsSelectorOpen(true),
        closeSelector: () => setIsSelectorOpen(false),
        setLocation,
        requestGpsLocation,
        clearLocation,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}
