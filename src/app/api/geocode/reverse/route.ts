import { NextResponse } from 'next/server';

interface LocalityCentroid {
  name: string;
  lat: number;
  lon: number;
  pincode: string;
}

const NAGPUR_CENTROIDS: LocalityCentroid[] = [
  { name: 'Sadar', lat: 21.1610, lon: 79.0838, pincode: '440001' },
  { name: 'Civil Lines', lat: 21.1520, lon: 79.0700, pincode: '440001' },
  { name: 'Dharampeth', lat: 21.1415, lon: 79.0600, pincode: '440010' },
  { name: 'Ramdaspeth', lat: 21.1350, lon: 79.0750, pincode: '440010' },
  { name: 'Shankar Nagar', lat: 21.1380, lon: 79.0550, pincode: '440010' },
  { name: 'Bajaj Nagar', lat: 21.1270, lon: 79.0620, pincode: '440010' },
  { name: 'Sitabuldi', lat: 21.1458, lon: 79.0882, pincode: '440012' },
  { name: 'Pratap Nagar', lat: 21.1150, lon: 79.0550, pincode: '440022' },
  { name: 'Laxmi Nagar', lat: 21.1220, lon: 79.0650, pincode: '440022' },
  { name: 'Trimurti Nagar', lat: 21.1100, lon: 79.0450, pincode: '440022' },
  { name: 'IT Park / Gayatri Nagar', lat: 21.1220, lon: 79.0500, pincode: '440022' },
  { name: 'Manish Nagar', lat: 21.0950, lon: 79.0750, pincode: '440015' },
  { name: 'Somalwada', lat: 21.0920, lon: 79.0680, pincode: '440015' },
  { name: 'Besa', lat: 21.0820, lon: 79.0950, pincode: '440037' },
  { name: 'Pipla', lat: 21.0780, lon: 79.1100, pincode: '440037' },
  { name: 'Khamla', lat: 21.1120, lon: 79.0680, pincode: '440025' },
  { name: 'Wardha Road', lat: 21.0900, lon: 79.0600, pincode: '440025' },
  { name: 'Nandanvan', lat: 21.1250, lon: 79.1200, pincode: '440009' },
  { name: 'Sakkardara', lat: 21.1180, lon: 79.1100, pincode: '440009' },
  { name: 'Ayodhya Nagar', lat: 21.1100, lon: 79.1180, pincode: '440024' },
  { name: 'Mahal', lat: 21.1420, lon: 79.1080, pincode: '440002' },
  { name: 'Gandhibagh', lat: 21.1550, lon: 79.1100, pincode: '440002' },
  { name: 'Jaripatka', lat: 21.1900, lon: 79.0900, pincode: '440014' },
  { name: 'Mankapur', lat: 21.1950, lon: 79.0750, pincode: '440030' },
  { name: 'Katol Road', lat: 21.1750, lon: 79.0450, pincode: '440013' },
  { name: 'Hingna Road', lat: 21.0950, lon: 79.0050, pincode: '440028' },
  { name: 'Manewada', lat: 21.0950, lon: 79.1000, pincode: '440027' },
  { name: 'Hudkeshwar', lat: 21.0850, lon: 79.1250, pincode: '440034' },
  { name: 'Pardi', lat: 21.1450, lon: 79.1550, pincode: '440035' },
];

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371.0;
  const dlat = ((lat2 - lat1) * Math.PI) / 180;
  const dlon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dlat / 2) * Math.sin(dlat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dlon / 2) *
      Math.sin(dlon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function findNearestNagpurLocality(lat: number, lon: number) {
  let closest: LocalityCentroid | null = null;
  let minDist = 999999;
  for (const item of NAGPUR_CENTROIDS) {
    const dist = haversineKm(lat, lon, item.lat, item.lon);
    if (dist < minDist) {
      minDist = dist;
      closest = item;
    }
  }
  return { closest, minDist };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get('lat');
  const lon = searchParams.get('lon');

  if (!lat || !lon) {
    return NextResponse.json(
      { success: false, error: 'Latitude and longitude parameters are required.' },
      { status: 400 }
    );
  }

  const latitude = parseFloat(lat);
  const longitude = parseFloat(lon);

  if (isNaN(latitude) || isNaN(longitude)) {
    return NextResponse.json(
      { success: false, error: 'Invalid latitude or longitude format.' },
      { status: 400 }
    );
  }

  try {
    const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1&zoom=18`;

    const res = await fetch(nominatimUrl, {
      headers: {
        'Accept-Language': 'en',
        'User-Agent': 'InstaDeq-Marketplace-Production/1.0 (contact@instadeq.com)',
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: `Reverse geocoding service returned status ${res.status}` },
        { status: 502 }
      );
    }

    const data = await res.json();
    const addr = data.address || {};

    // 1. Raw extraction from OpenStreetMap
    const rawCandidate =
      addr.suburb ||
      addr.neighbourhood ||
      addr.residential ||
      addr.quarter ||
      addr.subdistrict ||
      addr.city_district ||
      addr.road ||
      addr.hamlet ||
      '';

    const city =
      addr.city ||
      addr.town ||
      addr.municipality ||
      addr.village ||
      'Nagpur';

    const state = addr.state || 'Maharashtra';
    const rawPincode = addr.postcode || '';

    // Check if candidate is generic or equals city name
    const genericTokens = ['nagpur', 'nagpur city', 'nagpur urban taluka', 'nagpur rural taluka', 'current location', ''];
    const isGeneric = genericTokens.includes(rawCandidate.toLowerCase().trim());

    // 2. High-precision nearest centroid calculation
    const { closest, minDist } = findNearestNagpurLocality(latitude, longitude);

    let resolvedLocality = rawCandidate;
    let resolvedPincode = rawPincode;
    let resolvedCity = city;

    // If within Nagpur region (radius of 30km)
    if (minDist <= 30) {
      resolvedCity = 'Nagpur';
      // If Nominatim only returned generic "Nagpur City" or didn't provide a specific micro-area, use closest Nagpur locality
      if (isGeneric || minDist <= 2.5) {
        if (closest) {
          resolvedLocality = closest.name;
          if (!resolvedPincode) resolvedPincode = closest.pincode;
        }
      }
    } else {
      // Outside Nagpur: pick specific place or first token of display_name
      if (!resolvedLocality || isGeneric) {
        resolvedLocality = data.display_name?.split(',')[0]?.trim() || city;
      }
    }

    const cleanLocality = resolvedLocality || 'Sadar';
    const cleanCity = resolvedCity || 'Nagpur';

    const parts = [cleanLocality, cleanCity, state, resolvedPincode].filter(Boolean);
    const formattedAddress = parts.join(', ') || data.display_name || `${latitude}, ${longitude}`;

    return NextResponse.json({
      success: true,
      location: {
        locality: cleanLocality,
        city: cleanCity,
        state,
        pincode: resolvedPincode,
        country: addr.country || 'India',
        formattedAddress,
        latitude,
        longitude,
        detectedViaGps: true,
        isCustomManual: false,
      },
    });
  } catch (err: any) {
    console.error('Server reverse geocode error:', err);
    return NextResponse.json(
      { success: false, error: err.message || 'Failed to reverse geocode coordinates.' },
      { status: 500 }
    );
  }
}
