import { NextResponse } from 'next/server';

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
      next: { revalidate: 3600 }, // Cache coordinates reverse-geocode for 1 hour
    });

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: `Reverse geocoding service returned status ${res.status}` },
        { status: 502 }
      );
    }

    const data = await res.json();
    const addr = data.address || {};

    // Extract real address components directly from OpenStreetMap data
    const locality =
      addr.suburb ||
      addr.neighbourhood ||
      addr.residential ||
      addr.subdistrict ||
      addr.quarter ||
      addr.city_district ||
      addr.road ||
      addr.hamlet ||
      '';

    const city =
      addr.city ||
      addr.town ||
      addr.municipality ||
      addr.village ||
      addr.county ||
      '';

    const state = addr.state || '';
    const pincode = addr.postcode || '';
    const country = addr.country || 'India';

    const cleanLocality = locality || city || 'Current Location';
    const cleanCity = city || locality || '';

    const parts = [cleanLocality, cleanCity, state, pincode].filter(Boolean);
    const formattedAddress = parts.join(', ') || data.display_name || `${latitude}, ${longitude}`;

    return NextResponse.json({
      success: true,
      location: {
        locality: cleanLocality,
        city: cleanCity,
        state,
        pincode,
        country,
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
