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
          ? `Client request / question: "${userPrompt.trim()}"
If this is a consultative question or request for advice, pricing, or recommendations: Answer thoroughly and warmly in [REPLY] with specific Nagpur rates and venues. Preserve the current checklist in [CHECKLIST].
If this asks to add, remove, or modify items: Confirm in [REPLY] and update [CHECKLIST] accordingly.`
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
          'gemini-3.1-flash-lite',
          'gemini-flash-lite-latest',
          'gemini-3.5-flash-lite',
        ].filter((m, i, arr) => arr.indexOf(m) === i);

        let geminiRes: Response | null = null;

        for (const model of candidateModels) {
          try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 7000);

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
                    temperature: 0.35,
                    maxOutputTokens: 1200,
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

          // If user asked a consultative question and textPlan is empty, preserve existing checklist
          if (!textPlan && currentQuotation && currentQuotation.trim().length > 15) {
            textPlan = currentQuotation.trim();
          }

          if (botReply || textPlan) {
            return NextResponse.json({
              success: true,
              botReply:
                botReply ||
                (isHinglish
                  ? `Aapke ${activeOccasion} ke liye checklist update kar di hai.`
                  : `Updated your setup checklist for ${activeOccasion}.`),
              textPlan: textPlan || currentQuotation || '',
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

    // 2. High-Speed Deterministic Quotation & Knowledge Engine Fallback (< 5ms response time)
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

    const pLower = (userPrompt || '').toLowerCase();
    let friendlyReply = '';

    if (pLower.includes('dj') || pLower.includes('sound') || pLower.includes('speaker') || pLower.includes('music')) {
      friendlyReply = isHinglish
        ? `Nagpur mein house party ke liye portable JBL sound setup ₹2,500–₹4,500 mein milta hai. Club/Party DJ with RGB lights ₹6,000–₹10,000, aur wedding sangeet heavy truss DJ setup ₹15,000–₹25,000 tak aata hai.`
        : `In Nagpur, a portable JBL sound setup for house parties costs ₹2,500–₹4,500. Pro DJ with lights is ₹6,000–₹10,000, while a wedding truss DJ setup with moving heads and subwoofers is ₹15,000–₹25,000.`;
    } else if (pLower.includes('cater') || pLower.includes('food') || pLower.includes('khana') || pLower.includes('plate') || pLower.includes('veg') || pLower.includes('saoji')) {
      friendlyReply = isHinglish
        ? `Nagpur mein standard veg buffet catering ₹350–₹550 per plate aati hai. Royal veg with live chaat/dosa counters ₹550–₹850 per plate, aur authentic Nagpur Saoji chicken/mutton buffet ₹600–₹1,100 per plate chalta hai.`
        : `In Nagpur, standard pure veg catering buffets range from ₹350–₹550 per plate. Royal veg with live counters is ₹550–₹850, and authentic Nagpur Saoji non-veg buffets range from ₹600–₹1,100 per plate.`;
    } else if (pLower.includes('venue') || pLower.includes('hall') || pLower.includes('lawn') || pLower.includes('hotel') || pLower.includes('dharampeth') || pLower.includes('wardha')) {
      friendlyReply = isHinglish
        ? `Dharampeth & Ramdaspeth mein Hotel Centre Point aur Chitnavis Centre best options hain. Wardha Road par Radisson Blu, Le Méridien aur Royal Palms lawn grand events ke liye top choices hain. Sadar mein Tuli Imperial aur Besa mein celebration lawns available hain.`
        : `In Dharampeth & Ramdaspeth, Hotel Centre Point and Chitnavis Centre are top choices. On Wardha Road, Radisson Blu, Le Méridien, and Royal Palms lawn are premier venues, while Tuli Imperial and Besa lawns are great options in Sadar and Besa.`;
    } else if (pLower.includes('decor') || pLower.includes('haldi') || pLower.includes('mandap') || pLower.includes('stage') || pLower.includes('balloon')) {
      friendlyReply = isHinglish
        ? `Birthday balloon ring backdrops Nagpur mein ₹2,500–₹6,000 mein setup hote hain. Haldi/Mehendi marigold floral & jhoola setup ₹5,000–₹16,000, aur grand wedding stage backdrops ₹25,000–₹70,000 tak aate hain.`
        : `Birthday balloon ring setups in Nagpur cost ₹2,500–₹6,000. Haldi floral marigold and jhoola setups cost ₹5,000–₹16,000, and wedding reception stage backdrops range from ₹25,000–₹70,000.`;
    } else if (pLower.includes('photo') || pLower.includes('drone') || pLower.includes('video') || pLower.includes('camera')) {
      friendlyReply = isHinglish
        ? `Nagpur mein single candid photographer ₹5,000–₹8,000 mein milta hai. Complete traditional + candid package ₹10,000–₹16,000, aur cinematic 4K video with drone aerial shots ₹25,000–₹55,000 hota hai.`
        : `In Nagpur, a single candid photographer costs ₹5,000–₹8,000. Full traditional and candid coverage is ₹10,000–₹16,000, and cinematic 4K video with drone coverage ranges from ₹25,000–₹55,000.`;
    } else if (pLower.includes('bouncer') || pLower.includes('security') || pLower.includes('staff')) {
      friendlyReply = isHinglish
        ? `Nagpur mein trained, uniformed bouncers ka rate ₹1,200 se ₹1,800 per person per shift hota hai. Catering helpers ₹600–₹900 per event aate hain.`
        : `In Nagpur, trained uniformed bouncers cost ₹1,200–₹1,800 per person per shift. Catering waitstaff and helpers cost ₹600–₹900 per event.`;
    } else if (userPrompt) {
      friendlyReply = isHinglish
        ? `Theek hai! Aapke request ke mutabiq checklist update kar di hai.`
        : `Got it! I've updated your checklist according to your request.`;
    } else {
      friendlyReply = isHinglish
        ? `${activeOccasion} (${guestCount || '20-30 guests'}) ke liye zaroori setup checklist ready hai.`
        : `I've prepared a shortlisted setup plan for your ${activeOccasion} below.`;
    }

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
