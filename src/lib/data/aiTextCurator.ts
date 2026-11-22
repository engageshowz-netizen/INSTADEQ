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
  guestCount = '50 - 150 guests',
  locality = 'Nagpur',
  venueStatus = 'have_venue',
  userPrompt = '',
}: AITextGenerationParams): string {
  const detectedArchetype = archetype || getEventArchetype(occasion);
  const promptLower = (userPrompt || '').toLowerCase();

  const isPureVeg = promptLower.includes('veg') || promptLower.includes('jain') || detectedArchetype === 'pooja';
  const isJain = promptLower.includes('jain');
  const hasBouncers = promptLower.includes('bouncer') || promptLower.includes('security');
  const bouncerCount = promptLower.includes('4 bouncer') ? '4 bouncers' : promptLower.includes('2 bouncer') ? '2 bouncers' : hasBouncers ? '2 bouncers' : '';
  const isBudget = promptLower.includes('budget') || promptLower.includes('cheap') || promptLower.includes('essential');
  const isLuxury = promptLower.includes('luxury') || promptLower.includes('premium') || promptLower.includes('grand') || promptLower.includes('royal');
  const wantsDJ = promptLower.includes('dj') || promptLower.includes('sound') || promptLower.includes('music');
  const wantsChaat = promptLower.includes('chaat') || promptLower.includes('live counter');
  const wantsDrone = promptLower.includes('drone') || promptLower.includes('video') || promptLower.includes('photo');

  let setupDecor = '';
  let tentStructure = '';
  let catering = '';
  let soundStaff = '';
  let notes = '';

  switch (detectedArchetype) {
    case 'corporate':
      setupDecor = isLuxury
        ? `• 16x9 ft Seamless P3 HD LED Video Wall with stage trussing\n• 3D Acrylic corporate branded backdrop with illuminated company logo\n• Soft keylighting for speakers and executive dais setup\n• Professional registration counter with 2 branded display standees`
        : `• High-lumen HD projector screen or 12x8 ft LED display backdrop\n• Professional presentation podium with dual gooseneck microphones\n• Corporate branded stage banner and clean stage skirting\n• Entryway reception & registration desk setup`;

      tentStructure = isLuxury
        ? `• Cluster round table banquet seating with premium satin table runners\n• Front-row VIP cushioned executive armchairs\n• Dedicated media riser and live streaming technician booth`
        : `• Theater-style or classroom banquet chair seating for ${guestCount}\n• Wide central walking aisle and carpeted stage area\n• Dedicated side area for buffet networking and refreshments`;

      catering = isLuxury
        ? `• 5-Star Multi-Cuisine Executive Buffet (4 Starters, 6 Main Course, Artisan Breads, Live Teppanyaki Desserts)\n• Continuous espresso bar, premium tea lounge, and fresh fruit detox water\n• Strict corporate food hygiene standards with uniformed serving crew`
        : `• Executive Working Lunch Buffet (Paneer specialty, seasonal dal, rice, assorted rotis, dessert)\n• High-Tea Service: 2 hot savory snacks, fresh cookies, and continuous tea/coffee`;

      soundStaff = `• Line-array speech audio system with 2 wireless collar mics & 2 handheld cordless mics\n• Stage lighting with warm focus spotlights\n• Dedicated sound technician on-site throughout the event\n• ${hasBouncers ? (bouncerCount || '2 bouncers') + ' for access control & VIP security\n• ' : ''}Professional event photographer for keynote and candid delegate coverage`;

      notes = `• Setup to be fully tested and sound-checked 1.5 hours before delegate registration begins.\n• Backup generator power connection for uninterrupted AV presentation.`;
      break;

    case 'house_party':
      setupDecor = isLuxury
        ? `• Warm bistro string fairy lights with Edison vintage hanging bulbs\n• Custom illuminated neon photo sign ("Good Vibes Only") with faux ivy backdrop\n• 8 modern cocktail high-top tables with black stretch spandex covers\n• Luxury low-seating chillout lounge with velvet floor poufs and rugs`
        : `• Bistro fairy light canopy and warm ambient corner lamps\n• Custom party photo-op wall with party neon signage\n• 4 cocktail high-top bar tables with stretch covers\n• Cozy floor seating lounge with cushions and low table setup`;

      tentStructure = `• Terrace / garden weather-safe canopy covering for bar and dining area\n• Dedicated illuminated beverage & mixology bar counter\n• Central clear space reserved for dancefloor and mingling`;

      catering = isPureVeg || isJain
        ? `• Live Tandoori & BBQ Grill Station (${isJain ? 'Pure Jain paneer tikka, corn kebabs' : 'Paneer Tikka, Tandoori Mushrooms, Crispy Corn'})\n• 3 hot passed finger-food platters throughout the evening\n• Mixology Mocktail Bar with crushed ice, fresh mint, and craft syrups\n• Midnight Biryani & Dal Makhani dinner buffet with hot gulab jamun`
        : `• Live Charcoal BBQ & Tandoor Counter (Chicken Tikka, Mutton Seekh, Paneer Skewers)\n• Assorted finger-food snack platters with dipping sauces\n• Bartender cocktail & mocktail mixing station with glassware\n• Main course buffet: Biryani, Butter Chicken / Paneer Makhani, Breads, Dessert`;

      soundStaff = `• 2000W high-bass bluetooth sound tower system with deep bass subwoofer\n• Sound-activated RGB party wash lights and rotating mini strobe\n• 1 experienced flair bartender / mixologist for 4 hours\n• ${hasBouncers ? (bouncerCount || '2 bouncers') + ' at entry gate for guest verification\n• ' : ''}2 dedicated crew members for serving drinks and post-party trash cleanup`;

      notes = `• Setup to complete 1.5 hours prior to party start time.\n• Music volume calibrated to strictly comply with residential society norms after 10:00 PM.`;
      break;

    case 'pooja':
      setupDecor = isLuxury
        ? `• Grand traditional Vedic Mandap with fresh yellow & orange marigold curtains\n• Brass Samai floor lamps, hanging copper bells, and fresh floral doorway torans\n• Sacred Hawan Kund setup with pure copper brick base and fire safety floor mats\n• Elaborate colorful flower petal rangoli at main entrance`
        : `• Sacred wooden altar / mandap with fresh marigold and rose petal garland decor\n• Copper Hawan Kund with fire-resistant protective floor base\n• Traditional doorway mango leaf torans and welcome floral rangoli\n• Brass diyas, agarbatti stands, and puja thali setup`;

      tentStructure = `• White cushioned floor mattresses (Gaddi) with clean white cotton sheets\n• 4 low wooden chowkis (paats) for the family and Panditji\n• Clean carpet floor runners for seating\n• 15-20 banquet chairs with covers arranged for senior citizens`;

      catering = isJain
        ? `• 100% Pure Jain Satvik Prasad & Bhojan (No onion, no garlic, no root vegetables)\n• Traditional feast: Jain Shira/Halwa, Puri, Dal, Khichdi, and Sweets\n• Mineral water dispenser and masala chaas service`
        : `• Traditional Satvik Pure-Veg Bhojan (Prepared with pure ghee, no onion/garlic)\n• Authentic Maharashtrian / Vedic Prasad: Puran Poli, Shira, Kadhi, Puri, Chana Masala\n• Served in hygienic leaf plates or stainless steel thalis with sweets`;

      soundStaff = `• Crisp distributed public address speakers with collar mic for Panditji\n• Calibrated volume so Vedic mantras are clearly audible to all seated guests\n• Background instrumental Shehnai & Sitar playlist\n• 1 on-site helper for continuous samagri replenishment and water distribution`;

      notes = `• Complete mandap setup to be finalized before Brahmamuhurta / Auspicious Muhurat.\n• Clean footwear stand placed outside the sanctum area.`;
      break;

    case 'birthday':
      setupDecor = isLuxury
        ? `• 10x8 ft Grand 3D Theme Backdrop with organic balloon garland arches\n• Custom acrylic LED name cut-out & thematic character cut-outs\n• Cylindrical cake plinths with spotlight illumination\n• Welcome theme easel stand and matching entrance balloon arch`
        : `• Organic balloon arch backdrop in chosen color palette (pastels / metallics)\n• "Happy Birthday" LED neon sign and thematic foil banners\n• Decorative cake cutting table with satin cloth drape\n• Welcome entrance arch with balloon clusters`;

      tentStructure = `• Banquet seating chairs with ribbon ties for ${guestCount}\n• Dedicated central party zone for games, magic show, and dance\n• Reserved photo-op zone with professional softbox lighting`;

      catering = wantsChaat
        ? `• Live Delhi Chaat Counter (Pani Puri, Sev Puri, Dahi Bhalla)\n• Kids & family party snacks: Mini Pizzas, French Fries, Paneer Rolls\n• Refreshing welcome drinks: Fruit Punch and Mango Coolers\n• Dinner Buffet: Dum Biryani, Paneer Lababdar, Assorted Rotis, Ice Cream bar`
        : `• Kids party snacks: Smiley potatoes, mini spring rolls, cheese balls\n• Live popcorn and candy floss machine station\n• Welcome mocktails and fruit punch\n• Family dinner buffet with starter, 2 main dishes, biryani, and dessert`;

      soundStaff = `• DJ sound system with wireless microphone for party host / emcee\n• Colorful laser light effects and mini bubble machine for cake cutting\n• 1 energetic professional birthday host / game coordinator\n• 1 candid party photographer for 3 hours`;

      notes = `• Balloon styling and backdrop setup to finish 1 hour before party invitation time.\n• Cake cutting table placed under focused lighting for high-quality photos.`;
      break;

    case 'wedding':
      setupDecor = isLuxury
        ? `• Royal Wedding Mandap with imported hydrangeas, roses, and gold carved pillars\n• 60ft Grand illuminated entrance walkway with crystal chandeliers & fairylight tunnel\n• Elevated couple stage with royal sofa seating and floral wall backdrop\n• Photo-op selfie booth with vintage sofa and floral frame`
        : `• Traditional floral wedding mandap with fresh marigolds, roses, and fabric drapes\n• Entrance walkway arch with brass hanging diyas and flower torans\n• Elevated bride & groom stage with banquet sofa and decorative backdrop\n• Welcome entrance display board with floral garland border`;

      tentStructure = isLuxury
        ? `• Column-free German Hangar structure with air conditioning / mist cooling\n• Luxury ceiling drapery with multi-tier crystal chandeliers\n• 25 round banquet tables with satin covers, 200 cushioned Chiavari chairs\n• Elevated VIP dining lounge with dedicated buffet tables`
        : `• Water-resistant shamiana / marquee tent structure with pleated fabric ceiling\n• Banquet seating for ${guestCount} with linen-covered chairs and center walkway\n• Dedicated shaded dining zone with long buffet counter layout`;

      catering = isPureVeg
        ? `• Grand Pure-Veg Royal Feast (6 Starters, 2 Soups, Live Chaat Counter, 6 Main Courses, Assorted Indian Breads, Live Jalebi & Rabdi Station)\n• Welcome drink station with coconut water, thandai, and mocktails\n• 20 uniformed catering stewards with high-hygiene food handling`
        : `• Royal Indian Feast (Live Kebab Station, Mutton Dum Biryani, Butter Chicken, Paneer Tikka, Dal Makhani, Tandoori Breads)\n• Live chaat & dessert counter with kulfi, rasmalai, and hot gulab jamun\n• Welcome mocktail lounge and mineral water distribution`;

      soundStaff = `• JBL Concert sound system with digital mixing console\n• 8 moving-head intelligent stage lights and ambient LED par cans\n• Professional wedding DJ for Baarat, Sangeet & Reception dance\n• ${hasBouncers ? (bouncerCount || '4 bouncers') + ' for crowd control, stage security & parking management\n• ' : '2 security bouncers for guest entry & stage management\n• '}Cinematic wedding photographer and 4K videographer with drone coverage`;

      notes = `• Mandap and stage handover 3 hours before Muhurat time.\n• Standby 62.5 kVA soundproof generator backup on-site for continuous power.`;
      break;

    case 'baby_family':
      setupDecor = `• Elegant pastel floral backdrop with baby name signage / monogram\n• Organic balloon cloud arch with fairy light weaving\n• Decorated traditional wooden cradle / swing with fresh jasmine and rose garlands\n• Welcome signage on wooden artist easel with floral corner piece`;

      tentStructure = `• Comfortable cushioned seating for ${guestCount} with extra armchairs for elders\n• Shaded canopy setup with soft draped ivory curtains\n• Low stool / chauki for rituals and aashirwad ceremony`;

      catering = `• Traditional Maharashtrian / North Indian celebratory feast\n• Satvik vegetarian lunch: Dal, Paneer, Veg Biryani, Puri, Sweets (Kheer / Basundi)\n• Welcome refreshments: Aam Panna, Badam Milk, and hot tea/coffee`;

      soundStaff = `• Soft ambient sound setup playing soothing instrumental ragas and festive music\n• 1 wireless microphone for family announcements\n• 1 candid family photographer capturing traditional rituals`;

      notes = `• Special low-seating arrangements with back support for mother and elders.\n• Setup to be completed 1 hour prior to guest arrival.`;
      break;

    default: // General
      setupDecor = `• Stage backdrop with custom event branding / floral accents\n• Entrance welcome arch with ambient spotlighting\n• Clean registration or reception table with linen cover`;

      tentStructure = `• Shaded tent pavilion / hall seating for ${guestCount}\n• Banquet chairs arranged with center walking aisle\n• Dedicated food service and dining section`;

      catering = `• Multi-course buffet meal tailored to guest preferences (Veg & Non-Veg options)\n• Live refreshment station with tea, coffee, and welcome beverages\n• Bottled mineral water and hygiene-certified serving staff`;

      soundStaff = `• PA sound system with 2 wireless microphones\n• Ambient warm LED lighting across the venue\n• ${hasBouncers ? (bouncerCount || '2 bouncers') + ' for crowd safety\n• ' : ''}1 event coordinator on-site for logistics`;

      notes = `• Setup to be completed 1.5 hours prior to event start time.`;
      break;
  }

  // Handle specific user prompt injections seamlessly
  if (wantsChaat && !catering.includes('Chaat')) {
    catering += `\n• Live Delhi Chaat Counter (Pani Puri, Sev Puri, Dahi Bhalla)`;
  }
  if (wantsDJ && !soundStaff.includes('DJ')) {
    soundStaff = `• High-power sound system with live DJ and moving stage lights\n` + soundStaff;
  }
  if (wantsDrone && !soundStaff.includes('drone')) {
    soundStaff += `\n• 4K Drone aerial shoot and cinematic highlight reel`;
  }
  if (hasBouncers && !soundStaff.includes('bouncer')) {
    soundStaff += `\n• ${bouncerCount || '2 bouncers'} for guest safety and entry management`;
  }

  const venueSummary = venueStatus === 'need_venue'
    ? `VENUE STATUS: Assistance Needed (Please recommend verified AC banquet halls / lawns in ${locality})`
    : `VENUE STATUS: Client has confirmed venue in ${locality}`;

  const venueNote = venueStatus === 'need_venue'
    ? `• VENUE SOURCING: Organiser to arrange shortlisted verified venues in ${locality} suitable for ${guestCount}\n`
    : `• VENUE: On-site execution at client's designated venue\n`;

  return `EVENT SPECIFICATION: ${occasion.toUpperCase()}
SCALE: ${guestCount} | ${venueSummary}

1. SETUP & DECOR
${setupDecor}

2. TENT, STRUCTURE & SEATING
${venueNote}${tentStructure}

3. CATERING & FOOD SERVICE
${catering}

4. AUDIO, LIGHTING & STAFFING
${soundStaff}

5. TIMINGS & ORGANISER GUIDELINES
${notes}`.trim();
}
