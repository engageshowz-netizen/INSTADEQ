import { NextResponse } from 'next/server';
import { generateAITextPlan } from '@/lib/data/aiTextCurator';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      occasion,
      guestCount,
      locality,
      venueStatus,
      userPrompt,
      chatHistory,
      customApiKey,
      language = 'en',
    } = body;

    if (!occasion) {
      return NextResponse.json(
        { success: false, error: 'Occasion is required' },
        { status: 400 }
      );
    }

    const isHinglish = language === 'hinglish' || language === 'hi';

    // Check for API key (Client provided or Server Environment)
    const geminiKey =
      customApiKey ||
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY;

    const groqKey = process.env.GROQ_API_KEY;

    // 1. If Gemini API key is available, call real Google Gemini
    if (geminiKey) {
      try {
        const systemPrompt = `You are InstaDeq's event planning assistant in Nagpur, Maharashtra.
Talk in very simple, normal everyday language. Do NOT use hard or fancy English words (no "bespoke", "curated", "gastronomic", "intimate vibe", "multicuisine", "complement", "truss", "line-array", etc.). Keep it completely simple and natural.

Current Client Specifications:
- Occasion: ${occasion}
- Guest Scale: ${guestCount || '20 - 30 guests'}
- Locality: ${locality || 'Nagpur'}
- Venue Status: ${venueStatus === 'need_venue' ? 'Need venue in Nagpur' : 'Have venue'}
- Language Mode: ${isHinglish ? 'Hinglish (Very simple, casual Hindi in English alphabet, e.g. "Theek hai bhai, pure veg khana aur 2 bouncers checklist me add kar diye hain.")' : 'Simple English (easy, normal words only)'}

Your Goal:
1. Provide a 1-sentence friendly reply in very simple language.
2. In the checklist description, write ONLY suitable and important things that the event actually needs. Keep each bullet short, clean, and direct:
[CHECKLIST]
• Decor: [only essential and suitable decor in simple words]
• Seating: [chairs/tables for ${guestCount}]
• Food: [simple food menu, or omit this line if client said 'no food' or 'khana nahi']
• Sound: [basic sound / mic / party music]
• Staff: [helpers / bouncers if requested]
[/CHECKLIST]

STRICT RULES:
- Use plain, normal everyday words. NO hard English.
- Only include suitable, important, and practical items.
- Keep each bullet point short (1 short line each).
- Exactly 4 to 6 bullet lines inside [CHECKLIST]...[/CHECKLIST].
- Each line starts with '• Category: '.
- ALWAYS understand both English, Hinglish (e.g. 'bhai 2 bouncer chahiye aur live chaat counter'), and Hindi prompts equally well.
- If client says 'no food' or 'khana nahi chahiye', omit the Food bullet.
- If client asks for specific items (e.g. 2 bouncers, pure veg, live chaat, under 25k), include them simply.
- Do NOT use emojis.`;

        const contents: any[] = [];
        
        // Include chat history if present
        if (Array.isArray(chatHistory) && chatHistory.length > 0) {
          for (const msg of chatHistory.slice(-6)) {
            contents.push({
              role: msg.role === 'user' ? 'user' : 'model',
              parts: [{ text: msg.content }],
            });
          }
        }

        const userMessage = userPrompt
          ? `Client Request: ${userPrompt}\nPlease formulate/update the checklist for ${occasion} (${guestCount}, ${venueStatus}) in ${isHinglish ? 'Hinglish' : 'English'}.`
          : `Please formulate the initial short setup checklist for ${occasion} (${guestCount}, ${venueStatus}) in ${isHinglish ? 'Hinglish' : 'English'}.`;

        contents.push({
          role: 'user',
          parts: [{ text: userMessage }],
        });

        let geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              systemInstruction: {
                parts: [{ text: systemPrompt }],
              },
              contents,
              generationConfig: {
                temperature: 0.3,
                maxOutputTokens: 400,
              },
            }),
          }
        );

        // Fallback to gemini-3.8-flash if 3.5 is busy
        if (!geminiRes.ok) {
          geminiRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${geminiKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                systemInstruction: {
                  parts: [{ text: systemPrompt }],
                },
                contents,
                generationConfig: {
                  temperature: 0.3,
                  maxOutputTokens: 400,
                },
              }),
            }
          );
        }

        if (geminiRes.ok) {
          const geminiData = await geminiRes.json();
          const rawReply = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || '';
          
          let botReply = '';
          let textPlan = '';

          if (rawReply.includes('[CHECKLIST]') && rawReply.includes('[/CHECKLIST]')) {
            const parts = rawReply.split('[CHECKLIST]');
            botReply = parts[0].replace('[REPLY]', '').replace('[/REPLY]', '').trim();
            textPlan = parts[1].split('[/CHECKLIST]')[0].trim();
          } else {
            // Fallback parsing if tags weren't followed strictly
            const lines = rawReply.split('\n');
            const bulletLines = lines.filter((l: string) => l.trim().startsWith('•') || l.trim().startsWith('-'));
            const textLines = lines.filter((l: string) => !l.trim().startsWith('•') && !l.trim().startsWith('-') && l.trim().length > 0);
            textPlan = bulletLines.join('\n');
            botReply = textLines.join(' ').replace('[REPLY]', '').replace('[/REPLY]', '').trim();
          }

          if (textPlan && textPlan.length > 15) {
            return NextResponse.json({
              success: true,
              botReply: botReply || `I've updated your setup checklist for ${occasion} below.`,
              textPlan,
              occasion,
              guestCount,
              agent: 'Google Gemini 3.5 Flash (Live Neural LLM)',
              isRealLLM: true,
            });
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini call error:', geminiErr);
      }
    }

    // 2. If Groq API key is available, call Groq (Llama 3.3 70B)
    if (groqKey) {
      try {
        const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${groqKey}`,
          },
          body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            messages: [
              {
                role: 'system',
                content: `You are InstaDeq's professional event planning AI in Nagpur. Generate an ultra-short 4 to 6 bullet checklist strictly in format:\n[CHECKLIST]\n• Decor: ...\n• Seating: ...\n• Food: ...\n• Sound: ...\n• Staff: ...\n[/CHECKLIST]`,
              },
              {
                role: 'user',
                content: `Occasion: ${occasion}, Guests: ${guestCount}, Venue: ${venueStatus}, Request: ${userPrompt || 'standard'}`,
              },
            ],
            temperature: 0.3,
            max_tokens: 300,
          }),
        });

        if (groqRes.ok) {
          const groqData = await groqRes.json();
          const content = groqData.choices?.[0]?.message?.content || '';
          if (content.includes('[CHECKLIST]')) {
            const plan = content.split('[CHECKLIST]')[1].split('[/CHECKLIST]')[0].trim();
            return NextResponse.json({
              success: true,
              botReply: `Generated custom requirements for ${occasion}.`,
              textPlan: plan,
              agent: 'Groq Llama 3.3 (Live LLM)',
              isRealLLM: true,
            });
          }
        }
      } catch (groqErr) {
        console.warn('Groq call error:', groqErr);
      }
    }

    // 3. High-Quality Deterministic Trained Agent Fallback
    const textPlan = generateAITextPlan({
      occasion,
      guestCount: guestCount || '20 - 30 guests',
      locality: locality || 'Nagpur',
      venueStatus: venueStatus || 'have_venue',
      userPrompt: userPrompt || '',
    });

    const friendlyReply = userPrompt
      ? (isHinglish
          ? `Samajh gaya! Aapki checklist ko "${userPrompt}" ke hisab se update kar diya hai.`
          : `Understood! I've updated your requirements checklist with "${userPrompt}" for ${occasion} (${guestCount}).`)
      : (isHinglish
          ? `Aapke ${occasion} (${guestCount}) ke liye 5-point setup plan niche taiyar hai.`
          : `I've prepared a shortlisted 5-point setup plan for your ${occasion} (${guestCount}) below.`);

    return NextResponse.json({
      success: true,
      botReply: friendlyReply,
      textPlan,
      occasion,
      guestCount,
      agent: 'InstaDeq Event Assistant',
      isRealLLM: false,
    });
  } catch (err: any) {
    console.error('AI Curate error:', err);
    return NextResponse.json(
      { success: false, error: err.message || 'Failed to curate AI plan' },
      { status: 500 }
    );
  }
}
