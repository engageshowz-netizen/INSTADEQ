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

    // Check if an external LLM / Gemini API Key is available in the environment
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    if (apiKey) {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: `You are InstaDeq's expert event planning AI agent for Nagpur, Maharashtra.
Task: Create an ultra-short, concise 4 to 6 bullet point setup checklist tailored to the client's occasion, guest scale, venue, and custom requests.

Occasion: ${occasion}
Guest Scale: ${guestCount || '20 - 30 guests'}
Locality: ${locality || 'Nagpur'}
Venue: ${venueStatus === 'need_venue' ? 'Client needs a venue in Nagpur' : 'Client has venue'}
Client Custom Adjustments: ${userPrompt || 'None'}

STRICT RULES:
1. Exactly 4 to 6 short, punchy bullet points.
2. Format:
• Decor: [short description]
• Seating: [short description]
• Food: [short description]
• Sound: [short description]
• Staff: [short description]
3. If the user said 'no food' or 'only decor and sound', omit the food line completely.
4. If the user asked for specific items (e.g. '2 bouncers', 'pure veg', 'live chaat'), include them.
5. NO headings, NO title, NO markdown bolding (**), NO conversational intros or outros. Output ONLY the short bullet lines.`
                    }
                  ]
                }
              ],
              generationConfig: {
                temperature: 0.3,
                maxOutputTokens: 250,
              }
            })
          }
        );

        if (geminiRes.ok) {
          const geminiData = await geminiRes.json();
          const candidateText = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
          if (candidateText && candidateText.trim().length > 10) {
            return NextResponse.json({
              success: true,
              textPlan: candidateText.trim(),
              occasion,
              guestCount,
              agent: 'gemini-1.5-flash',
            });
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini call failed, falling back to local trained agent:', geminiErr);
      }
    }

    // Trained local agent fallback (fast, deterministic, high quality, 4-6 lines)
    const textPlan = generateAITextPlan({
      occasion,
      guestCount: guestCount || '20 - 30 guests',
      locality: locality || 'Nagpur',
      venueStatus: venueStatus || 'have_venue',
      userPrompt: userPrompt || '',
    });

    return NextResponse.json({
      success: true,
      textPlan,
      occasion,
      guestCount,
      agent: 'instadeq-trained-agent',
    });
  } catch (err: any) {
    console.error('AI Curate error:', err);
    return NextResponse.json(
      { success: false, error: err.message || 'Failed to curate AI plan' },
      { status: 500 }
    );
  }
}
