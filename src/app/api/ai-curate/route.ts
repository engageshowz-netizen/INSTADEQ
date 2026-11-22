import { NextResponse } from 'next/server';
import { generateAITextPlan } from '@/lib/data/aiTextCurator';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { occasion, guestCount, locality, venueStatus, userPrompt } = body;

    if (!occasion) {
      return NextResponse.json(
        { success: false, error: 'Occasion is required' },
        { status: 400 }
      );
    }

    const textPlan = generateAITextPlan({
      occasion,
      guestCount: guestCount || '50 - 150 guests',
      locality: locality || 'Nagpur',
      venueStatus: venueStatus || 'have_venue',
      userPrompt: userPrompt || '',
    });

    return NextResponse.json({
      success: true,
      textPlan,
      occasion,
      guestCount,
    });
  } catch (err: any) {
    console.error('AI Curate error:', err);
    return NextResponse.json(
      { success: false, error: err.message || 'Failed to curate AI plan' },
      { status: 500 }
    );
  }
}
