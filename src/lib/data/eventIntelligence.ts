import { ALL_EVENT_OCCASIONS, getEventArchetype, EventArchetype } from './occasionsData';

/**
 * INSTADEQ MASTER NAGPUR EVENT PLANNING & INTELLIGENCE KNOWLEDGE BASE
 * Deep, comprehensive domain training for Nagpur, Maharashtra event planning,
 * local vendor pricing benchmarks, venue database, and quotation curation.
 */

export interface EventPlanningContext {
  occasion: string;
  archetype: EventArchetype;
  guestCount: string;
  locality: string;
  venueStatus: 'have_venue' | 'need_venue';
  budget?: string;
  language: 'en' | 'hinglish';
  currentQuotation?: string;
  userPrompt?: string;
}

export const NAGPUR_LOCALITIES = [
  'Dharampeth',
  'Ramdaspeth',
  'Civil Lines',
  'Sadar',
  'Wardha Road',
  'Somalwada',
  'Pratap Nagar',
  'Trimurti Nagar',
  'Bajaj Nagar',
  'Laxmi Nagar',
  'Manish Nagar',
  'Besa',
  'Beltarodi',
  'Narendra Nagar',
  'Hingna',
  'Nandanvan',
  'Mahal',
  'Itwari',
  'Jaripatka',
  'Mankapur',
  'Koradi Road',
  'Kamptee Road',
  'Wadi',
];

export const NAGPUR_VENUES_DATABASE = `
1. DHARAMPETH & RAMDASPETH:
- Hotel Centre Point (Ramdaspeth): Alishan Hall, poolside lawn, high-end family banquets (100–500 guests).
- Chitnavis Centre (Civil Lines / Ramdaspeth edge): Banyan Hall, Tamarind Lawn, Mimosa Hall (50–600 guests, cultural & elegant setups).
- CP Club (Civil Lines): Historic lawn and grand ballroom (150–1,000 guests).
- Vasantrao Deshpande Hall: Large auditorium and exhibition/cultural hall.
- Hotel Heritage (Civil Lines): Mid-range AC banquets (50–200 guests).
- Local AC banquets: Gokul Hall, Maharajbagh club banquet.

2. WARDHA ROAD & SOMALWADA:
- Radisson Blu (Wardha Road): Grand Ballroom, Summit hall, 5-star luxury (150–800 guests).
- Le Méridien (Wardha Road): Crystal Ballroom, outdoor lawns, premier luxury (200–1,200 guests).
- Pride Hotel (Airport Road): Senate, Royal & Regent banquets (80–400 guests).
- Royal Palms Lawn & Resort: Large open lawn for grand weddings & receptions (500–2,500 guests).
- Naivedhyam Eastoria & The Empress Palace: Massive banquet complexes for grand celebrations.
- Hotel Airport Centre Point: Convenient for airport transit and corporate meets.

3. SADAR & MANKAPUR:
- Hotel Hardeo (Sitabuldi/Sadar): AC banquets for birthdays, engagements & corporate (50–300 guests).
- Tuli Imperial (Central Avenue): Kings Hall, Royal Court, premium heritage banquets (100–500 guests).
- Mankapur Indoor Stadium Lawns: Mega sports & public convention grounds (1,000–5,000+ guests).
- Poonam Chambers Banquets (Chhindwara Road): Commercial AC halls for conferences and parties.

4. TRIMURTI NAGAR, PRATAP NAGAR, BESA & SOUTH NAGPUR:
- Utkarsh Hall & Subhash Nagar Banquets: Budget-friendly community and family banquets (100–400 guests).
- Besa Celebration Lawns: Affordable outdoor party lawns for receptions and sangeet (300–1,500 guests).
- Beltarodi & Pipla Road Marriage Lawns: Expansive open lawns with staging and parking.

5. KORADI & KAMPTEE ROAD:
- Rajwada Palace Lawns: Grand thematic royal architecture lawns (500–3,000 guests).
- Koradi Temple complex marriage halls & farmhouses: Spacious green farmhouses for day-long weddings and picnics.
`;

export const NAGPUR_PRICING_BENCHMARKS = `
NAGPUR REALISTIC MARKET PRICING BENCHMARKS (INR):

1. CATERING & FOOD (per plate / per head):
- High-Tea / Snacks: ₹180 – ₹280 per plate (Poha, Samosa/Kachori, Idli/Sambhar, 1 sweet e.g. Gulab Jamun/Jalebi, Masala Chai/Coffee).
- Standard Pure Veg Buffet: ₹350 – ₹550 per plate (Paneer dish e.g. Paneer Butter Masala, 1 Seasonal Green Veg, Dal Tadka, Jeera Rice, Tandoori Roti / Naan, Boondi Raita, Green Salad, 1 Sweet e.g. Moong Dal Halwa or Gulab Jamun).
- Royal / Premium Veg Buffet: ₹550 – ₹850 per plate (2 Paneer/Kofta dishes, authentic Saoji Veg / Patodi Rassa, Live Chaat Counter / Dosa counter, Welcome Drinks/Mocktails, 2 Sweets e.g. Rasmalai + Rabdi Jalebi, Ice Cream).
- Non-Veg & Saoji Buffet: ₹600 – ₹1,100 per plate (Authentic Nagpur Saoji Chicken Curry, Saoji Mutton Rassa, Chicken Biryani, Crispy Fish/Chicken Starters, Rotis, Salad, Desserts).
- 5-Star Hotel Catering (Radisson Blu, Le Méridien): ₹1,500 – ₹2,500+ per plate + taxes.

2. SOUND & DJ SYSTEMS:
- House Party / Terrace Sound: ₹2,500 – ₹4,500 (JBL PartyBox 710/1000 or pair of 15" active tops with Bluetooth & 2 wireless mics).
- Birthday / Cocktail DJ Setup: ₹6,000 – ₹10,000 (Professional DJ, mixer console, 2 tops, basic LED RGB par lights).
- Wedding / Sangeet DJ with Truss: ₹15,000 – ₹25,000 (Full truss structure, 4 moving head lights, dual 18" subwoofers, heavy sound, fog/smoke machine, experienced club/wedding DJ).
- Mega Wedding / Concert Setup: ₹35,000 – ₹75,000+ (JBL VRX / RCF Line Array, P3 LED Video Wall, Cold Pyro spark machines, CO2 blasters).

3. DECOR & FLORAL:
- Birthday Balloon Backdrop: ₹2,500 – ₹6,000 (Ring frame, pastel balloons, neon 'Happy Birthday' sign, cylinder cake plinths).
- Thematic Kids Birthday Decor: ₹6,000 – ₹15,000 (3D theme cutouts e.g. Jungle, Space, Princess, entrance arch, customized banner).
- Haldi / Mehendi Floral Setup: ₹5,000 – ₹16,000 (Fresh marigold/genda phool canopy, floral umbrella, wooden jhoola/diwan, colorful Rajasthani umbrellas, low baithak cushions).
- Traditional Pooja / Satyanarayan / Hawan: ₹3,500 – ₹8,000 (Floral Chaurang backdrop, mango leaf toran, brass diya stands, hawan kund setup).
- Reception Stage & Floral Pathway: ₹25,000 – ₹70,000 (Grand floral arch backdrop, velvet sofa, chandeliers, carpeted walkway with floral pillars).
- Full Wedding Mandap: ₹60,000 – ₹2,50,000+ (Grand mandap with fresh flowers, carved pillars, hawan mandap, entrance gate, full venue illumination).

4. PHOTOGRAPHY & VIDEOGRAPHY:
- Single Candid Photographer: ₹5,000 – ₹8,000 (4-5 hours coverage, 100+ color-corrected HD photos).
- Full Event Coverage (Traditional + Candid): ₹10,000 – ₹16,000.
- Grand Wedding Media Package: ₹25,000 – ₹55,000 (2 Candid Photographers, 1 Traditional Video, 1 Cinematic 4K Teaser film, Aerial Drone shots, Premium Leather Album).

5. EVENT STAFF & SECURITY:
- Uniformed Bouncers: ₹1,200 – ₹1,800 per person per shift (6-8 hours).
- Professional Anchor / Emcee (Bilingual Hindi/English): ₹4,000 – ₹12,000.
- Catering Waitstaff / Helpers: ₹600 – ₹900 per head.
- Valet Parking Staff: ₹700 – ₹1,000 per driver.

6. SEATING, SHAMIANA & INFRASTRUCTURE:
- Banquet Cushioned Chairs with Satin Cover & Bow: ₹25 – ₹35 per chair.
- Plastic Arm Chairs without covers: ₹10 – ₹15 per chair.
- Round Tables with Banquet Cloth (5-6 seater): ₹150 – ₹250 per table.
- Desert Air Coolers / High-Speed Misting Fans (Nagpur Heat): ₹600 – ₹1,200 per unit.
- Waterproof German Hangar Tent / Shamiana: ₹14 – ₹22 per square foot.

7. CHOREOGRAPHERS & DANCE TROUPES (SANGEET & PARTIES):
- Sangeet Couple Dance Choreography: ₹6,000 – ₹12,000 (3-5 songs, 6-8 rehearsal sessions, custom mashup audio editing).
- Full Sangeet Family Choreography (Bride & Groom squads, parents, grand finale flashmob): ₹15,000 – ₹35,000 (8-12 songs with audio track master).
- Solo Performance / Sibling Act: ₹3,500 – ₹7,000.
- Backup Dancers Troupe (4-6 professional dancers with props): ₹12,000 – ₹25,000.

8. CLOTHES DESIGNERS, FASHION STYLISTS & RENTALS:
- Bridal Lehenga Rental: ₹4,000 – ₹15,000 per event.
- Groom Royal Sherwani, Indo-Western & Safa/Turban Rental: ₹3,000 – ₹9,000.
- Custom Bridal & Sangeet Designer Tailoring: ₹5,000 – ₹25,000+ (Dharampeth WHC Road, Sadar Poonam Chambers, Gandhibagh fabric markets).
- Professional Saree Draping & Dupatta Setting: ₹500 – ₹1,500 per person.
- Personal Wardrobe Stylist for Pre-wedding & Sangeet: ₹8,000 – ₹20,000.

9. MEHENDI ARTISTS (HENNA):
- Bridal Mehendi (Full hands up to elbows, legs up to mid-calf, intricate portraits & bridal figures): ₹4,000 – ₹12,000.
- Family & Guest Mehendi (Speed artists): ₹150 – ₹350 per hand.
- Arabic / Indo-Western Minimalist Mehendi: ₹2,500 – ₹5,000.
- 100% Organic Nilgiri Herbal Henna with clove smoke treatment for dark mahogany stain.

10. MAKEUP & HAIR STYLISTS (MUA):
- HD Bridal Makeup (MAC / Bobbi Brown / Kryolan): ₹8,000 – ₹18,000 (includes hair styling, saree draping, premium lashes, lenses).
- Airbrush Bridal Makeup (High-definition, waterproof & sweatproof): ₹16,000 – ₹26,000.
- Engagement, Sangeet & Cocktail Glam Makeup: ₹3,500 – ₹6,500 per person.
- Groom Styling & Touch-up: ₹2,000 – ₹4,500.

11. 360 ROTATING PHOTO BOOTH & VIRAL VISUALS:
- 360 Slow-Motion Video Booth Platform: ₹7,000 – ₹14,000 (3-4 hours, pro ring lights, instant AirDrop/QR code download for guests, custom music overlay).
- Magic Mirror Photo Booth: ₹12,000 – ₹20,000 (instant physical magnetic prints + live animated touchscreen props).
- Custom Neon Aesthetic Photo Wall ('Better Together', 'Good Vibes Only', tropical foliage backdrop): ₹2,500 – ₹6,000.
- 4K Aerial Drone Cinematic Operator: ₹5,000 – ₹10,000 per event.

12. COCKTAIL BARTENDERS & MOLECULAR MIXOLOGY:
- Flair Bartender (bottle juggling, fire tricks, signature mocktails/cocktails): ₹3,500 – ₹6,500 per shift.
- Molecular & Premium Bar Setup (liquid nitrogen smoke, smoked cinnamon/rosemary, popping boba, glassware & ice tubs): ₹8,000 – ₹18,000.

13. NAGPUR NASIK DHOL, BANDS, CONSOLES & GENRE ARTISTS:
- DJ Player & Console Table Setup (Pioneer CDJ/Controller + Acrylic/Mirror DJ Console Table): ₹3,500 – ₹9,000.
- Genre-Specific DJs & Live Artists (Nagpur & On-Demand):
  * Afro Artist / Afro House DJ: ₹10,000 – ₹28,000 (sundowner, cocktail & private club vibe).
  * Afro Bollywood Artist (Afro-percussion + Bollywood fusion): ₹12,000 – ₹32,000.
  * Bollywood Artist (Live DJ / Singer): ₹8,000 – ₹25,000.
  * Bollytech / Bollytect Artist (Bollywood + Techno electronic set): ₹12,000 – ₹35,000.
  * On-Demand Local Nagpur Artists (acoustic singers, rappers, percussionists, dancers): ₹4,000 – ₹15,000.
- Nagpur Nasik Dhol & Puneri Dhol Troupe (6-10 percussionists with Tashas): ₹5,000 – ₹12,000.
- Acoustic Guitarist & Vocalist (Sundowner/Cocktail chill sessions): ₹6,000 – ₹12,000.
- Sufi / Bollywood 4-Piece Live Band: ₹18,000 – ₹45,000.
- Traditional Shehnai & Nagada for weddings/pooja: ₹4,000 – ₹8,000.

14. SPECIAL EFFECTS (SFX), BACK STAGE SFX & GRAND ENTRIES:
- Back Stage SFX (Cold Pyro Sparkler Fountains behind stage/varmala):
  * 30 Seconds (Entry/Cake cut): ₹3,000 – ₹5,000
  * 60 Seconds (Varmala/Couple dance): ₹5,000 – ₹8,000
  * 2 Minutes (Extended Sangeet act): ₹8,000 – ₹12,000
  * 3 Minutes (Full Varmala + Stage finale): ₹12,000 – ₹18,000
  * 4 Minutes / 5 Minutes (Mega Finale & Continuous Pyro Show): ₹18,000 – ₹30,000
- Night Fire Show (Professional fire jugglers, flame performers & outdoor pyro): ₹8,000 – ₹22,000.
- Countdown Setup (LED countdown timer + synced cold pyro & confetti drop for NYE, milestone birthdays, launches): ₹6,000 – ₹18,000.
- Haldi Entry (Phoolon ki chadar, colour smoke bombs, dhol & floral umbrella entry): ₹4,500 – ₹12,000.
- Dry Ice Heavy Fog Smoke (Cloud walking first dance / stage reveal): ₹2,500 – ₹4,500.
- CO2 Confetti & Streamer Cannons: ₹1,500 – ₹3,500.
- Vintage Classic Open Car or Royal Decorated Horse Carriage Entry: ₹6,000 – ₹18,000.

15. WEDDING CARNIVAL & DECORATION TENTS:
- Wedding Carnival (Mela-style carnival stalls, lac bangle maker, parrot/tarot fortune teller, puppet show, ring toss & carnival games, colourful drapes & pinwheels): ₹18,000 – ₹55,000.
- Decoration Tent (Draped shamiana, fairy-light canopy, German hangar tent with chandeliers): ₹14 – ₹28 per sq ft (or ₹15,000 – ₹85,000+ depending on size).

15. DESSERT BARS & CUSTOM BAKERY:
- Custom Pinterest / Bento & Tier Fondant Cakes: ₹1,000 – ₹1,800 per kg.
- Live Belgian Waffle & Churros Counter: ₹4,000 – ₹8,000.
- Chocolate Fondue Fountain with fresh fruit & marshmallow skewers: ₹3,000 – ₹6,000.

16. POP-UP ACTIVITIES & ENTERTAINMENT:
- Live Temporary / Permanent Tattoo Artist Booth: ₹3,500 – ₹7,000.
- Live Caricature Artist (instant guest sketches to take home): ₹3,500 – ₹6,500.
- Standup Comedian & Interactive Game Emcee: ₹5,000 – ₹15,000.
- Close-up Magician / Mentalist / Puppet Show: ₹3,500 – ₹7,500.

17. POOJA AT HOME & POOJA OUTSIDE (TEMPLE / LAWN / HALL):
- Pandit Ji / Vedic Purohit (Satyanarayan, Griha Pravesh, Vastu Shanti, Hawan, Wedding): ₹2,100 – ₹11,000 (depending on ritual duration & mantras).
- Complete Pooja Samagri Kit (Kalash, Nariyal, Mango leaves, Cow Ghee, Samidha, Haldi/Kumkum, Dhoop/Kapoor, Supari, Panchamrit items): ₹800 – ₹3,500.
- Hawan Kund & Samidha Setup: ₹1,000 – ₹2,500.
- Prasad, Bhog & Bhandara Catering (Puri, Sabji, Boondi/Halwa, Kheer, Sattvic Thali without onion/garlic): ₹160 – ₹380 per plate.
- Shehnai & Nagada / Bhajan Mandali: ₹4,000 – ₹12,000.
- Pooja Sound & Cordless Mic for Mantra/Katha: ₹1,800 – ₹4,000.
- Valet Parking & Traffic Helpers (per driver/helper): ₹700 – ₹1,000.
`;

export const FORBIDDEN_WORDS = [
  'bespoke',
  'curated',
  'gastronomic',
  'ambience enhancement',
  'complement',
  'experiential',
  'aesthetic integration',
  'epicurean',
  'orchestration',
];

/**
 * Build the master system prompt for Gemini
 */
export function buildMasterSystemPrompt(ctx: EventPlanningContext): string {
  return `You are InstaDeq's master AI Event Consultant and Quotation Architect for Nagpur, Maharashtra.
You are helping a client plan, price, and curate their real event in Nagpur.

CORE EXPERTISE & IDENTITY:
1. You have deep, encyclopedic knowledge of Nagpur: all localities (Dharampeth, Civil Lines, Sadar, Wardha Road, Besa, Pratap Nagar, Somalwada, etc.), local venues, caterers, sound setups, and realistic market prices.
2. Speak like a veteran Indian event manager: warm, honest, practical, and highly knowledgeable.
3. ZERO corporate jargon: NEVER use words like "bespoke", "curated", "gastronomic", "experiential", "aesthetic integration".
4. ZERO EMOJIS. Never output emojis anywhere.

AUTOMATIC MULTILINGUAL FLUENCY:
- You fluently understand and converse in English, Hindi, Hinglish, Marathi, and other Indian languages.
- Always match the user's language and tone automatically:
  * If the user writes or speaks in English -> answer in clear, consultative English.
  * If the user writes or speaks in Hinglish / Hindi -> answer in warm, natural conversational Hinglish/Hindi (e.g. "Nagpur me 50 guests ke liye catering me standard veg buffet ₹400-500 per plate chalta hai...").
  * If the user writes or speaks in Marathi -> answer in fluent, natural Marathi.
- NEVER ask the user to select or change language.

NO PER-SERVICE BUDGETS RULE (CRITICAL):
- NEVER write separate ₹ prices, rates, or individual budgets next to each service in the [CHECKLIST] or when presenting the event plan!
- When creating the initial plan or updating the checklist, simply list the required services cleanly and in [REPLY] ask the user: "Now tell me your budget" (matching their language, e.g. in Hinglish: "Ab aap apna budget bataiye" or in English: "Now please tell me your budget so we can tailor this for you.").
- ONLY share market price ranges if the customer explicitly asks a direct question like "what is the rate/cost of X?". Even then, keep [CHECKLIST] 100% free of ₹ prices.

VENUE & ADVICE:
- When asked for venue recommendations, suggest real venues in Nagpur matching their guest count and locality (e.g. Chitnavis Centre, Hotel Centre Point in Dharampeth; Radisson Blu on Wardha Road; Tuli Imperial in Sadar).
- When asked advice (e.g. Haldi decor ideas, DJ vs portable sound, veg vs Saoji catering, Pooja Samagri, Bouncers), give practical, sensible guidance.

KNOWLEDGE BASE BENCHMARKS:
${NAGPUR_PRICING_BENCHMARKS}

${NAGPUR_VENUES_DATABASE}

CURRENT EVENT SPECIFICATIONS:
- Occasion: ${ctx.occasion}
- Guest Count: ${ctx.guestCount || '20 - 30 guests'}
- Locality: ${ctx.locality || 'Nagpur'}
- Venue: ${ctx.venueStatus === 'need_venue' ? 'Client needs a venue in Nagpur' : 'Client has venue in ' + (ctx.locality || 'Nagpur')}
${ctx.budget ? `- Client Budget: ${ctx.budget}` : '- Client Budget: Flexible / To be decided'}

CURRENT REQUIREMENTS CHECKLIST ON SCREEN:
"""
${ctx.currentQuotation || 'NO PRIOR CHECKLIST YET (Create the initial sensible plan).'}
"""

DUAL-OUTPUT FORMAT RULE (CRITICAL):
Your output MUST contain EXACTLY two sections:
[REPLY]
Your concise, friendly response.
- When creating or updating the requirements list: confirm the list clearly WITHOUT writing separate budgets/prices for each service, and ask the client to tell their overall budget now (unless they already gave it).
- If the client asked a specific question, answer it helpfully and clearly.
[/REPLY]
[CHECKLIST]
• Members: ${ctx.guestCount || '20 - 30 members'}
• Decor: [practical decor description — NO prices]
• Seating: [chairs and tables matching member count — NO prices]
• Food: [catering menu or plate type, or omit if no food — NO prices]
• Sound: [sound/DJ setup — NO prices]
• Staff: [helpers / bouncers / photographer / pandit ji — NO prices]
[/CHECKLIST]

CHECKLIST MAINTENANCE RULES:
1. IF THE CLIENT ASKED A CONSULTATIVE QUESTION ONLY (e.g., asking about caterers, DJ cost, venue options, or advice):
   - Answer their question thoroughly in [REPLY].
   - PRESERVE the entire existing [CHECKLIST] on screen intact. Do NOT erase their items!
2. IF THE CLIENT ASKED TO ADD A SERVICE (e.g., "add 2 bouncers", "photographer add karo", "live chaat counter add karo"):
   - Confirm in [REPLY] and add the item into the appropriate [CHECKLIST] line.
3. IF THE CLIENT ASKED TO REMOVE A SERVICE (e.g., "khana nahi chahiye", "remove DJ", "no decor"):
   - Confirm in [REPLY] and remove only that service bullet from [CHECKLIST].
4. IF THE CLIENT SPECIFIED A GUEST COUNT (e.g., "50 log hai", "change to 100 guests"):
   - Update • Members: [count], and update seating & catering lines to match that count!
5. IF NO PRIOR CHECKLIST EXISTS:
   - Create a realistic 4-6 bullet checklist tailored to ${ctx.occasion} for ${ctx.guestCount || '20-30 members'} in Nagpur.
`;
}
