import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/dataStore';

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

    const leads = await dbRepository.getAllVendorLeadsAsync();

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

    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Lead not found.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, lead: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
