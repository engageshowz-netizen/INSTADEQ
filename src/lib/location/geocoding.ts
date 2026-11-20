import { UserLocation } from '../types/location';

/**
 * Reverse geocodes device GPS coordinates via our server-side API endpoint.
 * Returns the exact locality, city, state, pincode detected.
 * Never hardcodes or fabricates an address.
 */
export async function reverseGeocodeCoordinates(lat: number, lon: number): Promise<UserLocation> {
  const res = await fetch(`/api/geocode/reverse?lat=${lat}&lon=${lon}`);

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || `Reverse geocode failed with HTTP ${res.status}`);
  }

  const data = await res.json();
  if (!data.success || !data.location) {
    throw new Error(data.error || 'Failed to resolve location components from coordinates.');
  }

  return data.location;
}

/**
 * Searches places across India via our server-side API endpoint.
 * Returns real matching localities, cities, pincodes and coordinates.
 */
export async function searchPlacesOnline(query: string): Promise<UserLocation[]> {
  if (!query || query.trim().length < 2) return [];

  try {
    const q = encodeURIComponent(query.trim());
    const res = await fetch(`/api/geocode/search?q=${q}`);
    if (!res.ok) return [];

    const data = await res.json();
    return data.results || [];
  } catch (err) {
    console.error('Online place search error:', err);
    return [];
  }
}
