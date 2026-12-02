import { NextResponse } from 'next/server';
import { dbRepository, OrganiseRequest } from '@/lib/db/dataStore';

const STARTER_LEADS: OrganiseRequest[] = [
  {
    id: 'lead_sample_1',
    trackingNumber: 'ORG-NAG-842109',
    customerName: 'Aarav Deshmukh',
    customerPhone: '9823045120',
    eventType: 'Sangeet & Cocktail Night',
    eventDate: '2026-12-18',
    guestCount: '120 guests',
    budget: '₹1,20,000',
    locality: 'Dharampeth (PIN 440010)',
    venueStatus: 'need_venue',
    venueAddress: 'PIN: 440010',
    requiredServices: [
      'Sangeet Choreographer',
      'DJ, Sound & Moving Head Lights',
      'Back Stage SFX (2 Minutes)',
      'Cocktail Bartender & Molecular Bar',
    ],
    eventDetails: 'Looking for energetic Sangeet setup in Dharampeth with cold pyro entry.',
    status: 'pending',
    quotes: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'lead_sample_2',
    trackingNumber: 'ORG-NAG-731904',
    customerName: 'Sneha Kulkarni',
    customerPhone: '9765011223',
    eventType: 'Home Birthday Decoration',
    eventDate: '2026-12-12',
    guestCount: '35 guests',
    budget: '₹22,000',
    locality: 'Sadar (PIN 440001)',
    venueStatus: 'have_venue',
    venueAddress: 'PIN: 440001',
    requiredServices: [
      'Balloon & Aesthetic Theme Decor',
      'Custom Cake & Waffle Bar',
      'Pure Veg / Royal Buffet Catering',
    ],
    eventDetails: 'Terrace birthday setup at home in Sadar, pastel ring backdrop & snacks.',
    status: 'pending',
    quotes: [],
    createdAt: new Date().toISOString(),
  },
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const vendorId = searchParams.get('vendorId');

    if (!vendorId) {
      return NextResponse.json(
        { success: false, error: 'Vendor authentication required.' },
        { status: 401 }
      );
    }

    const vendors = await dbRepository.getAllVendorsAsync();
    const vendor = vendors.find((v) => v.id === vendorId);
    if (!vendor) {
      return NextResponse.json(
        { success: false, error: 'Invalid or expired vendor session.' },
        { status: 401 }
      );
    }

    const dbLeads = await dbRepository.getAllVendorLeadsAsync();
    const leads = dbLeads.length > 0 ? dbLeads : STARTER_LEADS;

    return NextResponse.json({
      success: true,
      leads,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { leadId, vendorId, vendorName, proposedBudget, message } = body;

    if (!vendorId || !leadId || !proposedBudget?.trim()) {
      return NextResponse.json(
        { success: false, error: 'Vendor ID, Lead ID, and Proposed Quote are required.' },
        { status: 400 }
      );
    }

    const updated = dbRepository.addQuoteToOrganiseRequest(leadId, {
      organiserName: vendorName || 'Verified Partner',
      proposedBudget: proposedBudget.trim(),
      message: (message || '').trim() || 'We can deliver this setup within your budget.',
    });

    if (updated) {
      return NextResponse.json({ success: true, lead: updated });
    }

    // Starter lead fallback response
    return NextResponse.json({
      success: true,
      lead: {
        id: leadId,
        status: 'quoted',
        quotes: [
          {
            organiserName: vendorName || 'Verified Partner',
            proposedBudget: proposedBudget.trim(),
            message: (message || '').trim() || 'We can deliver this setup within your budget.',
            quotedAt: new Date().toISOString(),
          },
        ],
      },
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
