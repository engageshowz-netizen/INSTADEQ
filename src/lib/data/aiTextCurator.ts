import { getEventArchetype, EventArchetype } from './occasionsData';

export interface AITextGenerationParams {
  occasion: string;
  archetype?: EventArchetype;
  guestCount?: string;
  locality?: string;
  venueStatus?: 'have_venue' | 'need_venue';
  userPrompt?: string;
  currentQuotation?: string;
  language?: 'en' | 'hinglish';
}

export function generateAITextPlan({
  occasion,
  archetype,
  guestCount = '20 - 30 guests',
  locality = 'Nagpur',
  venueStatus = 'have_venue',
  userPrompt = '',
  currentQuotation = '',
  language = 'en',
}: AITextGenerationParams): string {
  const detectedArchetype = archetype || getEventArchetype(occasion);
  const prompt = (userPrompt || '').toLowerCase();

  // Intent analysis from user prompt
  const noFood =
    prompt.includes('no food') ||
    prompt.includes('without food') ||
    prompt.includes('no cater') ||
    prompt.includes('food nahi') ||
    prompt.includes('khana nahi') ||
    prompt.includes('khana hata') ||
    (prompt.includes('only decor') && !prompt.includes('food'));

  const noSound =
    prompt.includes('no sound') ||
    prompt.includes('no dj') ||
    prompt.includes('no music') ||
    prompt.includes('dj nahi') ||
    prompt.includes('sound nahi') ||
    prompt.includes('dj hata');

  const noDecor =
    prompt.includes('no decor') ||
    prompt.includes('decor nahi') ||
    prompt.includes('only food') ||
    prompt.includes('only cater');

  const isPureVeg =
    prompt.includes('veg') ||
    prompt.includes('jain') ||
    prompt.includes('shakahari') ||
    detectedArchetype === 'pooja';

  const isJain = prompt.includes('jain');
  const isBudget =
    prompt.includes('budget') ||
    prompt.includes('cheap') ||
    prompt.includes('under') ||
    prompt.includes('kam price') ||
    prompt.includes('sasta') ||
    prompt.includes('basic') ||
    prompt.includes('essential');

  const isLuxury =
    prompt.includes('luxury') ||
    prompt.includes('grand') ||
    prompt.includes('vip') ||
    prompt.includes('premium') ||
    prompt.includes('thoda premium');

  const wantsChaat =
    prompt.includes('chaat') ||
    prompt.includes('pani puri') ||
    prompt.includes('golgappe');

  const wantsBouncers =
    prompt.includes('bouncer') ||
    prompt.includes('security');

  const bouncersText = prompt.includes('4 bouncer')
    ? '4 bouncers'
    : promptIncludeBouncerCount(prompt) || (wantsBouncers ? '2 bouncers' : '');

  const wantsDJ =
    prompt.includes('dj') ||
    prompt.includes('party music') ||
    detectedArchetype === 'house_party' ||
    detectedArchetype === 'wedding';

  const wantsDrone =
    prompt.includes('drone') ||
    prompt.includes('video') ||
    prompt.includes('photo') ||
    prompt.includes('photographer');

  // =========================================================================
  // SURGICAL QUOTATION EDITING (When an existing quotation is provided)
  // =========================================================================
  if (currentQuotation && currentQuotation.trim().length > 15 && userPrompt.trim().length > 0) {
    const existingLines = currentQuotation
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.startsWith('•') || l.startsWith('-'));

    if (existingLines.length >= 2) {
      let updatedLines = [...existingLines];

      // 1. Remove Food
      if (noFood) {
        updatedLines = updatedLines.filter(
          (l) => !l.toLowerCase().includes('• food') && !l.toLowerCase().includes('• catering')
        );
      } else if (isPureVeg || wantsChaat) {
        let foundFood = false;
        updatedLines = updatedLines.map((l) => {
          if (l.toLowerCase().includes('• food') || l.toLowerCase().includes('• catering')) {
            foundFood = true;
            let foodText = l;
            if (isPureVeg && !foodText.toLowerCase().includes('pure veg') && !foodText.toLowerCase().includes('jain')) {
              foodText = foodText.replace(/• Food:\s*/i, '• Food: Pure veg ');
            }
            if (wantsChaat && !foodText.toLowerCase().includes('chaat')) {
              foodText += ' + Live Chaat counter';
            }
            return foodText;
          }
          return l;
        });
        if (!foundFood && (isPureVeg || wantsChaat)) {
          updatedLines.push(`• Food: Pure veg food with snacks${wantsChaat ? ' + Live Chaat counter' : ''}`);
        }
      }

      // 2. Remove / Update Sound
      if (noSound) {
        updatedLines = updatedLines.filter(
          (l) => !l.toLowerCase().includes('• sound') && !l.toLowerCase().includes('• dj')
        );
      } else if (prompt.includes('speaker') && !prompt.includes('dj')) {
        updatedLines = updatedLines.map((l) => {
          if (l.toLowerCase().includes('• sound')) {
            return '• Sound: Basic party speaker with wireless mic';
          }
          return l;
        });
      }

      // 3. Remove / Update Decor
      if (noDecor) {
        updatedLines = updatedLines.filter(
          (l) => !l.toLowerCase().includes('• decor') && !l.toLowerCase().includes('• setup')
        );
      } else if (isLuxury) {
        updatedLines = updatedLines.map((l) => {
          if (l.toLowerCase().includes('• decor')) {
            return `• Decor: Premium theme backdrop with elegant lighting and welcome arch`;
          }
          return l;
        });
      }

      // 4. Update Seating (e.g. chairs count)
      const chairMatch = prompt.match(/(\d+)\s*chairs?/i);
      if (chairMatch) {
        const chairCount = chairMatch[1];
        let foundSeating = false;
        updatedLines = updatedLines.map((l) => {
          if (l.toLowerCase().includes('• seating')) {
            foundSeating = true;
            return `• Seating: ${chairCount} comfortable chairs and tables`;
          }
          return l;
        });
        if (!foundSeating) {
          updatedLines.push(`• Seating: ${chairCount} chairs and tables`);
        }
      }

      // 5. Add / Update Staff & Security
      if (wantsBouncers || wantsDrone) {
        let foundStaff = false;
        updatedLines = updatedLines.map((l) => {
          if (l.toLowerCase().includes('• staff')) {
            foundStaff = true;
            let staffContent = l;
            if (wantsBouncers && !staffContent.toLowerCase().includes('bouncer')) {
              staffContent += `, ${bouncersText || '2 bouncers'}`;
            }
            if (wantsDrone && !staffContent.toLowerCase().includes('photographer')) {
              staffContent += ', 1 event photographer';
            }
            return staffContent;
          }
          return l;
        });
        if (!foundStaff) {
          const newStaff = [];
          if (wantsBouncers) newStaff.push(bouncersText || '2 bouncers');
          if (wantsDrone) newStaff.push('1 photographer');
          updatedLines.push(`• Staff: ${newStaff.join(', ')}`);
        }
      }

      return updatedLines.join('\n');
    }
  }

  // =========================================================================
  // INITIAL RECOMMENDED QUOTATION GENERATION
  // =========================================================================
  const bullets: string[] = [];

  // 1. Venue bullet if assistance needed
  if (venueStatus === 'need_venue') {
    bullets.push(`• Venue: Need lawn or hall in ${locality} for ${guestCount}`);
  }

  // 2. Setup & Decor bullet
  if (!noDecor) {
    let decor = '';
    switch (detectedArchetype) {
      case 'corporate':
        decor = 'Stage setup with LED screen, speaker podium, mic and welcome banner';
        break;
      case 'house_party':
        decor = 'Fairy lights, neon party sign and small photo backdrop';
        break;
      case 'pooja':
        decor = 'Flower decoration for mandir, marigold garlands, toran and rangoli';
        break;
      case 'birthday':
        decor = 'Balloon arch, Happy Birthday neon sign and cake table setup';
        break;
      case 'wedding':
        decor = 'Fresh flower mandap, stage setup and entrance flower arch';
        break;
      case 'baby_family':
        decor = 'Pastel balloon backdrop, cradle decor and name board';
        break;
      default:
        decor = 'Stage backdrop with simple flower/balloon decoration';
        break;
    }
    bullets.push(`• Decor: ${decor}`);
  }

  // 3. Seating & Furniture bullet
  let seating = '';
  switch (detectedArchetype) {
    case 'corporate':
      seating = `Chairs and tables arranged for ${guestCount}`;
      break;
    case 'house_party':
      seating = `Lounge seating and 2-3 high tables for ${guestCount}`;
      break;
    case 'pooja':
      seating = `Clean floor mats (gaddis) and low wooden stools (paats) for ${guestCount}`;
      break;
    default:
      seating = `Comfortable chairs and dining tables for ${guestCount}`;
      break;
  }
  bullets.push(`• Seating: ${seating}`);

  // 4. Food & Catering bullet
  if (!noFood) {
    let food = '';
    if (isJain) {
      food = 'Pure Jain food (no onion/garlic/root veg) with sweets';
    } else if (detectedArchetype === 'pooja') {
      food = 'Satvik pure-veg prasad meal (Puran Poli, Puri, Sabzi and Sweet)';
    } else if (detectedArchetype === 'corporate') {
      food = 'Lunch buffet (Paneer, Dal, Rotis, Rice, Dessert) + tea and coffee';
    } else if (detectedArchetype === 'birthday') {
      food = wantsChaat
        ? 'Live Chaat counter (Pani Puri) + party snacks and dinner'
        : 'Party snacks (pizza, fries) and dinner buffet';
    } else if (detectedArchetype === 'house_party') {
      food = isPureVeg
        ? 'Veg starters (Paneer Tikka, Crispy Corn) and dinner'
        : 'Starters (veg and non-veg) and dinner buffet with biryani';
    } else if (detectedArchetype === 'wedding') {
      food = isPureVeg
        ? 'Pure veg dinner feast with starters, live counters and sweets'
        : 'Wedding dinner feast (Starters, Main Course, Biryani, Desserts)';
    } else {
      food = isPureVeg
        ? 'Pure veg dinner buffet with welcome drinks'
        : 'Dinner buffet with starters, main course and sweets';
    }

    if (wantsChaat && !food.includes('Chaat')) {
      food += ' + Live Chaat counter';
    }
    bullets.push(`• Food: ${food}`);
  }

  // 5. Sound, DJ & Lighting bullet
  if (!noSound) {
    let sound = '';
    switch (detectedArchetype) {
      case 'corporate':
        sound = 'Sound system with 2 wireless mics and podium mic';
        break;
      case 'pooja':
        sound = 'Normal sound box with wireless collar mic for Panditji';
        break;
      case 'house_party':
        sound = 'Party sound box with party lights';
        break;
      case 'birthday':
        sound = 'Party speaker with wireless mic for games';
        break;
      case 'wedding':
        sound = 'DJ setup with sound system and dance floor lights';
        break;
      default:
        sound = 'Sound system with mic and warm lights';
        break;
    }
    bullets.push(`• Sound: ${sound}`);
  }

  // 6. Staffing, Security & Media bullet
  let staffParts: string[] = [];
  if (bouncersText) {
    staffParts.push(bouncersText);
  } else if (detectedArchetype === 'house_party' || detectedArchetype === 'wedding') {
    staffParts.push('2 security bouncers');
  }

  if (wantsDrone) {
    staffParts.push('1 photographer with drone');
  } else if (detectedArchetype === 'birthday' || detectedArchetype === 'corporate') {
    staffParts.push('1 photographer');
  }

  if (detectedArchetype === 'house_party') {
    staffParts.push('1 helper for food and cleaning');
  } else if (detectedArchetype === 'pooja') {
    staffParts.push('1 helper for pooja items');
  } else if (detectedArchetype === 'wedding') {
    staffParts.push('Event coordinator and helpers');
  }

  if (staffParts.length > 0) {
    bullets.push(`• Staff: ${staffParts.join(', ')}`);
  }

  return bullets.join('\n');
}

function promptIncludeBouncerCount(p: string): string | null {
  const match = p.match(/(\d+)\s*bouncers?/i);
  if (match) {
    return `${match[1]} bouncers`;
  }
  return null;
}
