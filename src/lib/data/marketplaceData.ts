export type MarketplaceCategory =
  | 'decor'
  | 'tents'
  | 'cater'
  | 'dj'
  | 'photo'
  | 'equipments'
  | 'host'
  | 'security'
  | 'venues';

export interface MarketplaceCategoryDef {
  id: MarketplaceCategory;
  label: string;
  shortLabel: string;
  tagline: string;
}

export const MARKETPLACE_CATEGORIES: MarketplaceCategoryDef[] = [
  { id: 'decor', label: 'DECOR', shortLabel: 'Decor', tagline: 'Mandaps, Floral & Balloons' },
  { id: 'tents', label: 'TENTS', shortLabel: 'Tents', tagline: 'German Hangars & Canopies' },
  { id: 'cater', label: 'CATER', shortLabel: 'Cater', tagline: 'Royal Feasts & Live Chaat' },
  { id: 'dj', label: 'DJ & SOUND', shortLabel: 'DJ & Sound', tagline: 'Line-Arrays & Truss Lights' },
  { id: 'photo', label: 'PHOTO & VIDEOGRAPHY', shortLabel: 'Photo & Video', tagline: '4K Films & Candid Shoots' },
  { id: 'equipments', label: 'SPECIAL EQUIPMENTS', shortLabel: 'Special Equipments', tagline: 'Cold Pyro, Fog & LED Walls' },
  { id: 'host', label: 'HOST', shortLabel: 'Host', tagline: 'Anchors, Emcees & Coordinators' },
  { id: 'security', label: 'MAN POWER & SECURITY', shortLabel: 'Security & Staff', tagline: 'Bouncers, Ushers & Valet' },
  { id: 'venues', label: 'VENUES', shortLabel: 'Venues', tagline: 'Lawns, Banquets & Farmhouses' },
];

export interface Vendor {
  id: string;
  businessName: string;
  category: MarketplaceCategory;
  categoryTitle: string;
  bio: string;
  city: string;
  locality: string;
  phone: string;
  email?: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  yearsInBusiness: number;
  startingPrice: number;
  priceUnit: string;
  portfolioImages: string[];
  badges: string[];
  shopPhoto?: string;
  licenceType?: 'ghumasta' | 'event_licence';
  licenceNumber?: string;
  licencePhoto?: string;
  fssaiNumber?: string;
  partnerPin?: string;
}

export interface AdminListingCategoryDef {
  id: string;
  label: string;
  parentCategory: MarketplaceCategory;
  defaultImage: string;
}

export const ADMIN_LISTING_CATEGORIES: AdminListingCategoryDef[] = [
  {
    id: 'home_birthday_decoration',
    label: 'Home Birthday Decoration',
    parentCategory: 'decor',
    defaultImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'party_hall_birthday_decoration',
    label: 'Party Hall Birthday Decoration',
    parentCategory: 'decor',
    defaultImage: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'home_baby_welcome_decoration',
    label: 'Home Baby Welcome Decoration',
    parentCategory: 'decor',
    defaultImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'catering',
    label: 'Catering',
    parentCategory: 'cater',
    defaultImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'catering_pure_veg',
    label: 'Catering Pure Veg',
    parentCategory: 'cater',
    defaultImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'catering_jain',
    label: 'Catering Jain',
    parentCategory: 'cater',
    defaultImage: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'photo_videography',
    label: 'Photo + Videography',
    parentCategory: 'photo',
    defaultImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'manpower_security',
    label: 'Manpower & Security',
    parentCategory: 'security',
    defaultImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'venue',
    label: 'Venue',
    parentCategory: 'venues',
    defaultImage: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'anchor',
    label: 'Anchor',
    parentCategory: 'host',
    defaultImage: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'tents',
    label: 'Tents',
    parentCategory: 'tents',
    defaultImage: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1200&q=85',
  },
];

export interface ServiceListing {
  id: string;
  vendorId: string;
  vendorName: string;
  title: string;
  category: MarketplaceCategory;
  categoryTitle: string;
  subCategory?: string;
  tagline: string;
  description: string;
  mrp?: number;
  price: number;
  priceUnit: string;
  locality: string;
  availableLocalities: string[];
  features: string[];
  images: string[];
  rating: number;
  reviewsCount: number;
  leadTime: string;
  verified: boolean;
  isPopular?: boolean;
}

export interface EventPackage {
  id: string;
  title: string;
  occasion: string;
  tagline: string;
  description: string;
  basePrice: number;
  guestCapacity: string;
  includedServices: {
    category: string;
    title: string;
    description: string;
  }[];
  excludedServices: string[];
  availableAddOns: {
    id: string;
    name: string;
    price: number;
    description: string;
  }[];
  images: string[];
  locationsAvailable: string[];
  rating: number;
  reviewCount: number;
}

export const INITIAL_VENDORS: Vendor[] = [
  {
    id: 'v_decor_royal',
    businessName: 'Royal Mandap Art & Florals',
    category: 'decor',
    categoryTitle: 'DECOR',
    bio: 'Premier wedding and festive mandap decorators in Nagpur for over 14 years. Specializing in fresh mandi flowers, royal carved pillars, and contemporary pastel arches.',
    city: 'Nagpur',
    locality: 'Dharampeth',
    phone: '9823011221',
    rating: 4.9,
    reviewCount: 78,
    verified: true,
    yearsInBusiness: 14,
    startingPrice: 15000,
    priceUnit: 'per setup',
    portfolioImages: [
      '/images/decor-mandap-4k.jpg',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=1200&q=85'
    ],
    badges: ['Nagpur Top Rated', 'Mandi Fresh Daily', 'Vedic Certified']
  },
  {
    id: 'v_tent_central',
    businessName: 'Central India German Hangars & Tents',
    category: 'tents',
    categoryTitle: 'TENTS',
    bio: 'Heavy-duty German aluminum hangars, all-weather AC clear-span structures, and traditional shamianas across Vidarbha with high-wind safety standards.',
    city: 'Nagpur',
    locality: 'Sadar',
    phone: '9823044552',
    rating: 4.8,
    reviewCount: 64,
    verified: true,
    yearsInBusiness: 18,
    startingPrice: 45000,
    priceUnit: 'per day',
    portfolioImages: [
      '/images/tents-hangar-4k.jpg',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85'
    ],
    badges: ['German Certified Hangars', 'Fire Retardant', 'High-Wind Rated']
  },
  {
    id: 'v_cater_naivedhyam',
    businessName: 'Naivedhyam Royal Feasts & Chaat',
    category: 'cater',
    categoryTitle: 'CATER',
    bio: 'Signature Maharashtrian weddings, royal North Indian buffets, live copper handi biryanis, and traditional Nagpur Saoji delicacy counters under strict FSSAI hygiene.',
    city: 'Nagpur',
    locality: 'Ramdaspeth',
    phone: '9823077883',
    rating: 4.9,
    reviewCount: 112,
    verified: true,
    yearsInBusiness: 22,
    startingPrice: 450,
    priceUnit: 'per plate',
    portfolioImages: [
      '/images/catering-buffet-4k.jpg',
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=85'
    ],
    badges: ['FSSAI Gold Certified', 'Authentic Saoji', 'Live Copper Handi']
  },
  {
    id: 'v_dj_shadow',
    businessName: 'DJ Shadow & Concert Soundworks',
    category: 'dj',
    categoryTitle: 'DJ & SOUND',
    bio: 'Tour-grade JBL Line-Arrays, moving beam lasers, cold pyro sparklers, and bilingual high-energy baarat DJs for grand sangeets and corporate galas.',
    city: 'Nagpur',
    locality: 'Civil Lines',
    phone: '9823099004',
    rating: 4.8,
    reviewCount: 95,
    verified: true,
    yearsInBusiness: 11,
    startingPrice: 20000,
    priceUnit: 'per session',
    portfolioImages: [
      '/images/dj-sangeet-4k.jpg',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85'
    ],
    badges: ['JBL Line-Array', 'Cold Pyro Safe', 'Club & Baarat Pro']
  },
  {
    id: 'v_photo_studio7',
    businessName: 'Studio 7 Candid Films & Cinematography',
    category: 'photo',
    categoryTitle: 'PHOTO & VIDEOGRAPHY',
    bio: 'Award-winning candid wedding storytellers in Nagpur. Sony FX3 full-frame cinematic 4K video, FAA licensed aerial drone shots, and guaranteed 48-hour teaser delivery.',
    city: 'Nagpur',
    locality: 'Pratap Nagar',
    phone: '9823033445',
    rating: 4.9,
    reviewCount: 88,
    verified: true,
    yearsInBusiness: 9,
    startingPrice: 25000,
    priceUnit: 'per day',
    portfolioImages: [
      '/images/photo-candid-4k.jpg',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85'
    ],
    badges: ['48h Teaser Guarantee', 'Cinematic 4K HDR', 'Licensed Drone']
  },
  {
    id: 'v_equip_special',
    businessName: 'Central India Special Stage FX & LED',
    category: 'equipments',
    categoryTitle: 'SPECIAL EQUIPMENTS',
    bio: 'Complete event production machinery in Nagpur: P3 High-Definition Outdoor LED screens, cold pyro fountain machines, heavy dry ice foggers, and silent diesel generators.',
    city: 'Nagpur',
    locality: 'Sadar',
    phone: '9823088112',
    rating: 4.9,
    reviewCount: 52,
    verified: true,
    yearsInBusiness: 12,
    startingPrice: 12000,
    priceUnit: 'per setup',
    portfolioImages: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85',
      '/images/dj-sangeet-4k.jpg'
    ],
    badges: ['Certified Safe Pyro', 'Outdoor P3 LED', 'Silent Power Backup']
  },
  {
    id: 'v_host_aarav',
    businessName: 'Aarav & Team Signature Event Hosts',
    category: 'host',
    categoryTitle: 'HOST',
    bio: 'Nagpur’s premier bilingual celebrity emcees and wedding anchors. Fluent in Hindi, Marathi & English with interactive guest engagement games and royal protocol.',
    city: 'Nagpur',
    locality: 'Ramdaspeth',
    phone: '9823066778',
    rating: 4.9,
    reviewCount: 61,
    verified: true,
    yearsInBusiness: 8,
    startingPrice: 15000,
    priceUnit: 'per event',
    portfolioImages: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
      '/images/dj-sangeet-4k.jpg'
    ],
    badges: ['Bilingual Marathi/Hindi/English', 'Sangeet Choreography', 'Celebrity Anchor']
  },
  {
    id: 'v_sec_garuda',
    businessName: 'Garuda Event Security & Valet Force',
    category: 'security',
    categoryTitle: 'MAN POWER & SECURITY',
    bio: 'Professional event management personnel across Vidarbha: Trained safari bouncers, polite wedding guest ushers, uniformed parking valets, and VIP escorts.',
    city: 'Nagpur',
    locality: 'Sitabuldi',
    phone: '9823055443',
    rating: 4.8,
    reviewCount: 47,
    verified: true,
    yearsInBusiness: 10,
    startingPrice: 8000,
    priceUnit: 'per shift (team)',
    portfolioImages: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
      '/images/tents-hangar-4k.jpg'
    ],
    badges: ['Licensed Security Guard Force', 'Uniformed Valet', 'VIP Protocols']
  },
  {
    id: 'v_venue_nagpur',
    businessName: 'Nagpur Royal Lawns & Banquets Association',
    category: 'venues',
    categoryTitle: 'VENUES',
    bio: 'Verified luxury wedding lawns, air-conditioned banquet halls, and private farmhouses across Wardha Road, Civil Lines, and Koradi with ample guest parking.',
    city: 'Nagpur',
    locality: 'Wardha Road',
    phone: '9823022991',
    rating: 4.9,
    reviewCount: 93,
    verified: true,
    yearsInBusiness: 15,
    startingPrice: 75000,
    priceUnit: 'per day',
    portfolioImages: [
      '/images/tents-hangar-4k.jpg',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
      '/images/decor-mandap-4k.jpg'
    ],
    badges: ['500+ Car Parking', 'Lush Natural Lawn', 'Central AC Banquets']
  }
];

export const INITIAL_SERVICES: ServiceListing[] = [
  // 1. DECOR
  {
    id: 'srv_decor_mandap',
    vendorId: 'v_decor_royal',
    vendorName: 'Royal Mandap Art & Florals',
    title: 'Royal Wedding Mandap & Fresh Floral Dome',
    category: 'decor',
    categoryTitle: 'DECOR',
    tagline: 'Fresh Genda, Mogra & Rose dome with carved wooden pillars',
    description: 'A regal Indian wedding mandap with multi-tiered floral chandeliers, havan kund safety setup, ambient halogen glow, and 100ft matching floral entry walkway.',
    price: 35000,
    priceUnit: 'fixed setup',
    locality: 'Dharampeth',
    availableLocalities: ['All Nagpur Localities', 'Dharampeth', 'Sadar', 'Ramdaspeth', 'Civil Lines', 'Manish Nagar', 'Wardha Road'],
    features: ['Fresh mandi marigolds & Dutch roses', 'Wooden carved mandap columns', 'Safe fire-resistant havan arrangement', 'Complete ambient walkway lighting'],
    images: [
      '/images/decor-mandap-4k.jpg',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=1200&q=85'
    ],
    rating: 4.9,
    reviewsCount: 46,
    leadTime: '3 days advance',
    verified: true,
    isPopular: true
  },
  {
    id: 'srv_decor_haldi',
    vendorId: 'v_decor_royal',
    vendorName: 'Royal Mandap Art & Florals',
    title: 'Sunlit Haldi Flower Swing & Brass Urli Backdrop',
    category: 'decor',
    categoryTitle: 'DECOR',
    tagline: 'Vibrant marigold ropes, wooden swing, and brass urlis',
    description: 'Photogenic traditional setup for joyous Haldi ceremonies. Includes vibrant yellow marigold hangings, cushions, props, and yellow drapes.',
    price: 18000,
    priceUnit: 'fixed setup',
    locality: 'Dharampeth',
    availableLocalities: ['All Nagpur Localities', 'Dharampeth', 'Sadar', 'Manish Nagar'],
    features: ['Real wood decorated floral swing', 'Brass antique urli for bride/groom seating', 'Marigold curtains and tassel torans', '2-hour fast setup'],
    images: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      '/images/decor-mandap-4k.jpg'
    ],
    rating: 4.8,
    reviewsCount: 31,
    leadTime: '24h express',
    verified: true,
    isPopular: true
  },

  // 2. TENTS
  {
    id: 'srv_tent_hangar',
    vendorId: 'v_tent_central',
    vendorName: 'Central India German Hangars & Tents',
    title: '60ft x 100ft Luxury AC German Hangar Pavilion',
    category: 'tents',
    categoryTitle: 'TENTS',
    tagline: 'Column-free all-weather German structure for 500+ guests',
    description: 'Heavy aluminum alloy profile with flame-retardant double PVC roof. Fully weather-proof against Nagpur summer heat or monsoon showers. Includes crystal chandeliers.',
    price: 95000,
    priceUnit: 'per day',
    locality: 'Sadar',
    availableLocalities: ['All Nagpur Localities', 'Sadar', 'Civil Lines', 'Wardha Road', 'Kamptee Road', 'Besa'],
    features: ['100% column-free unobstructed guest vision', 'Central duct air-conditioning ready', 'Crystal chandeliers included', 'Full safety certificate provided'],
    images: [
      '/images/tents-hangar-4k.jpg',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85'
    ],
    rating: 4.9,
    reviewsCount: 29,
    leadTime: '5 days advance',
    verified: true,
    isPopular: true
  },

  // 3. CATER
  {
    id: 'srv_cater_buffet',
    vendorId: 'v_cater_naivedhyam',
    vendorName: 'Naivedhyam Royal Feasts & Chaat',
    title: '35-Item Grand Wedding Feast & Live Chaat Counter',
    category: 'cater',
    categoryTitle: 'CATER',
    tagline: 'Authentic Maharashtrian, Awadhi Biryani & Delhi Live Chaats',
    description: 'Complete culinary brigade with live jalebi-rabri, live rumali roti, dum biryani handis, and traditional welcome sherbets served in brass goblet dispensers.',
    price: 650,
    priceUnit: 'per plate (min 150 guests)',
    locality: 'Ramdaspeth',
    availableLocalities: ['All Nagpur Localities', 'Ramdaspeth', 'Dharampeth', 'Sadar', 'Civil Lines', 'Wardha Road'],
    features: ['Live Agra Chaat & Dahi Bhalla counter', 'Dum Pukht copper handi Biryani', 'Hot Jalebi & Kesar Rabri dessert bar', 'Uniformed stewards & crystal glassware'],
    images: [
      '/images/catering-buffet-4k.jpg',
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1200&q=85'
    ],
    rating: 4.9,
    reviewsCount: 68,
    leadTime: '4 days advance',
    verified: true,
    isPopular: true
  },

  // 4. DJ & SOUND
  {
    id: 'srv_dj_sangeet',
    vendorId: 'v_dj_shadow',
    vendorName: 'DJ Shadow & Concert Soundworks',
    title: 'Concert Sangeet DJ & Intelligent Moving Beam Rig',
    category: 'dj',
    categoryTitle: 'DJ & SOUND',
    tagline: 'Dual JBL VRX Line-Arrays, 8 Sharpies, Cold Pyro & LED Truss',
    description: 'Transform your banquet or lawn into a world-class concert arena. Curated Bollywood, Punjabi, and EDM sets with dedicated hype sound engineer.',
    price: 32000,
    priceUnit: 'per 5-hour event',
    locality: 'Civil Lines',
    availableLocalities: ['All Nagpur Localities', 'Civil Lines', 'Sadar', 'Ramdaspeth', 'Dharampeth', 'Manish Nagar'],
    features: ['4-stack JBL Line-Array with 18-inch subwoofers', '8 computer-programmed Sharpy beam lights', '4 cold pyro sparkler machines (indoor safe)', 'Illuminated DJ console booth & wireless Shure mics'],
    images: [
      '/images/dj-sangeet-4k.jpg',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85'
    ],
    rating: 4.8,
    reviewsCount: 54,
    leadTime: '48 hours express',
    verified: true,
    isPopular: true
  },

  // 5. PHOTO & VIDEOGRAPHY
  {
    id: 'srv_photo_candid',
    vendorId: 'v_photo_studio7',
    vendorName: 'Studio 7 Candid Films & Cinematography',
    title: 'Cinematic 4K Wedding & Candid Photography (2-Day)',
    category: 'photo',
    categoryTitle: 'PHOTO & VIDEOGRAPHY',
    tagline: '2 Candid Photographers + 2 Cinematographers + 4K Drone',
    description: 'Capture authentic emotions, spontaneous laughter, and royal rituals with cinema-grade Sony gear. Includes 100-page Italian flush-mount luxury album and 4K teaser.',
    price: 65000,
    priceUnit: 'per 2-day wedding',
    locality: 'Pratap Nagar',
    availableLocalities: ['All Nagpur Localities', 'Pratap Nagar', 'Dharampeth', 'Civil Lines', 'Sadar', 'Ramdaspeth'],
    features: ['4-person crew with Sony A7SIII & FX3 cameras', 'FAA licensed aerial drone coverage', '48-hour social media cinematic reel', 'Premium 300+ edited candid album'],
    images: [
      '/images/photo-candid-4k.jpg',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85'
    ],
    rating: 4.9,
    reviewsCount: 42,
    leadTime: '7 days advance',
    verified: true,
    isPopular: true
  },

  // 6. SPECIAL EQUIPMENTS
  {
    id: 'srv_equip_pyro_fog',
    vendorId: 'v_equip_special',
    vendorName: 'Central India Special Stage FX & LED',
    title: 'Cold Pyro Sparkler Fountains & Dry Ice Low-Fog Entry',
    category: 'equipments',
    categoryTitle: 'SPECIAL EQUIPMENTS',
    tagline: 'Cloud-walking entry for bride & groom + 6 synchronized sparklers',
    description: '100% smoke-free and burn-free indoor approved cold fireworks. Transforms grand couple entries and ring ceremonies into fairy-tale dreamscapes.',
    price: 14000,
    priceUnit: 'per setup',
    locality: 'Sadar',
    availableLocalities: ['All Nagpur Localities', 'Sadar', 'Dharampeth', 'Civil Lines', 'Wardha Road'],
    features: ['6 cold fireworks sparkler machines with DMX trigger', 'Heavy dry ice cloud machine with 40kg food-grade ice', 'Experienced licensed safety technician on site', 'Non-toxic & safe around bridal clothing'],
    images: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=85',
      '/images/dj-sangeet-4k.jpg'
    ],
    rating: 4.9,
    reviewsCount: 37,
    leadTime: '24 hours advance',
    verified: true,
    isPopular: true
  },

  // 7. HOST
  {
    id: 'srv_host_sangeet',
    vendorId: 'v_host_aarav',
    vendorName: 'Aarav & Team Signature Event Hosts',
    title: 'Celebrity Wedding & Sangeet Emcee / Anchor',
    category: 'host',
    categoryTitle: 'HOST',
    tagline: 'High-energy bilingual anchor with crowd games & dance battles',
    description: 'Guarantees 100% guest engagement from start to finish. Coordinates stage timings, family introductions, comedy banter, and dance performances.',
    price: 16000,
    priceUnit: 'per evening',
    locality: 'Ramdaspeth',
    availableLocalities: ['All Nagpur Localities', 'Ramdaspeth', 'Dharampeth', 'Civil Lines', 'Sadar'],
    features: ['Fluent in Marathi, Hindi, and English', 'Customized family quiz and fun couple games', 'Smooth coordination with DJ & sound engineers', 'Pre-event consultation meeting included'],
    images: [
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
      '/images/dj-sangeet-4k.jpg'
    ],
    rating: 4.9,
    reviewsCount: 44,
    leadTime: '3 days advance',
    verified: true,
    isPopular: true
  },

  // 8. MAN POWER & SECURITY
  {
    id: 'srv_sec_bouncers',
    vendorId: 'v_sec_garuda',
    vendorName: 'Garuda Event Security & Valet Force',
    title: 'VIP Event Security Bouncers & Valet Parking Crew',
    category: 'security',
    categoryTitle: 'MAN POWER & SECURITY',
    tagline: '4 Safari Suit Bouncers + 4 Uniformed Valet Drivers',
    description: 'Complete crowd control, gate registry, and parking management for wedding banquets and lawns. Disciplined, background-verified personnel.',
    price: 12000,
    priceUnit: 'per 6-hour event',
    locality: 'Sitabuldi',
    availableLocalities: ['All Nagpur Localities', 'Sitabuldi', 'Sadar', 'Wardha Road', 'Civil Lines', 'Dharampeth'],
    features: ['Professional black safari suit attire', 'Walkie-talkie communication equipped', 'Insured valet parking service with claim tokens', 'Strict guest list verification at entry'],
    images: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
      '/images/tents-hangar-4k.jpg'
    ],
    rating: 4.8,
    reviewsCount: 39,
    leadTime: '24 hours advance',
    verified: true,
    isPopular: true
  },

  // 9. VENUES
  {
    id: 'srv_venue_lawn',
    vendorId: 'v_venue_nagpur',
    vendorName: 'Nagpur Royal Lawns & Banquets Association',
    title: 'Heritage AC Banquet Hall & Open Party Lawn (1,000 Guests)',
    category: 'venues',
    categoryTitle: 'VENUES',
    tagline: 'Lush natural grass lawn + 10,000 sq ft AC Banquet with 300 car parking',
    description: 'Nagpur’s favorite wedding destination on Wardha Road corridor. Includes 4 air-conditioned bridal green rooms, 24/7 power backup, and modern hygiene washrooms.',
    price: 85000,
    priceUnit: 'per 24-hour slot',
    locality: 'Wardha Road',
    availableLocalities: ['All Nagpur Localities', 'Wardha Road', 'Civil Lines', 'Sadar', 'Besa'],
    features: ['Capacity for up to 1,200 guests comfortably', '10,000 sq ft pillarless indoor hall with chandeliers', 'Lush manicured outdoor lawn for reception', '4 furnished AC suites for bride & groom families'],
    images: [
      '/images/tents-hangar-4k.jpg',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85',
      '/images/decor-mandap-4k.jpg'
    ],
    rating: 4.9,
    reviewsCount: 58,
    leadTime: '15 days advance',
    verified: true,
    isPopular: true
  }
];

export const INITIAL_PACKAGES: EventPackage[] = [
  {
    id: 'pkg_royal_gala',
    title: 'The Royal Mandap & Grand Reception Gala',
    occasion: 'Grand Wedding & Reception',
    tagline: 'Everything needed for a 500-guest royal celebration, together.',
    description: 'Our most sought-after all-inclusive celebration package in Nagpur. Eliminates the stress of coordinating multiple vendors by combining certified luxury mandap decor, German hangar pavilion, gourmet 35-item feast, concert DJ sound, and 2-day candid cinematography into one seamless experience.',
    basePrice: 425000,
    guestCapacity: '300 to 800 guests',
    includedServices: [
      {
        category: 'Decoration',
        title: 'Imperial Floral Mandap & 100ft Royal Walkway',
        description: 'Mandi fresh marigolds, Dutch roses, carved wood pillars, illuminated backdrop, and entrance gate arch.'
      },
      {
        category: 'Tents & Structure',
        title: '60ft x 100ft Clear-Span German Hangar Pavilion',
        description: 'All-weather AC structure with ivory ceiling drapery, red carpets, and 6 crystal chandeliers.'
      },
      {
        category: 'Catering Feasts',
        title: '35-Item Royal Maharashtrian & North Indian Feast',
        description: '5 live counters including live chaat, dum biryani handis, hot jalebi-rabri, and beverage bar.'
      },
      {
        category: 'DJ & Sound',
        title: 'Concert Sangeet DJ with Moving Beam Truss',
        description: 'JBL Line-Array towers, 8 moving beams, cold pyro sparklers, and bilingual hype master.'
      },
      {
        category: 'Photography',
        title: '2-Day Cinematic 4K Film & Candid Photo Crew',
        description: '4-person crew with drone coverage, 48-hour social teaser, and Italian photo album.'
      }
    ],
    excludedServices: [
      'Lawn/Ground venue rental fee (we set up at your chosen lawn)',
      'Alcoholic bar license (available upon request as add-on)'
    ],
    availableAddOns: [
      { id: 'addon_drone', name: 'Live 4K LED Screen Projection', price: 15000, description: 'Dual 8ft x 12ft P3 LED display walls with live switchable camera feeds' },
      { id: 'addon_pyro', name: 'Cold Pyro & Dry Ice Low Fog Entry', price: 12000, description: 'Cloud walking dry ice effect + 8 synchronized cold pyro fountains for bride-groom entry' },
      { id: 'addon_shehnai', name: 'Vedic Brass Shehnai & Dhol Tasha Troupe', price: 18000, description: 'Traditional Nagpur live musicians for pooja and grand baarat' }
    ],
    images: [
      '/images/decor-mandap-4k.jpg',
      '/images/tents-hangar-4k.jpg',
      '/images/catering-buffet-4k.jpg',
      '/images/dj-sangeet-4k.jpg',
      '/images/photo-candid-4k.jpg'
    ],
    locationsAvailable: ['All Nagpur Localities', 'Dharampeth', 'Sadar', 'Ramdaspeth', 'Civil Lines', 'Wardha Road', 'Manish Nagar'],
    rating: 4.9,
    reviewCount: 38
  },
  {
    id: 'pkg_haldi_sangeet',
    title: 'Luxury Haldi & Sangeet Bash',
    occasion: 'Haldi, Mehendi & Sangeet Night',
    tagline: 'Vibrant marigold swings, concert dancefloor, and spontaneous candid memories.',
    description: 'Designed specifically for joyous pre-wedding rituals. Bright yellow and orange floral swings for Haldi in the morning, followed by a high-energy LED dancefloor and moving beam lasers for Sangeet at night.',
    basePrice: 115000,
    guestCapacity: '100 to 250 guests',
    includedServices: [
      {
        category: 'Haldi Decor',
        title: 'Sunlit Floral Swing & Marigold Urli Setup',
        description: 'Traditional brass urli with flower petals, marigold backdrops, and photogenic floral swing.'
      },
      {
        category: 'DJ & Sound',
        title: 'High-Energy Baarat & Sangeet DJ System',
        description: 'JBL sound towers, custom illuminated DJ booth, moving beam lights, and wireless mics.'
      },
      {
        category: 'Photography',
        title: 'Full Day Candid Photography & Drone Reel',
        description: 'Dedicated candid photographer and cinematographer capturing Haldi splashes and dance battles.'
      }
    ],
    excludedServices: ['Food catering (can be added via add-on)', 'Stage venue booking'],
    availableAddOns: [
      { id: 'addon_dhol', name: 'Nagpur Puneri Dhol Tasha Pathak', price: 14000, description: '10-member live energetic dhol troupe for grand entry' },
      { id: 'addon_mehendi', name: '4 Professional Rajasthani Mehendi Artists', price: 9000, description: 'Fast organic dark-stain bridal and guest mehendi styling' }
    ],
    images: [
      '/images/dj-sangeet-4k.jpg',
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      '/images/photo-candid-4k.jpg'
    ],
    locationsAvailable: ['All Nagpur Localities', 'Dharampeth', 'Sadar', 'Pratap Nagar', 'Manish Nagar'],
    rating: 4.9,
    reviewCount: 24
  },
  {
    id: 'pkg_birthday_pod',
    title: 'Intimate Birthday & Celebration Pod',
    occasion: 'Birthdays & Anniversaries',
    tagline: 'Pastel balloon arch, illuminated neon, music, and cake styling in 90 minutes.',
    description: 'Effortless home or restaurant private party setup. We bring the custom balloon ring arch, neon sign, cake plinths, and bluetooth sound setup without damaging walls.',
    basePrice: 16500,
    guestCapacity: '20 to 60 guests',
    includedServices: [
      {
        category: 'Decoration',
        title: 'Pastel Chrome Balloon Ring with Custom Neon',
        description: 'Custom neon message, 3 plinths, and organic double-stuffed pastel balloon arrangement.'
      },
      {
        category: 'Sound',
        title: 'Compact High-Fidelity Bluetooth Tower & Mic',
        description: 'Crystal-clear party music setup with wireless mic for toasts and speeches.'
      },
      {
        category: 'Photography',
        title: '2-Hour Portrait & Cake Cutting Photographer',
        description: 'High-res digital album with 50+ color-corrected portraits delivered same night.'
      }
    ],
    excludedServices: ['Birthday Cake (vendor can be recommended)', 'Catering food'],
    availableAddOns: [
      { id: 'addon_magic', name: 'Kids Magic Show & Game Coordinator', price: 4500, description: '45-minute interactive comedy magic show and balloon twisting' },
      { id: 'addon_tattoo', name: 'Live Cotton Candy & Temporary Tattoo Bar', price: 3500, description: 'Unlimited fresh cotton candy machine and glitter tattoos for kids' }
    ],
    images: [
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',
      '/images/photo-candid-4k.jpg'
    ],
    locationsAvailable: ['All Nagpur Localities', 'Dharampeth', 'Sadar', 'Civil Lines', 'Ramdaspeth', 'Manish Nagar', 'Wardhman Nagar'],
    rating: 4.8,
    reviewCount: 31
  },
  {
    id: 'pkg_griha_pravesh',
    title: 'Vedic Griha Pravesh & Vastu Shanti Bundle',
    occasion: 'Pooja, Religious & Traditional',
    tagline: 'Brass hawan mandap, fresh marigold torans, satyanarayan setup, and sacred chanting audio.',
    description: 'Complete sacred setup for new homes across Nagpur. Includes door torans, authentic mango-wood hawan kund, pure brass samai lamps, carpeted seating for 60 guests, and devotional audio.',
    basePrice: 28500,
    guestCapacity: '30 to 100 guests',
    includedServices: [
      {
        category: 'Religious Decor',
        title: 'Fresh Marigold & Brass Hawan Kund Mandap',
        description: 'Vedic pooja altar with real marigold strings, brass lamps, rangoli, and auspicious doorway torans.'
      },
      {
        category: 'Audio',
        title: 'Subtle Devotional Wireless Audio Setup',
        description: 'Evenly distributed soft background speakers with wireless collar mic for the panditji.'
      },
      {
        category: 'Photography',
        title: '3-Hour Hawan & Housewarming Photo Shoot',
        description: 'Capturing sacred rituals, kalash entry, and family portraits in the new house.'
      }
    ],
    excludedServices: ['Panditji samagri kit (available as add-on)', 'Food catering'],
    availableAddOns: [
      { id: 'addon_prasad', name: 'Traditional Maharashtrian Sheera & Puran Poli Bar', price: 8500, description: 'Fresh hot prasad cooked live in pure ghee for 50 guests' },
      { id: 'addon_shehnai_mini', name: 'Live Shehnai & Dholak Welcome Troupe', price: 9500, description: 'Live classical mangal vadya for the auspicious morning entry' }
    ],
    images: [
      'https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=1200&q=85',
      '/images/decor-mandap-4k.jpg'
    ],
    locationsAvailable: ['All Nagpur Localities', 'Sadar', 'Dharampeth', 'Trimurti Nagar', 'Khamla', 'Manish Nagar'],
    rating: 4.9,
    reviewCount: 19
  },
  {
    id: 'pkg_baby_shower',
    title: 'Grand Baby Shower & Dohale Jevan Pod',
    occasion: 'Baby & Family Milestones',
    tagline: 'Floral swings, cradle styling, pastel props, and family memory wall.',
    description: 'A celebration crafted for the mother-to-be. Features an ornate floral swing, traditional dohla javan brass setup, welcome arch, and specialized portrait photography.',
    basePrice: 32000,
    guestCapacity: '40 to 120 guests',
    includedServices: [
      {
        category: 'Decor',
        title: 'Ornate Floral Swing & Organic Balloon Cloud',
        description: 'Double floral swing embellished with orchids and roses, surrounded by soft pastel balloon clouds.'
      },
      {
        category: 'Audio',
        title: 'Celebratory Soft Party Sound & Mic',
        description: 'Acoustic background tracks and wireless mics for family blessing games.'
      },
      {
        category: 'Photography',
        title: 'Candid Maternity & Family Rituals Coverage',
        description: 'Capturing the ooti bharane rituals, emotional family blessings, and 60 color-corrected portraits.'
      }
    ],
    excludedServices: ['Custom floral jewelry (available as add-on)', 'Catering feast'],
    availableAddOns: [
      { id: 'addon_jewel', name: 'Handcrafted Real Flower Jewelry Set', price: 4500, description: 'Earrings, necklace, maang tikka, and floral bajuband for the mother-to-be' },
      { id: 'addon_chaat_pod', name: 'Live Nagpur Chaat & Mocktail Station', price: 12000, description: 'Live golgappa, dahi bhalla, and tropical fruit punch for 60 guests' }
    ],
    images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
      '/images/photo-candid-4k.jpg'
    ],
    locationsAvailable: ['All Nagpur Localities', 'Dharampeth', 'Ramdaspeth', 'Civil Lines', 'Sadar'],
    rating: 4.9,
    reviewCount: 22
  },
  {
    id: 'pkg_corporate_gala',
    title: 'Executive Corporate Gala & Awards Stage',
    occasion: 'Corporate & Business',
    tagline: 'Truss staging, P3 LED backdrop wall, dual podium mics, and multi-cam broadcast.',
    description: 'Designed for company annual galas, reward ceremonies, and conferences in Nagpur hotel ballrooms or convention centers. High-impact AV engineering and flawless lighting.',
    basePrice: 85000,
    guestCapacity: '100 to 500 guests',
    includedServices: [
      {
        category: 'Stage & AV',
        title: '16ft x 9ft P3 HD LED Video Wall & Stage Truss',
        description: 'Full HD LED backdrop with live PPT/video switcher and front spot stage illumination.'
      },
      {
        category: 'Sound',
        title: 'Digital Yamaha Sound Console & 4 UHF Lapel/Podium Mics',
        description: 'Acoustically tuned line arrays with zero feedback and multi-channel mic management.'
      },
      {
        category: 'Photography',
        title: 'Conference Multi-Angle Photo & Video Coverage',
        description: 'Full ceremony documentation, executive awards portraits, and highlight video recap.'
      }
    ],
    excludedServices: ['Banquet venue booking', 'Corporate dinner catering (add-on available)'],
    availableAddOns: [
      { id: 'addon_pyro_stage', name: 'Stage Cold Pyro & Laser Sparklers for Awards', price: 10000, description: 'Non-hazardous stage sparklers synchronized to award walk-ups' },
      { id: 'addon_emcee_pro', name: 'Bilingual Corporate Anchor / Emcee', price: 15000, description: 'Experienced bilingual host managing corporate flow, introductions, and awards' }
    ],
    images: [
      '/images/tents-hangar-4k.jpg',
      '/images/dj-sangeet-4k.jpg'
    ],
    locationsAvailable: ['All Nagpur Localities', 'Civil Lines', 'Wardha Road', 'MIHAN', 'Sadar'],
    rating: 5.0,
    reviewCount: 17
  }
];
