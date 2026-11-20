import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');

  if (!q || q.trim().length < 2) {
    return NextResponse.json({ success: true, results: [] });
  }

  const query = encodeURIComponent(q.trim());

  try {
    const url = `https://nominatim.openstreetmap.org/search?q=${query}&format=json&addressdetails=1&limit=8&countrycodes=in`;

    const res = await fetch(url, {
      headers: {
        'Accept-Language': 'en',
        'User-Agent': 'InstaDeq-Marketplace-Production/1.0 (contact@instadeq.com)',
      },
    });

    if (!res.ok) {
      return NextResponse.json(
        { success: false, error: `Search service returned HTTP ${res.status}` },
        { status: 502 }
      );
    }

    const data = await res.json();

    const results = (data || []).map((item: any) => {
      const addr = item.address || {};
      const locality =
        addr.suburb ||
        addr.neighbourhood ||
        addr.residential ||
        addr.subdistrict ||
        addr.quarter ||
        addr.city_district ||
        addr.road ||
        item.name ||
        '';

      const city =
        addr.city ||
        addr.town ||
        addr.municipality ||
        addr.village ||
        addr.county ||
        locality;

      const state = addr.state || '';
      const pincode = addr.postcode || '';
      const country = addr.country || 'India';

      const cleanLocality = locality || city || 'Area';
      const cleanCity = city || '';

      const parts = [cleanLocality, cleanCity, state, pincode].filter(Boolean);
      const formattedAddress = parts.join(', ') || item.display_name;

      return {
        locality: cleanLocality,
        city: cleanCity,
        state,
        pincode,
        country,
        formattedAddress,
        latitude: parseFloat(item.lat),
        longitude: parseFloat(item.lon),
        detectedViaGps: false,
        isCustomManual: true,
      };
    });

    return NextResponse.json({ success: true, results });
  } catch (err: any) {
    console.error('Server geocode search error:', err);
    return NextResponse.json(
      { success: false, error: err.message || 'Failed to search places.' },
      { status: 500 }
    );
  }
}
