import { getEventArchetype, EventArchetype } from './occasionsData';

export interface AITextGenerationParams {
  occasion: string;
  archetype?: EventArchetype;
  guestCount?: string;
  locality?: string;
  venueStatus?: 'have_venue' | 'need_venue';
  userPrompt?: string;
}

export function generateAITextPlan({
  occasion,
  archetype,
  guestCount = '20 - 30 guests',
  locality = 'Nagpur',
  venueStatus = 'have_venue',
  userPrompt = '',
}: AITextGenerationParams): string {
  const detectedArchetype = archetype || getEventArchetype(occasion);
  const prompt = (userPrompt || '').toLowerCase();

  // Intent analysis from user prompt
  const noFood = prompt.includes('no food') || prompt.includes('without food') || prompt.includes('no cater') || prompt.includes('only decor') && !prompt.includes('food');
  const noSound = prompt.includes('no sound') || prompt.includes('no dj') || prompt.includes('no music');
  const noDecor = prompt.includes('no decor') || prompt.includes('only food') || prompt.includes('only cater');
  const isPureVeg = prompt.includes('veg') || prompt.includes('jain') || detectedArchetype === 'pooja';
  const isJain = prompt.includes('jain');
  const isBudget = prompt.includes('budget') || prompt.includes('cheap') || prompt.includes('under') || prompt.includes('basic') || prompt.includes('essential');
  const isLuxury = prompt.includes('luxury') || prompt.includes('grand') || prompt.includes('vip') || prompt.includes('premium');
  const wantsChaat = prompt.includes('chaat') || prompt.includes('pani puri');
  const wantsBouncers = prompt.includes('bouncer') || prompt.includes('security');
  const bouncersText = prompt.includes('4 bouncer') ? '4 bouncers' : promptIncludeBouncerCount(prompt) || (wantsBouncers ? '2 bouncers' : '');
  const wantsDJ = prompt.includes('dj') || prompt.includes('party music') || detectedArchetype === 'house_party' || detectedArchetype === 'wedding';
  const wantsDrone = prompt.includes('drone') || prompt.includes('video') || prompt.includes('photo');

  const bullets: string[] = [];

  // 1. Venue bullet if assistance needed
  if (venueStatus === 'need_venue') {
    bullets.push(`• Venue: Organiser to arrange verified banquet hall or lawn in ${locality} for ${guestCount}`);
  }

  // 2. Setup & Decor bullet
  if (!noDecor) {
    let decor = '';
    switch (detectedArchetype) {
      case 'corporate':
        decor = isLuxury
          ? '16x9ft P3 HD LED wall, stage truss with wash lights & 3D logo backdrop'
          : 'HD LED display backdrop, speaker podium with mics & branded stage banner';
        break;
      case 'house_party':
        decor = isLuxury
          ? 'Bistro fairy light canopy, custom neon party sign & velvet chillout lounge'
          : 'Warm bistro fairy lights, neon party backdrop & cocktail high tables';
        break;
      case 'pooja':
        decor = 'Fresh marigold & rose altar, brass Samai lamps, doorway toran & flower rangoli';
        break;
      case 'birthday':
        decor = isLuxury
          ? 'Organic pastel balloon arch, 3D theme backdrop, neon signage & cake plinth'
          : 'Balloon arch backdrop, "Happy Birthday" LED neon sign & decorative cake table';
        break;
      case 'wedding':
        decor = isLuxury
          ? 'Grand royal floral mandap, 60ft chandelier entrance tunnel & designer stage'
          : 'Traditional floral mandap with fresh marigolds, fairy lights & elevated couple stage';
        break;
      case 'baby_family':
        decor = 'Pastel floral backdrop with baby monogram, balloon garland & decorated cradle swing';
        break;
      default:
        decor = 'Stage backdrop with theme floral accents & entrance welcome arch';
        break;
    }
    bullets.push(`• Decor: ${decor}`);
  }

  // 3. Seating & Furniture bullet
  let seating = '';
  switch (detectedArchetype) {
    case 'corporate':
      seating = `Classroom / theater cushioned banquet seating for ${guestCount}`;
      break;
    case 'house_party':
      seating = `3 cocktail high tables & comfortable floor pouf seating for ${guestCount}`;
      break;
    case 'pooja':
      seating = `White gaddi floor mattresses with wooden chowkis (paats) for ${guestCount}`;
      break;
    default:
      seating = `Comfortable banquet chairs & dining layout arranged for ${guestCount}`;
      break;
  }
  bullets.push(`• Seating: ${seating}`);

  // 4. Food & Catering bullet
  if (!noFood) {
    let food = '';
    if (isJain) {
      food = '100% Pure Jain satvik feast (no onion/garlic/root veg) with sweets';
    } else if (detectedArchetype === 'pooja') {
      food = 'Traditional Satvik pure-veg prasad feast (Puran Poli, Shira, Puri & Sweets)';
    } else if (detectedArchetype === 'corporate') {
      food = isLuxury
        ? '5-star multi-cuisine executive lunch buffet & continuous espresso tea bar'
        : 'Working executive lunch buffet (paneer, dal, rotis, dessert) & high-tea snacks';
    } else if (detectedArchetype === 'birthday') {
      food = wantsChaat
        ? 'Live Delhi Chaat counter (Pani Puri, Sev Puri) + party snacks & dinner buffet'
        : 'Kids party finger snacks, live pizza/pasta station & family dinner buffet';
    } else if (detectedArchetype === 'house_party') {
      food = isPureVeg
        ? 'Live Tandoor/BBQ paneer tikka & crispy corn skewers + midnight biryani dinner'
        : 'Live Tandoor/BBQ grill starters + dinner buffet (biryani, curries & breads)';
    } else if (detectedArchetype === 'wedding') {
      food = isPureVeg
        ? 'Grand royal pure-veg feast with 6 starters, live chaat & dessert counter'
        : 'Royal Indian feast (dum biryani, kebabs, curries, live chaat & dessert bar)';
    } else {
      food = isPureVeg
        ? 'Pure vegetarian celebratory multi-course dinner buffet & welcome drinks'
        : 'Multi-cuisine dinner buffet with starters, main course & desserts';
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
        sound = 'Speech audio system with 2 collar mics, podium gooseneck & sound technician';
        break;
      case 'pooja':
        sound = 'Soft distributed audio with wireless collar mic for Panditji & devotional tracks';
        break;
      case 'house_party':
        sound = '2000W high-bass bluetooth sound tower with sound-synced RGB party lights';
        break;
      case 'birthday':
        sound = 'Sound system with wireless mic for party host/games & cake bubble machine';
        break;
      case 'wedding':
        sound = 'Concert JBL line-array sound, party DJ console & 8 intelligent moving head lights';
        break;
      default:
        sound = 'PA sound system with 2 wireless microphones & warm ambient venue lighting';
        break;
    }
    bullets.push(`• Sound: ${sound}`);
  }

  // 6. Staffing, Security & Media bullet
  let staffParts: string[] = [];
  if (bouncersText) {
    staffParts.push(bouncersText + ' for entry security');
  } else if (detectedArchetype === 'house_party' || detectedArchetype === 'wedding') {
    staffParts.push('2 security bouncers at entry');
  }

  if (wantsDrone) {
    staffParts.push('4K drone & candid event photographer');
  } else if (detectedArchetype === 'birthday' || detectedArchetype === 'corporate') {
    staffParts.push('1 candid event photographer');
  }

  if (detectedArchetype === 'house_party') {
    staffParts.push('1 mixologist bartender & post-party cleanup crew');
  } else if (detectedArchetype === 'pooja') {
    staffParts.push('1 on-site helper for puja samagri management');
  } else if (detectedArchetype === 'wedding') {
    staffParts.push('Event coordinator & cleanup staff');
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
