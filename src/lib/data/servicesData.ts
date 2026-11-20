export interface SubServiceOption {
  id: string;
  name: string;
  description: string;
  tag: string;
}

export interface CoreServiceOption {
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  badge?: string;
  image: string;
  iconName: string;
  description: string;
  estimatedLeadTime: string;
  features: string[];
  subOptions: SubServiceOption[];
  popularFor: string[];
}

export const FIVE_CORE_SERVICES: CoreServiceOption[] = [
  {
    id: 'decoration',
    title: 'Decoration',
    shortTitle: 'Decoration',
    tagline: 'Balloons, Fresh Flowers, Birthday Themes & Wedding Mandaps',
    badge: 'Most Popular',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    description:
      'End-to-end decorative setups across Nagpur for homes, banquet halls, lawns, and hotels. Crafted by certified local decorators using high-grade balloons, fresh mandi flowers, and damage-free mounting.',
    estimatedLeadTime: 'From 24h express to 7 days advance',
    features: [
      'Fresh flower sourcing (Genda, Mogra, Rajnigandha, Orchids) directly from local mandis',
      'Organic pastel & chrome balloon rings with custom neon signs',
      'Royal wedding mandaps, entrance arches, and reception backdrops',
      'Rapid 90-minute setup with non-damaging removable fixtures',
    ],
    subOptions: [
      { id: 'balloon', name: 'Balloon Decorations', description: 'Pastel arches, ring backdrops, helium & chrome garlands', tag: 'Fast 2h Setup' },
      { id: 'flower', name: 'Flower & Floral Styling', description: 'Fresh marigold torans, jasmine curtains & exotic floral walls', tag: 'Fresh Daily' },
      { id: 'wedding-decor', name: 'Wedding & Reception Stages', description: 'Grand thematic mandaps, royal walkways & bride-groom stages', tag: 'Custom 3D' },
      { id: 'birthday-decor', name: 'Birthday & Milestone Themes', description: 'Character rings, neon signs, cake plinths & welcome easels', tag: 'Theme Props' },
      { id: 'home-pooja', name: 'Home & Pooja Setups', description: 'Griha Pravesh, Satyanarayan, Haldi at home & baby welcome', tag: 'Respectful' },
    ],
    popularFor: ['Birthdays', 'Weddings', 'Haldi & Mehendi', 'Home Pooja', 'Anniversaries'],
  },
  {
    id: 'tents',
    title: 'Tents & Mandap',
    shortTitle: 'Tents',
    tagline: 'German Hangars, Traditional Shamianas & Waterproof Canopies',
    badge: 'All Weather',
    iconName: 'Tent',
    image: 'https://images.unsplash.com/photo-1545232979-fbf6711a3788?auto=format&fit=crop&w=1200&q=85',
    description:
      'High-strength, wind-tested German hangars, waterproof canopies, and traditional colorful shamianas engineered for Nagpur lawn weddings, public grounds, and farmhouse gatherings of 50 to 5,000 guests.',
    estimatedLeadTime: '3-7 days advance booking',
    features: [
      'Heavy-duty aluminum & steel trussing with structural safety compliance',
      'Waterproof ceiling drapery with heat-reflective insulation',
      'Full floor leveling, wooden base understructure, and plush carpeting',
      'Provisions for AC towers, sidewalls, and emergency fire exits',
    ],
    subOptions: [
      { id: 'german-hangar', name: 'German Hangars', description: 'Air-conditioned column-free clear-span luxury structures', tag: 'Large Crowds' },
      { id: 'shamiana', name: 'Traditional Shamiana', description: 'Colorful ceiling drapes, printed borders & side kanats', tag: 'Classic' },
      { id: 'canopy', name: 'Waterproof Canopies', description: 'Compact garden and terrace weatherproof shade setups', tag: 'Monsoon Proof' },
      { id: 'carved-mandap', name: 'Carved Mandap Structures', description: 'Fiber-pillar traditional carved mandaps with dome tops', tag: 'Royal' },
    ],
    popularFor: ['Lawn Weddings', 'Receptions', 'Community Gatherings', 'Outdoor Banquets'],
  },
  {
    id: 'catering',
    title: 'Catering & Food Services',
    shortTitle: 'Catering',
    tagline: 'Authentic Maharashtrian, North Indian, Live Chaat & Desserts',
    badge: 'Taste Verified',
    iconName: 'UtensilsCrossed',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=85',
    description:
      'Nagpur’s finest culinary hospitality. From authentic Saoji and traditional Maharashtrian festive feasts to interactive live street chaat counters, wood-fired pizzas, and artisanal dessert stations.',
    estimatedLeadTime: '5-10 days advance (Menu tasting on appointment)',
    features: [
      'Pure veg and multi-cuisine dedicated culinary master brigades',
      'Interactive live counters (Nagpur Chaat, Dosa bar, Tandoor, Mocktail station)',
      'Uniformed hospitality staff with strict hygiene and grooming protocols',
      'Eco-friendly luxury tableware and premium copper chafing dishes',
    ],
    subOptions: [
      { id: 'maharashtrian', name: 'Traditional Maharashtrian', description: 'Authentic festive thali, puran poli, varan bhat & shrikhand', tag: 'Traditional' },
      { id: 'live-counters', name: 'Live Food Counters', description: 'Live chaat, pav bhaji, wood-fired pizza & pasta stations', tag: 'Crowd Favorite' },
      { id: 'north-indian', name: 'North Indian Feast', description: 'Rich paneer curries, dal makhani, naan & royal biryanis', tag: 'Royal' },
      { id: 'desserts-beverages', name: 'Desserts & Mocktail Bar', description: 'Artisanal jalebi live counters, rabdi, kulfi & mocktails', tag: 'Signature' },
    ],
    popularFor: ['Weddings', 'Family Get-Togethers', 'Corporate Lunches', 'Pooja Bhog'],
  },
  {
    id: 'dj',
    title: 'DJ & Sound Systems',
    shortTitle: 'DJ',
    tagline: 'Concert JBL Line-Arrays, Bollywood Party DJs & Stage Lighting',
    badge: 'Pro Audio',
    iconName: 'Music',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85',
    description:
      'High-impact acoustic audio and club-grade party entertainment. Top-tier line-array sound systems calibrated to your venue, accompanied by energetic party DJs and intelligent ambient lighting.',
    estimatedLeadTime: '2-5 days advance booking',
    features: [
      'Concert-grade JBL & Yamaha line arrays with deep sub-bass cabinets',
      'Experienced Bollywood, Punjabi, Retro, and Commercial party DJs',
      'Shure wireless UHF microphones with feedback suppression',
      'Intelligent moving head lights, laser washes, and truss staging',
    ],
    subOptions: [
      { id: 'party-dj', name: 'Party DJ & Console', description: 'Energetic mixing across Bollywood, Punjabi & Commercial hits', tag: 'Full Dancefloor' },
      { id: 'line-array', name: 'JBL Line-Array Sound', description: 'High-power concert audio for baarat, sangeet & lawn grounds', tag: 'High Power' },
      { id: 'ambient-lighting', name: 'Event Stage & Ambient Lighting', description: 'Warm Edison canopies, PAR wash lights & truss moving heads', tag: 'Atmospheric' },
      { id: 'acoustic-speech', name: 'Conference & Acoustic Audio', description: 'Clear speech systems for seminars, poojas & announcements', tag: 'Crisp Audio' },
    ],
    popularFor: ['Sangeet & Baarat', 'Birthday Bashes', 'Cocktail Nights', 'Anniversaries'],
  },
  {
    id: 'photography',
    title: 'Photography & Videography',
    shortTitle: 'Photography',
    tagline: 'Candid Photography, Cinematic 4K Films & Drone Coverage',
    badge: 'Cinematic 4K',
    iconName: 'Camera',
    image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85',
    description:
      'Timeless visual storytelling by Nagpur’s verified lens masters. Specializing in spontaneous raw emotions, candid family moments, cinematic 4K highlight reels, and aerial drone grandeur.',
    estimatedLeadTime: 'Booking recommended 7-14 days in advance',
    features: [
      'Dual candid and traditional camera crews equipped with Sony FX & Canon R mirrorless',
      'Licensed 4K drone cinematography for venue architecture & baarat grand entries',
      'Express teaser highlight reel delivered within 48 hours for social media',
      'High-resolution cloud gallery with lifetime online storage access',
    ],
    subOptions: [
      { id: 'candid-photo', name: 'Candid Wedding Photography', description: 'Unposed, emotional, magazine-style authentic moments', tag: 'Award Winning' },
      { id: 'cinematic-film', name: 'Cinematic 4K Teaser & Film', description: 'Film-grade color grading with romantic background score', tag: '4K Cinema' },
      { id: 'drone-aerial', name: 'Drone Aerial Cinematography', description: 'Breathtaking bird-eye views of your lawn & entrance', tag: 'Licensed Pilot' },
      { id: 'pre-wedding', name: 'Pre-Wedding & Outdoor Shoot', description: 'Scenic portrait shoots across picturesque Nagpur locations', tag: 'Stylized' },
    ],
    popularFor: ['Weddings', 'Pre-Wedding Shoots', 'Baby Milestones', 'Birthdays'],
  },
];

// Backwards compatibility for any legacy references
export const SERVICE_CATEGORIES = FIVE_CORE_SERVICES;
export const POPULAR_OCCASIONS = [
  { id: 'wedding', name: 'Weddings & Reception', subtitle: 'Mandaps & stages', popularServiceIds: ['decoration', 'tents', 'catering', 'photography'] },
  { id: 'birthday', name: 'Birthdays & Milestones', subtitle: 'Themes & balloons', popularServiceIds: ['decoration', 'dj'] },
];
