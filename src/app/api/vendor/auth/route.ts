import { NextResponse } from 'next/server';
import { dbRepository } from '@/lib/db/dataStore';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phone, pin } = body;

    const cleanPhone = (phone || '').replace(/\D/g, '');
    const cleanPin = (pin || '').replace(/\D/g, '');

    if (cleanPhone.length < 10 || cleanPin.length !== 5) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please enter your registered 10-digit mobile number and 5-digit Partner PIN.',
        },
        { status: 400 }
      );
    }

    const vendors = await dbRepository.getAllVendorsAsync();
    const matched = vendors.find((v) => v.phone.replace(/\D/g, '') === cleanPhone);

    if (!matched) {
      return NextResponse.json(
        {
          success: false,
          error: 'Mobile number is not registered. Please ask InstaDeq Admin to onboard your business first.',
        },
        { status: 401 }
      );
    }

    if (!matched.partnerPin || matched.partnerPin !== cleanPin) {
      return NextResponse.json(
        {
          success: false,
          error: 'Incorrect 5-digit Partner PIN. Please check the PIN set during Admin onboarding.',
        },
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
