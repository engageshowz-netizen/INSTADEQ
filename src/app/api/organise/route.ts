import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/dataStore';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || undefined;
    const phone = searchParams.get('phone') || undefined;

    const requests = dbRepository.getOrganiseRequests(userId, phone);
    return NextResponse.json({ success: true, requests });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      userId,
      customerName,
      customerPhone,
      customerEmail,
      eventType,
      eventDate,
      eventTime,
      guestCount,
      budget,
      locality,
      venueStatus,
      venueAddress,
      requiredServices,
      eventDetails,
      themePreference,
    } = body;

    if (!customerName || !customerPhone || !eventType || !eventDate || !budget) {
      return NextResponse.json(
        {
          success: false,
          error: 'Customer name, phone number, event type, date, and budget are required.',
        },
        { status: 400 }
      );
    }

    const cleanPhone = customerPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    const newRequest = await dbRepository.createOrganiseRequest({
      userId,
      customerName: customerName.trim(),
      customerPhone: cleanPhone,
      customerEmail: customerEmail ? customerEmail.trim() : undefined,
      eventType,
      eventDate,
      eventTime,
      guestCount: guestCount || '100-300',
      budget,
      locality: locality || 'Nagpur',
      venueStatus: venueStatus || 'have_venue',
      venueAddress: venueAddress ? venueAddress.trim() : undefined,
      requiredServices: requiredServices || [],
      eventDetails: eventDetails ? eventDetails.trim() : undefined,
      themePreference: themePreference ? themePreference.trim() : undefined,
    });

    return NextResponse.json({
      success: true,
      message: 'Organise event request submitted successfully to professional organizers.',
      request: newRequest,
    });
  } catch (err: any) {
    console.error('API organise error:', err);
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
