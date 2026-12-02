export type EventArchetype =
  | 'corporate'
  | 'house_party'
  | 'pooja'
  | 'wedding'
  | 'birthday'
  | 'baby_family'
  | 'general';

export interface EventOccasionItem {
  id: string;
  name: string;
  category: string;
  archetype: EventArchetype;
  keywords: string;
  popular?: boolean;
}

export const TOP_POPULAR_OCCASIONS: string[] = [
  'House Party',
  'Pooja',
  'Wedding',
  'Birthday Party',
  'Corporate Event',
  'Office Party',
  'Conference',
  'Griha Pravesh',
  'Haldi',
  'Baby Shower',
  'Anniversary',
  'Cocktail Party',
];

export const ALL_EVENT_OCCASIONS: EventOccasionItem[] = [
  // ==========================================
  // 1. GENERIC & TOP COMMON (1-Click)
  // ==========================================
  { id: 'gen-house-party', name: 'House Party', category: 'House Parties & Social', archetype: 'house_party', keywords: 'house party home indoor terrace flat apartment friends drinks music chill gathering', popular: true },
  { id: 'gen-pooja', name: 'Pooja', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'pooja puja hawan religious ritual satyanarayan panditji prayer', popular: true },
  { id: 'gen-pooja-home', name: 'Pooja at Home', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'pooja at home ghar puja panditji samagri griha pravesh satyanarayan hawan', popular: true },
  { id: 'gen-pooja-outside', name: 'Pooja Outside (Temple / Lawn / Hall)', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'pooja outside temple lawn hall bhandara pandal tent panditji samagri bouncers', popular: true },
  { id: 'gen-wedding', name: 'Wedding', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'wedding marriage shaadi lagna vivah reception mandap banquet', popular: true },
  { id: 'gen-birthday', name: 'Birthday Party', category: 'Birthdays & Milestones', archetype: 'birthday', keywords: 'birthday party bday cake balloons celebration kids adult', popular: true },
  { id: 'gen-corporate', name: 'Corporate Event', category: 'Corporate & Business', archetype: 'corporate', keywords: 'corporate business company office conference meeting gala seminar annual', popular: true },
  { id: 'gen-office-party', name: 'Office Party', category: 'Corporate & Business', archetype: 'corporate', keywords: 'office party corporate celebration team coworkers workplace festive', popular: true },
  { id: 'gen-conference', name: 'Conference', category: 'Corporate & Business', archetype: 'corporate', keywords: 'conference seminar convention summit meeting symposium delegate', popular: true },
  { id: 'gen-griha-pravesh', name: 'Griha Pravesh', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'griha pravesh housewarming vastu shanti new home residence pooja', popular: true },
  { id: 'gen-haldi', name: 'Haldi', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'haldi pithi ceremony pre-wedding yellow floral swing rituals', popular: true },
  { id: 'gen-mehendi', name: 'Mehendi', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'mehendi mehndi henna pre-wedding ladies sangeet chaat', popular: true },
  { id: 'gen-sangeet', name: 'Sangeet', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'sangeet cocktail dance party dj stage moving heads lighting', popular: true },
  { id: 'gen-reception', name: 'Reception', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'reception wedding stage dinner banquet bride groom felicitation', popular: true },
  { id: 'gen-engagement', name: 'Engagement', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'engagement ring ceremony roka sakharpuda stage backdrop', popular: true },
  { id: 'gen-anniversary', name: 'Anniversary', category: 'Birthdays & Milestones', archetype: 'birthday', keywords: 'anniversary wedding marriage silver golden jubilee party', popular: true },
  { id: 'gen-baby-shower', name: 'Baby Shower', category: 'Baby & Family', archetype: 'baby_family', keywords: 'baby shower godh bharai dohale jevan maternity mom floral swing', popular: true },
  { id: 'gen-cocktail-party', name: 'Cocktail Party', category: 'House Parties & Social', archetype: 'house_party', keywords: 'cocktail party drinks bar alcohol bartender evening social', popular: true },
  { id: 'gen-dinner-party', name: 'Dinner Party', category: 'House Parties & Social', archetype: 'house_party', keywords: 'dinner party dining food feast gathering family friends', popular: true },
  { id: 'gen-get-together', name: 'Get-Together', category: 'House Parties & Social', archetype: 'house_party', keywords: 'get together reunion informal family friends meet catchup', popular: true },
  { id: 'gen-private-party', name: 'Private Party', category: 'House Parties & Social', archetype: 'house_party', keywords: 'private party exclusive villa lawn hall VIP', popular: true },
  { id: 'gen-exhibition', name: 'Exhibition', category: 'Corporate & Business', archetype: 'corporate', keywords: 'exhibition expo trade fair showcase pop-up market stall', popular: true },

  // ==========================================
  // 2. CORPORATE, OFFICE & BUSINESS (Extensive)
  // ==========================================
  { id: 'corp-annual-gala', name: 'Annual Corporate Gala & Awards', category: 'Corporate & Business', archetype: 'corporate', keywords: 'corporate annual day gala awards night employees stage recognition banquet dinner', popular: true },
  { id: 'corp-office-inauguration', name: 'Office Inauguration & Opening', category: 'Corporate & Business', archetype: 'corporate', keywords: 'office opening inauguration ribbon cutting pooja high tea ceremony branding branch launch', popular: true },
  { id: 'corp-product-launch', name: 'Product Launch & Brand Activation', category: 'Corporate & Business', archetype: 'corporate', keywords: 'product launch brand activation experience zone press backdrop media unveiling tech' },
  { id: 'corp-conf-seminar', name: 'Corporate Seminar & Workshop', category: 'Corporate & Business', archetype: 'corporate', keywords: 'corporate seminar workshop training delegate podium projector audio lapel mics' },
  { id: 'corp-town-hall', name: 'Office Town Hall Meeting', category: 'Corporate & Business', archetype: 'corporate', keywords: 'office town hall all-hands company meeting leadership Q&A livestream screen audio' },
  { id: 'corp-team-offsite', name: 'Team Offsite & Retreat', category: 'Corporate & Business', archetype: 'corporate', keywords: 'team offsite retreat resort outbound team building activities lawn barbecue' },
  { id: 'corp-festive-party', name: 'Office Festival Celebration (Diwali / New Year)', category: 'Corporate & Business', archetype: 'corporate', keywords: 'office diwali party new year festive celebration ethnic day workplace lunch games' },
  { id: 'corp-board-meeting', name: 'Corporate Board Meeting & Executive Dinner', category: 'Corporate & Business', archetype: 'corporate', keywords: 'board meeting executive dinner directors VIP high table fine dining' },
  { id: 'corp-dealer-meet', name: 'Dealer / Distributor Meet', category: 'Corporate & Business', archetype: 'corporate', keywords: 'dealer meet distributor conference channel partners presentation awards dinner' },
  { id: 'corp-sales-kickoff', name: 'Sales Kickoff (SKO) Meeting', category: 'Corporate & Business', archetype: 'corporate', keywords: 'sales kickoff sko rally targets motivation keynote stage sound' },
  { id: 'corp-press-conference', name: 'Press Conference & Media Event', category: 'Corporate & Business', archetype: 'corporate', keywords: 'press conference media journalists mic podium backdrop press release' },
  { id: 'corp-hackathon', name: 'Tech Hackathon & Demo Day', category: 'Corporate & Business', archetype: 'corporate', keywords: 'hackathon tech coding sprint startup pitch demo day desks high speed wifi snacks' },
  { id: 'corp-networking-mixer', name: 'Business Networking Mixer', category: 'Corporate & Business', archetype: 'corporate', keywords: 'networking mixer business meetup professionals cocktails high tables' },
  { id: 'corp-foundation-day', name: 'Company Foundation Day', category: 'Corporate & Business', archetype: 'corporate', keywords: 'company foundation day jubilee milestone celebration staff dinner' },
  { id: 'corp-client-dinner', name: 'Client Appreciation Dinner', category: 'Corporate & Business', archetype: 'corporate', keywords: 'client appreciation dinner luxury fine dining banquet hospitality' },
  { id: 'corp-sports-day', name: 'Corporate Sports Day & Tournament', category: 'Corporate & Business', archetype: 'corporate', keywords: 'corporate sports day cricket tournament turf lawn trophies refreshments' },
  { id: 'corp-csr-gala', name: 'CSR & Charity Gala Event', category: 'Corporate & Business', archetype: 'corporate', keywords: 'csr charity gala fundraiser non profit foundation auction stage' },

  // ==========================================
  // 3. MEDICAL, PHARMA & HEALTHCARE
  // ==========================================
  { id: 'med-conference-cme', name: 'Medical Conference / CME Seminar', category: 'Medical & Healthcare', archetype: 'corporate', keywords: 'medical conference cme doctors physicians hospital seminar presentation screen' },
  { id: 'med-hospital-opening', name: 'Hospital / Clinic Inauguration', category: 'Medical & Healthcare', archetype: 'corporate', keywords: 'hospital clinic diagnostic center inauguration ribbon cutting pooja high tea' },
  { id: 'med-pharma-launch', name: 'Pharma Product Launch Meet', category: 'Medical & Healthcare', archetype: 'corporate', keywords: 'pharma product launch doctors conference medical reps dinner meet' },
  { id: 'med-health-camp', name: 'Health Camp & Wellness Workshop', category: 'Medical & Healthcare', archetype: 'corporate', keywords: 'health camp wellness yoga workshop tents registration blood donation' },

  // ==========================================
  // 4. REAL ESTATE & INFRASTRUCTURE
  // ==========================================
  { id: 're-property-launch', name: 'Real Estate Property Launch', category: 'Real Estate & Builders', archetype: 'corporate', keywords: 'real estate property launch township sample flat inauguration builders investors' },
  { id: 're-channel-partner', name: 'Channel Partner & Brokers Meet', category: 'Real Estate & Builders', archetype: 'corporate', keywords: 'channel partner brokers meet incentives launch presentation stage dinner' },
  { id: 're-bhoomi-pujan', name: 'Bhoomi Pujan / Groundbreaking Ceremony', category: 'Real Estate & Builders', archetype: 'pooja', keywords: 'bhoomi pujan groundbreaking foundation stone site pooja shamiana hawan' },
  { id: 're-handover-ceremony', name: 'Key Handover & Possession Ceremony', category: 'Real Estate & Builders', archetype: 'corporate', keywords: 'key handover possession ceremony home buyers celebration high tea' },

  // ==========================================
  // 5. HOUSE PARTIES & SOCIAL GATHERINGS
  // ==========================================
  { id: 'soc-terrace-party', name: 'Terrace & Rooftop Party', category: 'House Parties & Social', archetype: 'house_party', keywords: 'terrace rooftop party outdoor fairy lights acoustic guitar bbq drinks night' },
  { id: 'soc-lawn-gathering', name: 'Lawn & Backyard Gathering', category: 'House Parties & Social', archetype: 'house_party', keywords: 'lawn backyard outdoor garden canopy seating buffet live counters' },
  { id: 'soc-farmhouse-party', name: 'Farmhouse Party', category: 'House Parties & Social', archetype: 'house_party', keywords: 'farmhouse party private villa lawn bonfire dj barbecue overnight' },
  { id: 'soc-pool-party', name: 'Pool Party & Sundowner', category: 'House Parties & Social', archetype: 'house_party', keywords: 'pool party sundowner floaters cabana mocktail deep house sunset' },
  { id: 'soc-bbq-night', name: 'Barbecue (BBQ) & Grill Night', category: 'House Parties & Social', archetype: 'house_party', keywords: 'bbq barbecue grill tandoor live counter smoke charcoal skewers' },
  { id: 'soc-kitty-party', name: 'Kitty Party & Ladies Social', category: 'House Parties & Social', archetype: 'house_party', keywords: 'kitty party ladies social high tea photo booth chic games' },
  { id: 'soc-family-reunion', name: 'Family Reunion', category: 'House Parties & Social', archetype: 'house_party', keywords: 'family reunion relatives get-together annual feast games photos' },
  { id: 'soc-farewell-party', name: 'Farewell Party', category: 'House Parties & Social', archetype: 'house_party', keywords: 'farewell party send off colleagues friends memory video speeches' },
  { id: 'soc-retirement-party', name: 'Retirement Celebration', category: 'House Parties & Social', archetype: 'house_party', keywords: 'retirement celebration felicitation honor speeches family dinner stage' },
  { id: 'soc-new-years-eve', name: 'New Year’s Eve Party', category: 'House Parties & Social', archetype: 'house_party', keywords: 'new years eve nye 31st december countdown party dj sound lasers' },
  { id: 'soc-game-night', name: 'Game Night / Watch Party', category: 'House Parties & Social', archetype: 'house_party', keywords: 'game night match screening ipl world cup projector screen snacks' },
  { id: 'soc-welcome-home', name: 'Welcome Home Party', category: 'House Parties & Social', archetype: 'house_party', keywords: 'welcome home arrival abroad return celebration dinner banner' },

  // ==========================================
  // 6. POOJA, RITUALS & RELIGIOUS CEREMONIES
  // ==========================================
  { id: 'pooja-vastu-shanti', name: 'Vastu Shanti Pooja', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'vastu shanti pooja new house purification hawan vedic rituals' },
  { id: 'pooja-satyanarayan', name: 'Satyanarayan Pooja & Katha', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'satyanarayan pooja katha prasad floral altar banana stems prasad' },
  { id: 'pooja-hawan-homa', name: 'Hawan & Homa Ceremony', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'hawan homa yagya sacred fire kund ghee wood mantras carpets' },
  { id: 'pooja-ganesh-utsav', name: 'Ganesh Utsav & Pandal Setup', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'ganesh chaturthi utsav pandal idol decoration dhol tasha visarjan sound' },
  { id: 'pooja-navratri-garba', name: 'Navratri & Dandiya / Garba', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'navratri dandiya garba night lawn ground folk music dj lighting' },
  { id: 'pooja-diwali-laxmi', name: 'Diwali & Laxmi Pooja Celebration', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'diwali laxmi pooja deepotsav fairy lights diyas festive meal' },
  { id: 'pooja-mata-chowki', name: 'Mata Ki Chowki / Jagran', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'mata ki chowki jagran bhajan devotional singer darbar floral bhawan' },
  { id: 'pooja-bhajan-sandhya', name: 'Bhajan Sandhya / Kirtan', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'bhajan sandhya kirtan satsang devotional singer audio carpets' },
  { id: 'pooja-rudrabhishek', name: 'Rudrabhishek Pooja', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'rudrabhishek pooja shiva shivling jalabhishek bilva patra altar' },
  { id: 'pooja-upanayan', name: 'Upanayan / Janeu Sanskar (Thread Ceremony)', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'upanayan janeu sanskar munja thread ceremony traditional feast' },
  { id: 'pooja-mundan', name: 'Mundan / Chudakarana Ceremony', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'mundan jawal chudakarana head shaving tonsure ritual lunch' },
  { id: 'pooja-sunderkand', name: 'Sunderkand Path', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'sunderkand path hanuman ji pooja recitations sound carpets' },
  { id: 'pooja-chhath', name: 'Chhath Pooja Setup', category: 'Pooja & Religious', archetype: 'pooja', keywords: 'chhath pooja arghya soor mandap ghat setup prasad' },
  { id: 'pooja-eid-milan', name: 'Eid Milan Party', category: 'Pooja & Religious', archetype: 'house_party', keywords: 'eid milan feast sheer khurma biryani celebration family' },
  { id: 'pooja-christmas', name: 'Christmas Celebration', category: 'Pooja & Religious', archetype: 'house_party', keywords: 'christmas tree party carols dinner festive santa lights' },

  // ==========================================
  // 7. WEDDINGS, PRE-WEDDING & CEREMONIES
  // ==========================================
  { id: 'wed-grand-reception', name: 'Grand Wedding Reception', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'wedding reception banquet stage backdrop catering dj couple entry' },
  { id: 'wed-wedding-ceremony', name: 'Wedding Ceremony (Lagna / Shaadi)', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'wedding ceremony shaadi lagna mandap varmala pheras hawan' },
  { id: 'wed-haldi-ceremony', name: 'Haldi Ceremony', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'haldi ceremony pithi marigold swing urli yellow theme' },
  { id: 'wed-sangeet-night', name: 'Sangeet & Cocktail Night', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'sangeet night cocktail led dance floor moving beams party' },
  { id: 'wed-mehendi-ceremony', name: 'Mehendi Ceremony', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'mehendi ceremony henna artist low seating chaat counters' },
  { id: 'wed-roka-engagement', name: 'Engagement / Roka / Sakharpuda', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'engagement roka sakharpuda ring exchange stage backdrop' },
  { id: 'wed-bachelor-party', name: 'Bachelor Party', category: 'Weddings & Pre-Wedding', archetype: 'house_party', keywords: 'bachelor party groom friends drinks villa dj music' },
  { id: 'wed-bachelorette-party', name: 'Bachelorette Party', category: 'Weddings & Pre-Wedding', archetype: 'house_party', keywords: 'bachelorette party bride squad photoshoot chic props party' },
  { id: 'wed-tilak-sagan', name: 'Tilak / Sagan Ceremony', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'tilak sagan ceremony traditional welcoming rituals' },
  { id: 'wed-mandap-mahurat', name: 'Mandap Mahurat', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'mandap mahurat pre-wedding pooja setup' },
  { id: 'wed-vidai', name: 'Vidai & Welcome Bahu Ceremony', category: 'Weddings & Pre-Wedding', archetype: 'wedding', keywords: 'vidai emotional sendoff welcome bahu bride entry decor' },

  // ==========================================
  // 8. BIRTHDAYS & MILESTONES
  // ==========================================
  { id: 'bday-1st-milestone', name: '1st Birthday Party', category: 'Birthdays & Milestones', archetype: 'birthday', keywords: '1st birthday first cake smash pastel balloon arch plinths' },
  { id: 'bday-kids-theme', name: 'Kids Themed Birthday Party', category: 'Birthdays & Milestones', archetype: 'birthday', keywords: 'kids themed birthday cartoon superhero barbie jungle magic show' },
  { id: 'bday-sweet-16-18', name: '16th / 18th / 21st Milestone Birthday', category: 'Birthdays & Milestones', archetype: 'birthday', keywords: 'sweet 16 18th 21st milestone birthday youth neon dj photobooth' },
  { id: 'bday-adult-surprise', name: 'Adult Birthday & Surprise Party', category: 'Birthdays & Milestones', archetype: 'birthday', keywords: 'adult birthday surprise party classy dining acoustic bar' },
  { id: 'bday-anniversary-silver-gold', name: 'Silver / Golden Jubilee Anniversary (25th / 50th)', category: 'Birthdays & Milestones', archetype: 'birthday', keywords: 'silver jubilee golden jubilee 25th 50th anniversary stage dinner' },
  { id: 'bday-jubilee-60-75', name: '60th / 75th Jubilee (Sashti Poorthi / Ugrarath)', category: 'Birthdays & Milestones', archetype: 'birthday', keywords: '60th 75th jubilee sashti poorthi ugrarath shanti felicitation' },

  // ==========================================
  // 9. BABY & PARENTHOOD MILESTONES
  // ==========================================
  { id: 'baby-shower-godh-bharai', name: 'Baby Shower (Godh Bharai / Dohale Jevan)', category: 'Baby & Family', archetype: 'baby_family', keywords: 'baby shower godh bharai dohale jevan floral swing traditional maternity' },
  { id: 'baby-naming-ceremony', name: 'Naming Ceremony (Naamkaran / Barse)', category: 'Baby & Family', archetype: 'baby_family', keywords: 'naming ceremony naamkaran barse cradle decoration pastel flowers' },
  { id: 'baby-welcome-home', name: 'Welcome Baby Home Setup', category: 'Baby & Family', archetype: 'baby_family', keywords: 'welcome baby home doorway arch nursery room balloon decor' },
  { id: 'baby-annaprashan', name: 'Annaprashan (First Rice Ceremony)', category: 'Baby & Family', archetype: 'baby_family', keywords: 'annaprashan first rice eating feeding ceremony family lunch' },
  { id: 'baby-gender-reveal', name: 'Gender Reveal Party', category: 'Baby & Family', archetype: 'baby_family', keywords: 'gender reveal party boy girl smoke cannons balloon box' },

  // ==========================================
  // 10. COLLEGE, SCHOOL & COMMUNITY
  // ==========================================
  { id: 'edu-college-fest', name: 'College Cultural Fest', category: 'College & Education', archetype: 'corporate', keywords: 'college fest cultural event rock band dj sound stage arena stalls' },
  { id: 'edu-freshers-farewell', name: 'College Freshers / Farewell Party', category: 'College & Education', archetype: 'house_party', keywords: 'college freshers farewell party hall dj dance floor food' },
  { id: 'edu-school-annual-day', name: 'School Annual Day', category: 'College & Education', archetype: 'corporate', keywords: 'school annual day auditorium stage theatrical lights sound chairs' },
  { id: 'edu-alumni-reunion', name: 'Alumni Reunion Meet', category: 'College & Education', archetype: 'corporate', keywords: 'alumni reunion batch meet batchmates banquet networking' },
  { id: 'comm-society-event', name: 'Residential Society / Community Event', category: 'College & Education', archetype: 'house_party', keywords: 'society event colony community gathering clubhouse festival' },

  // ==========================================
  // 11. CUSTOM / OTHER
  // ==========================================
  { id: 'custom-other-event', name: 'Other / Custom Event', category: 'Custom', archetype: 'general', keywords: 'custom other unique event specific requirement ceremony' },
];

/**
 * Fast search helper: returns matching events for a query string.
 * Even if user types 1-2 letters, it finds matches across title, category, and keywords.
 */
export function searchEvents(query: string, limit = 10): EventOccasionItem[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return ALL_EVENT_OCCASIONS.filter((e) => e.popular).slice(0, limit);
  }

  // Exact prefix match gets top priority, then word match, then keyword match
  return ALL_EVENT_OCCASIONS.filter((e) => {
    const nameLower = e.name.toLowerCase();
    const catLower = e.category.toLowerCase();
    const keyLower = e.keywords.toLowerCase();
    return (
      nameLower.includes(q) ||
      catLower.includes(q) ||
      keyLower.includes(q)
    );
  }).slice(0, limit);
}

/**
 * Determine event archetype from event name or id
 */
export function getEventArchetype(eventName: string): EventArchetype {
  const match = ALL_EVENT_OCCASIONS.find(
    (e) => e.name.toLowerCase() === eventName.toLowerCase()
  );
  if (match) return match.archetype;

  const lower = eventName.toLowerCase();
  if (lower.includes('office') || lower.includes('corporate') || lower.includes('conference') || lower.includes('seminar') || lower.includes('launch') || lower.includes('annual day') || lower.includes('summit') || lower.includes('meeting') || lower.includes('expo') || lower.includes('exhibition') || lower.includes('dealer')) {
    return 'corporate';
  }
  if (lower.includes('house party') || lower.includes('terrace') || lower.includes('farmhouse') || lower.includes('pool') || lower.includes('cocktail') || lower.includes('dinner party') || lower.includes('bbq') || lower.includes('get-together') || lower.includes('reunion') || lower.includes('kitty')) {
    return 'house_party';
  }
  if (lower.includes('pooja') || lower.includes('puja') || lower.includes('hawan') || lower.includes('homa') || lower.includes('vastu') || lower.includes('griha pravesh') || lower.includes('satyanarayan') || lower.includes('ganesh') || lower.includes('navratri') || lower.includes('mata ki') || lower.includes('bhajan') || lower.includes('kirtan') || lower.includes('janeu') || lower.includes('mundan')) {
    return 'pooja';
  }
  if (lower.includes('wedding') || lower.includes('reception') || lower.includes('haldi') || lower.includes('mehendi') || lower.includes('sangeet') || lower.includes('engagement') || lower.includes('roka') || lower.includes('shaadi') || lower.includes('lagna')) {
    return 'wedding';
  }
  if (lower.includes('birthday') || lower.includes('anniversary') || lower.includes('jubilee')) {
    return 'birthday';
  }
  if (lower.includes('baby') || lower.includes('naming') || lower.includes('naamkaran') || lower.includes('godh bharai') || lower.includes('dohale')) {
    return 'baby_family';
  }

  return 'general';
}
