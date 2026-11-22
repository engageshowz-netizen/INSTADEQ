import { NextResponse } from 'next/server';
import { generateAITextPlan } from '@/lib/data/aiTextCurator';
import { buildMasterSystemPrompt } from '@/lib/data/eventIntelligence';
import { getEventArchetype } from '@/lib/data/occasionsData';

// Cache the fastest active working model in memory
let cachedWorkingModel = 'gemini-flash-lite-latest';

if (process.env.NODE_ENV === 'development') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      occasion,
      guestCount,
      locality = 'Nagpur',
      venueStatus = 'have_venue',
      userPrompt = '',
      chatHistory,
      customApiKey,
      language = 'en',
      currentQuotation = '',
      budget,
    } = body;

    const activeOccasion = occasion?.trim() || 'General Event Planning';
    const isHinglish = language === 'hinglish' || language === 'hi';

    // Check for API key (Client provided or Server Environment)
    const geminiKey =
      customApiKey ||
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY;

    // 1. If Gemini API key is available, call Google Gemini with fast candidate models
    if (geminiKey) {
      try {
        const systemPrompt = buildMasterSystemPrompt({
          occasion: activeOccasion,
          archetype: getEventArchetype(activeOccasion),
          guestCount: guestCount || '20 - 30 guests',
          locality: locality || 'Nagpur',
          venueStatus: venueStatus || 'have_venue',
          budget,
          language: isHinglish ? 'hinglish' : 'en',
          currentQuotation,
          userPrompt,
        });

        const contents: any[] = [];

        // Build clean alternating chat history (last 6 turns max for fast inference)
        if (Array.isArray(chatHistory) && chatHistory.length > 0) {
          let lastRole: string | null = null;
          for (const msg of chatHistory.slice(-6)) {
            const role = msg.role === 'user' ? 'user' : 'model';
            const text = (msg.content || '').trim();
            if (role !== lastRole && text.length > 0 && text !== userPrompt.trim()) {
              contents.push({
                role,
                parts: [{ text }],
              });
              lastRole = role;
            }
          }
        }

        // Gemini history must start with a user turn
        while (contents.length > 0 && contents[0].role === 'model') {
          contents.shift();
        }

        const userInstruction = userPrompt.trim()
          ? (currentQuotation && currentQuotation.trim().length > 15
              ? `Customer request: "${userPrompt.trim()}"\nApply this change to the CURRENT QUOTATION while preserving all other items.`
              : `Customer request: "${userPrompt.trim()}"\nFormulate the tailored setup checklist for ${activeOccasion} (${guestCount || '20-30 guests'}).`)
          : `Create the initial recommended setup checklist for ${activeOccasion} (${guestCount || '20-30 guests'}, ${venueStatus === 'need_venue' ? 'Needs venue in Nagpur' : 'Has venue in ' + locality}).`;

        if (contents.length > 0 && contents[contents.length - 1].role === 'user') {
          contents[contents.length - 1].parts[0].text += `\n(${userInstruction})`;
        } else {
          contents.push({
            role: 'user',
            parts: [{ text: userInstruction }],
          });
        }

        // Fast model list prioritizing high-availability, low-latency models
        const candidateModels = [
          cachedWorkingModel,
          'gemini-flash-lite-latest',
          'gemini-3.1-flash-lite',
          'gemini-3.5-flash-lite',
        ].filter((m, i, arr) => arr.indexOf(m) === i);

        let geminiRes: Response | null = null;

        for (const model of candidateModels) {
          try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 3500);

            geminiRes = await fetch(
              `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${geminiKey}`,
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                signal: controller.signal,
                body: JSON.stringify({
                  systemInstruction: {
                    parts: [{ text: systemPrompt }],
                  },
                  contents,
                  generationConfig: {
                    temperature: 0.3,
                    maxOutputTokens: 450,
                  },
                }),
              }
            );

            clearTimeout(timeoutId);

            if (geminiRes && geminiRes.ok) {
              cachedWorkingModel = model;
              break;
            }
          } catch {
            // Try next model quickly
          }
        }

        if (geminiRes && geminiRes.ok) {
          const geminiData = await geminiRes.json();
          const rawReply = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || '';

          let botReply = '';
          let textPlan = '';

          if (rawReply.includes('[CHECKLIST]') && rawReply.includes('[/CHECKLIST]')) {
            const parts = rawReply.split('[CHECKLIST]');
            const preChecklist = parts[0];
            textPlan = parts[1].split('[/CHECKLIST]')[0].trim();

            if (preChecklist.includes('[REPLY]') && preChecklist.includes('[/REPLY]')) {
              botReply = preChecklist.split('[REPLY]')[1].split('[/REPLY]')[0].trim();
            } else {
              botReply = preChecklist.replace(/\[\/?REPLY\]/g, '').trim();
            }
          } else {
            // Fallback line parsing
            const lines = rawReply.split('\n');
            const bulletLines = lines.filter((l: string) => l.trim().startsWith('•') || l.trim().startsWith('-'));
            const textLines = lines.filter((l: string) => !l.trim().startsWith('•') && !l.trim().startsWith('-') && l.trim().length > 0);
            textPlan = bulletLines.join('\n');
            botReply = textLines.join(' ').replace(/\[\/?REPLY\]/g, '').trim();
          }

          if (botReply || textPlan) {
            return NextResponse.json({
              success: true,
              botReply:
                botReply ||
                (isHinglish
                  ? `Aapke ${activeOccasion} ke liye checklist update kar di hai.`
                  : `Updated your setup checklist for ${activeOccasion}.`),
              textPlan: textPlan || '',
              occasion: activeOccasion,
              guestCount: guestCount || '20 - 30 guests',
              agent: `Google Gemini (${cachedWorkingModel})`,
              isRealLLM: true,
            });
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini call error:', geminiErr);
      }
    }

    // 2. High-Speed Deterministic Quotation Engine Fallback (< 5ms response time)
    const textPlan = generateAITextPlan({
      occasion: activeOccasion,
      archetype: getEventArchetype(activeOccasion),
      guestCount: guestCount || '20 - 30 guests',
      locality: locality || 'Nagpur',
      venueStatus: venueStatus || 'have_venue',
      userPrompt: userPrompt || '',
      currentQuotation,
      language: isHinglish ? 'hinglish' : 'en',
    });

    const friendlyReply = userPrompt
      ? (isHinglish
          ? `Theek hai, aapke request ke anusaar checklist update kar di hai.`
          : `Got it! Updated your checklist according to your request.`)
      : (isHinglish
          ? `${activeOccasion} (${guestCount || '20-30 guests'}) ke liye zaroori setup checklist ready hai.`
          : `I've prepared a shortlisted setup plan for your ${activeOccasion} below.`);

    return NextResponse.json({
      success: true,
      botReply: friendlyReply,
      textPlan,
      occasion: activeOccasion,
      guestCount: guestCount || '20 - 30 guests',
      agent: 'InstaDeq Event Assistant (Fast Fallback Engine)',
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
