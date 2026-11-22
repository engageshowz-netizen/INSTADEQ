export interface EventOccasion {
  id: string;
  name: string;
  category:
    | 'generic'
    | 'social'
    | 'religious'
    | 'wedding'
    | 'birthday'
    | 'baby_family'
    | 'corporate'
    | 'community'
    | 'custom';
  categoryLabel: string;
  subtitle: string;
  isGeneric?: boolean;
  popular?: boolean;
}

export const OCCASION_CATEGORIES = [
  { id: 'all', label: 'All Occasions' },
  { id: 'generic', label: 'Generic & Common' },
  { id: 'social', label: 'House Parties & Social' },
  { id: 'religious', label: 'Pooja & Religious' },
  { id: 'wedding', label: 'Weddings & Pre-Wedding' },
  { id: 'birthday', label: 'Birthdays & Milestones' },
  { id: 'baby_family', label: 'Baby & Family' },
  { id: 'corporate', label: 'Corporate & Business' },
  { id: 'community', label: 'College & Community' },
] as const;

export const ALL_EVENT_OCCASIONS: EventOccasion[] = [
  // ==========================================
  // 1. GENERIC & MOST COMMON (Direct 1-Click)
  // ==========================================
  {
    id: 'gen-wedding',
    name: 'Wedding',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Full marriage ceremony setup & coordination',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-reception',
    name: 'Reception',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Post-wedding dinner and stage reception',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-house-party',
    name: 'House Party',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Private indoor or terrace setup with music & catering',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-pooja',
    name: 'Pooja',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Traditional religious ritual, hawan & setup',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-birthday-party',
    name: 'Birthday Party',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Birthday celebration for all ages',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-engagement',
    name: 'Engagement',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Ring ceremony and stage decoration',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-haldi',
    name: 'Haldi',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Traditional pre-wedding yellow floral ceremony',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-mehendi',
    name: 'Mehendi',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Henna ceremony setup, seating & music',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-sangeet',
    name: 'Sangeet',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Musical night, dance floor & stage setup',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-housewarming',
    name: 'Housewarming',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Griha Pravesh & new residence blessings',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-anniversary',
    name: 'Anniversary',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Marriage anniversary celebration & dinner',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-baby-shower',
    name: 'Baby Shower',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Maternity celebration & family gathering',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-corporate-event',
    name: 'Corporate Event',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Business conference, awards or company party',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-cocktail-party',
    name: 'Cocktail Party',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Evening social with bar setup and ambient sound',
    isGeneric: true,
    popular: true,
  },
  {
    id: 'gen-dinner-party',
    name: 'Dinner Party',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Curated dining setup for family and friends',
    isGeneric: true,
  },
  {
    id: 'gen-get-together',
    name: 'Get-Together',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Casual gathering of relatives or friends',
    isGeneric: true,
  },
  {
    id: 'gen-private-party',
    name: 'Private Party',
    category: 'generic',
    categoryLabel: 'Generic & Common',
    subtitle: 'Exclusive celebration at a villa, lawn or hall',
    isGeneric: true,
  },

  // ==========================================
  // 2. HOUSE PARTIES & SOCIAL GATHERINGS
  // ==========================================
  {
    id: 'social-house-party-full',
    name: 'House Party (Indoor / Apartment)',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Living room sound, buffet counter & mood lighting',
    popular: true,
  },
  {
    id: 'social-terrace-party',
    name: 'Terrace & Rooftop Party',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Bistro fairy lights, acoustic live sound & barbecue setup',
    popular: true,
  },
  {
    id: 'social-lawn-gathering',
    name: 'Lawn & Backyard Gathering',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Open-air canopy seating, buffet & lawn lighting',
    popular: true,
  },
  {
    id: 'social-farmhouse',
    name: 'Farmhouse Party',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Weekend getaway, bonfire, sound & catering',
    popular: true,
  },
  {
    id: 'social-pool-party',
    name: 'Pool Party & Sundowner',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Cabanas, mocktail counter & deep house DJ system',
  },
  {
    id: 'social-kitty-party',
    name: 'Kitty Party & Ladies Social',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Chic photo corner, high tea setup & board games',
  },
  {
    id: 'social-bbq-night',
    name: 'Barbecue (BBQ) & Grill Night',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Live tandoor and grill station with cocktail seating',
  },
  {
    id: 'social-retirement',
    name: 'Retirement Celebration',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Honorary stage, floral felicitation & dinner',
  },
  {
    id: 'social-farewell',
    name: 'Farewell Party',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Personal or workplace send-off gathering',
  },
  {
    id: 'social-family-reunion',
    name: 'Family Reunion',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Large family lunch or multi-day gathering',
  },
  {
    id: 'social-game-night',
    name: 'Game Night / Watch Party',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Large screen projector, casual seating & finger food',
  },
  {
    id: 'social-new-years-eve',
    name: 'New Year’s Eve Bash',
    category: 'social',
    categoryLabel: 'House Parties & Social',
    subtitle: 'Midnight countdown, DJ party & sound setup',
  },

  // ==========================================
  // 3. POOJA, RITUALS & RELIGIOUS CEREMONIES
  // ==========================================
  {
    id: 'rel-pooja-generic',
    name: 'Pooja (General Religious Ritual)',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Traditional altar, brass samai & seating setup',
    popular: true,
  },
  {
    id: 'rel-griha-pravesh',
    name: 'Griha Pravesh / Housewarming',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Vastu Shanti, Hawan mandap & fresh marigold doorway torans',
    popular: true,
  },
  {
    id: 'rel-vastu-shanti',
    name: 'Vastu Shanti Pooja',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Vedic vastu purification, hawan kund & seating',
    popular: true,
  },
  {
    id: 'rel-satyanarayan',
    name: 'Satyanarayan Pooja & Katha',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Floral altar, banana stems, brass lamps & prasad feast',
    popular: true,
  },
  {
    id: 'rel-hawan-homa',
    name: 'Hawan & Homa Ceremony',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Fire ritual altar, carpet seating & sacred wood setup',
  },
  {
    id: 'rel-ganesh-utsav',
    name: 'Ganesh Chaturthi / Ganesh Utsav',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Pandal decor, dhol-tasha, sound & visarjan setup',
    popular: true,
  },
  {
    id: 'rel-navratri-garba',
    name: 'Navratri & Dandiya / Garba Night',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Lawn dance ground, folk sound setup & festive decor',
    popular: true,
  },
  {
    id: 'rel-diwali-laxmi',
    name: 'Diwali & Laxmi Pooja Celebration',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Fairy lights, brass diyas & festive family dinner',
  },
  {
    id: 'rel-mata-chowki',
    name: 'Mata Ki Chowki / Jagran',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Ornate darbar bhawan, devotional sound & bhajan stage',
  },
  {
    id: 'rel-bhajan-sandhya',
    name: 'Bhajan Sandhya / Kirtan',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Acoustic devotional audio, carpets & floor seating',
  },
  {
    id: 'rel-rudrabhishek',
    name: 'Rudrabhishek Pooja',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Shiva pooja ritual setup, bilva patra & milk offering altar',
  },
  {
    id: 'rel-upanayan',
    name: 'Upanayan / Janeu Sanskar (Thread Ceremony)',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Munja ritual mandap, traditional feast & brass setup',
  },
  {
    id: 'rel-mundan',
    name: 'Mundan Ceremony (Tonsure Ritual)',
    category: 'religious',
    categoryLabel: 'Pooja & Religious',
    subtitle: 'Jawal / Chudakarana pooja and celebratory lunch',
  },

  // ==========================================
  // 4. WEDDINGS & PRE-WEDDING CEREMONIES
  // ==========================================
  {
    id: 'wed-wedding-ceremony',
    name: 'Wedding Ceremony (Lagna / Shaadi)',
    category: 'wedding',
    categoryLabel: 'Weddings & Pre-Wedding',
    subtitle: 'Mandap, floral walkway, varmala & sacred fire setup',
    popular: true,
  },
  {
    id: 'wed-grand-reception',
    name: 'Grand Wedding Reception',
    category: 'wedding',
    categoryLabel: 'Weddings & Pre-Wedding',
    subtitle: 'Stage backdrop, banquet dining, photo zone & DJ',
    popular: true,
  },
  {
    id: 'wed-engagement',
    name: 'Engagement Ceremony (Roka / Sakharpuda)',
    category: 'wedding',
    categoryLabel: 'Weddings & Pre-Wedding',
    subtitle: 'Stage setup, ring exchange backdrop & dinner',
    popular: true,
  },
  {
    id: 'wed-haldi',
    name: 'Haldi & Pithi Ceremony',
    category: 'wedding',
    categoryLabel: 'Weddings & Pre-Wedding',
    subtitle: 'Floral swing, marigold backdrop & brass urlis',
    popular: true,
  },
  {
    id: 'wed-mehendi',
    name: 'Mehendi Ceremony',
    category: 'wedding',
    categoryLabel: 'Weddings & Pre-Wedding',
    subtitle: 'Color-themed seating, live chaat stalls & music',
    popular: true,
  },
  {
    id: 'wed-sangeet',
    name: 'Sangeet & Cocktail Night',
    category: 'wedding',
    categoryLabel: 'Weddings & Pre-Wedding',
    subtitle: 'Concert stage, moving lights, line-array audio & bar',
    popular: true,
  },
  {
    id: 'wed-bachelor',
    name: 'Bachelor Party',
    category: 'wedding',
    categoryLabel: 'Weddings & Pre-Wedding',
    subtitle: 'Groom party with bar setup, DJ & lounge seating',
  },
  {
    id: 'wed-bachelorette',
    name: 'Bachelorette Party',
    category: 'wedding',
    categoryLabel: 'Weddings & Pre-Wedding',
    subtitle: 'Bridal party with themed styling, props & dining',
  },
  {
    id: 'wed-tilak-sagan',
    name: 'Tilak / Sagan Ceremony',
    category: 'wedding',
    categoryLabel: 'Weddings & Pre-Wedding',
    subtitle: 'Traditional welcoming ceremony of the groom',
  },
  {
    id: 'wed-vidai',
    name: 'Vidai & Welcome Bahu Celebration',
    category: 'wedding',
    categoryLabel: 'Weddings & Pre-Wedding',
    subtitle: 'Emotional send-off and royal reception at groom residence',
  },

  // ==========================================
  // 5. BIRTHDAYS & MILESTONES
  // ==========================================
  {
    id: 'bday-1st-milestone',
    name: '1st Birthday Celebration',
    category: 'birthday',
    categoryLabel: 'Birthdays & Milestones',
    subtitle: 'Cake smash zone, pastel balloon arch & character plinths',
    popular: true,
  },
  {
    id: 'bday-kids-theme',
    name: 'Kids Themed Birthday',
    category: 'birthday',
    categoryLabel: 'Birthdays & Milestones',
    subtitle: 'Superhero, Princess, Jungle & animated props',
    popular: true,
  },
  {
    id: 'bday-youth-18-21',
    name: '18th / 21st Milestone Birthday',
    category: 'birthday',
    categoryLabel: 'Birthdays & Milestones',
    subtitle: 'Neon sign, DJ floor, photo booth & party lights',
  },
  {
    id: 'bday-adult-party',
    name: 'Adult Birthday Party',
    category: 'birthday',
    categoryLabel: 'Birthdays & Milestones',
    subtitle: 'Classy dining, bar counter & acoustic live sound',
  },
  {
    id: 'bday-surprise-bash',
    name: 'Surprise Birthday Party',
    category: 'birthday',
    categoryLabel: 'Birthdays & Milestones',
    subtitle: 'Stealth venue styling, cake table & celebratory music',
  },
  {
    id: 'bday-anniversary',
    name: 'Wedding Anniversary Party',
    category: 'birthday',
    categoryLabel: 'Birthdays & Milestones',
    subtitle: 'Silver (25th), Golden (50th) & milestone jubilees',
    popular: true,
  },
  {
    id: 'bday-jubilee-50-60-75',
    name: '50th / 60th / 75th Jubilee (Ugrarath / Sashti Poorthi)',
    category: 'birthday',
    categoryLabel: 'Birthdays & Milestones',
    subtitle: 'Religious renewal vows, stage felicitation & grand lunch',
    popular: true,
  },

  // ==========================================
  // 6. BABY & FAMILY MILESTONES
  // ==========================================
  {
    id: 'baby-shower-dohale',
    name: 'Baby Shower (Godh Bharai / Dohale Jevan)',
    category: 'baby_family',
    categoryLabel: 'Baby & Family',
    subtitle: 'Double floral swing, traditional feast & maternity styling',
    popular: true,
  },
  {
    id: 'baby-naming-ceremony',
    name: 'Naming Ceremony (Naamkaran / Barse)',
    category: 'baby_family',
    categoryLabel: 'Baby & Family',
    subtitle: 'Cradle floral decor, backdrop & family lunch setup',
    popular: true,
  },
  {
    id: 'baby-welcome-home',
    name: 'Welcome Baby Home Setup',
    category: 'baby_family',
    categoryLabel: 'Baby & Family',
    subtitle: 'Doorway balloon arch, nursery styling & entrance flowers',
  },
  {
    id: 'baby-gender-reveal',
    name: 'Gender Reveal Party',
    category: 'baby_family',
    categoryLabel: 'Baby & Family',
    subtitle: 'Smoke cannons, balloon drop box & cake display',
  },
  {
    id: 'baby-annaprashan',
    name: 'Annaprashan (First Rice Ceremony)',
    category: 'baby_family',
    categoryLabel: 'Baby & Family',
    subtitle: 'First solid food feeding ritual & family banquet',
  },

  // ==========================================
  // 7. CORPORATE & BUSINESS
  // ==========================================
  {
    id: 'corp-annual-gala',
    name: 'Annual Corporate Gala & Awards Night',
    category: 'corporate',
    categoryLabel: 'Corporate & Business',
    subtitle: 'Stage truss, LED backdrop wall & executive banquet',
    popular: true,
  },
  {
    id: 'corp-conference',
    name: 'Conference & Seminar',
    category: 'corporate',
    categoryLabel: 'Corporate & Business',
    subtitle: 'Podium audio, lapel mics, projection & delegate seating',
    popular: true,
  },
  {
    id: 'corp-office-opening',
    name: 'Office Inauguration & Opening',
    category: 'corporate',
    categoryLabel: 'Corporate & Business',
    subtitle: 'Ribbon cutting, pooja altar, branding & high tea',
    popular: true,
  },
  {
    id: 'corp-product-launch',
    name: 'Product Launch & Brand Activation',
    category: 'corporate',
    categoryLabel: 'Corporate & Business',
    subtitle: 'Experience zone, media backdrop & stage presentation',
  },
  {
    id: 'corp-team-offsite',
    name: 'Team Offsite & Networking Mixer',
    category: 'corporate',
    categoryLabel: 'Corporate & Business',
    subtitle: 'Resort/lawn gathering, team games & dinner buffet',
  },
  {
    id: 'corp-office-party',
    name: 'Office Festival Party (Diwali / New Year)',
    category: 'corporate',
    categoryLabel: 'Corporate & Business',
    subtitle: 'Workplace decor, ethnic day lunch & employee awards',
  },
  {
    id: 'corp-exhibition-expo',
    name: 'Exhibition, Trade Fair & Expo Stall',
    category: 'corporate',
    categoryLabel: 'Corporate & Business',
    subtitle: 'Modular octanorm stalls, sound towers & branding',
  },

  // ==========================================
  // 8. COLLEGE, SCHOOL & COMMUNITY
  // ==========================================
  {
    id: 'comm-college-fest',
    name: 'College Cultural Fest',
    category: 'community',
    categoryLabel: 'College & Community',
    subtitle: 'Live rock/EDM stage, sound towers & food stalls',
  },
  {
    id: 'comm-freshers-farewell',
    name: 'College Freshers / Farewell Party',
    category: 'community',
    categoryLabel: 'College & Community',
    subtitle: 'DJ dance floor, stage lights & party snacks',
  },
  {
    id: 'comm-school-annual-day',
    name: 'School Annual Day',
    category: 'community',
    categoryLabel: 'College & Community',
    subtitle: 'Auditorium stage, theatrical lighting & multi-mic setup',
  },
  {
    id: 'comm-society-gathering',
    name: 'Residential Society / Community Gathering',
    category: 'community',
    categoryLabel: 'College & Community',
    subtitle: 'Clubhouse or society ground setup, games & community feast',
  },

  // ==========================================
  // 9. CUSTOM / OTHER
  // ==========================================
  {
    id: 'custom-event-other',
    name: 'Other / Custom Event',
    category: 'custom',
    categoryLabel: 'Custom',
    subtitle: 'Specify any unique gathering, ceremony or setup',
  },
];
