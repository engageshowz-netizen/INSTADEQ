import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/dataStore';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phone, pin } = body;

    const cleanPhone = (phone || '').replace(/\D/g, '');
    const cleanPin = (pin || '').trim();

    if (cleanPhone.length < 10 || !cleanPin) {
      return NextResponse.json(
        { success: false, error: 'Please enter your registered 10-digit mobile number and 4-digit PIN.' },
        { status: 400 }
      );
    }

    const vendors = await dbRepository.getAllVendorsAsync();
    const matched = vendors.find((v) => v.phone.replace(/\D/g, '') === cleanPhone);

    if (!matched) {
      return NextResponse.json(
        {
          success: false,
          error: 'No registered vendor found with this phone number. Please onboard via /admin first.',
        },
        { status: 401 }
      );
    }

    const expectedPin = matched.partnerPin || '1234';
    if (cleanPin !== expectedPin) {
      return NextResponse.json(
        { success: false, error: 'Incorrect Partner PIN. Please try again.' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      vendor: matched,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
