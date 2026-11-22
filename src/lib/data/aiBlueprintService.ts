import { EventArchetype } from './occasionsData';

export type AIBlueprintTier = 'standard' | 'budget' | 'luxury';

export interface AIEventBlueprint {
  tier: AIBlueprintTier;
  tierName: string;
  tagline: string;
  section1: string; // Setup & Decor
  section2: string; // Layout & Structure
  section3: string; // Catering & Food
  section4: string; // Audio, Staffing & Entertainment
  includedItems: string[];
  suggestedAddons: string[];
  organizerTip: string;
}

export function generateAIBlueprint(
  eventName: string,
  archetype: EventArchetype,
  tier: AIBlueprintTier = 'standard',
  guestCount = '50 - 150 guests'
): AIEventBlueprint {
  switch (archetype) {
    case 'corporate':
      if (tier === 'budget') {
        return {
          tier: 'budget',
          tierName: 'Smart Essentials',
          tagline: 'Cost-effective conference setup with crisp audio and clean projection',
          section1: 'High-Lumen HD Projector & Dual 8ft Screen, Branded Stage Backdrop Banner, Basic Stage Lighting',
          section2: 'Theater Style Seating for delegates with cushioned banquet chairs, 1 Center aisle',
          section3: 'Executive High-Tea (2 Hot Savory Snacks, Tea/Coffee Station, Cookies & Mineral Water)',
          section4: '2 Wireless Handheld Mics, Podium with Gooseneck Mic, Basic PA Sound System',
          includedItems: [
            'HD Projector & Dual Screens',
            'Branded Stage Backdrop Banner',
            'Theater Style Seating',
            'Podium with Gooseneck Mic',
            'Executive High-Tea & Cookies',
            '2 Wireless Handheld Mics',
          ],
          suggestedAddons: [
            'Registration Desk with 1 Hostess',
            'Continuous Tea/Coffee Espresso Bar',
            'Corporate Event Photographer',
          ],
          organizerTip: 'Perfect for seminars, internal reviews, and workshops where presentation clarity and budget efficiency matter most.',
        };
      }
      if (tier === 'luxury') {
        return {
          tier: 'luxury',
          tierName: 'Executive Grand Gala',
          tagline: 'High-impact corporate showcase with P3 LED wall, multi-cam live broadcast & gourmet banquet',
          section1: '16ft x 9ft Seamless P3 HD LED Video Wall, Heavy-Duty Aluminum Stage Truss with Moving Wash Beams, 3D Acrylic Logo Backdrop',
          section2: 'Cluster Round Table Banquet Seating with Satin Overlays, VIP Front Row Leather Armchairs, Dedicated Media Risers',
          section3: '5-Star Multi-Cuisine Buffet (2 Soups, 4 Starters, 6 Main Course, Artisanal Bread Station, Live Dessert Teppanyaki Bar), Continuous Espresso Lounge',
          section4: 'Digital Yamaha Audio Console, 4 UHF Lapel Mics + 2 Podium Mics, Multi-Cam 4K Live Broadcast & Video Teaser, 4 Trained Reception Hostesses & Valet Crew',
          includedItems: [
            'P3 HD LED Video Wall (16x9ft)',
            'Stage Truss with Intelligent Moving Beams',
            'Round Table Cluster Banquet Seating',
            'Multi-Cuisine 5-Star Buffet',
            'Continuous Espresso & Mocktail Bar',
            '4 UHF Lapel & Podium Mics',
            '4K Multi-Cam Broadcast Crew',
            '4 Corporate Reception Hostesses',
            'Valet Parking Drivers',
          ],
          suggestedAddons: [
            'Stage Cold Pyro for Awards Walk-ups',
            'Bilingual Celebrity Corporate Emcee',
            'Live LED Badging Registration Counter',
          ],
          organizerTip: 'Ideal for annual galas, global conferences, and awards nights where brand stature and executive hospitality are paramount.',
        };
      }
      // Standard
      return {
        tier: 'standard',
        tierName: 'Recommended Standard',
        tagline: 'Balanced professional setup trusted by Nagpur businesses and conferences',
        section1: 'P3 HD LED Display Backdrop, Podium with Dual Gooseneck Mics, Stage Truss with Soft Keylights',
        section2: 'Classroom / Theater Layout with Banquet Chairs, Registration Desk at Entry',
        section3: 'Working Executive Lunch Buffet + Afternoon High-Tea (Paneer Tikka, Mini Samosa, Cookies & Coffee/Tea)',
        section4: 'Evenly Distributed Line-Array Sound Towers, 2 Wireless Collar Mics, Full-Day Event Photographer',
        includedItems: [
          'P3 HD LED Display Backdrop',
          'Stage Truss Keylighting',
          'Podium with Dual Gooseneck Mics',
          'Banquet Chairs & Registration Desk',
          'Working Executive Lunch Buffet',
          'Afternoon High-Tea & Snacks',
          '2 Wireless Collar Mics',
          'Event Photographer',
        ],
        suggestedAddons: [
          'Valet Parking Assistance',
          'Branded Photo-Op Standee Wall',
          'Live 4K Highlight Reel Video',
        ],
        organizerTip: 'The most popular corporate package in Nagpur—ensures flawless AV, prompt tea breaks, and seamless speaker transitions.',
      };

    case 'house_party':
      if (tier === 'budget') {
        return {
          tier: 'budget',
          tierName: 'Smart Essentials',
          tagline: 'Casual house party essentials with warm bistro lights and Bluetooth party audio',
          section1: 'Warm Bistro Fairy Bulb Strings across living/terrace, 1 Custom Neon Party Sign',
          section2: 'Informal Floor Cushion Poufs & Coffee Tables, Low Cocktail High-Top',
          section3: 'Finger Food Appetizer Platters (Loaded Nachos, Paneer Tikka, French Fries) + Soft Beverage Station',
          section4: 'High-Bass Wireless Bluetooth Party Sound Tower with Mic',
          includedItems: [
            'Warm Bistro Fairy Bulbs',
            'Custom Neon Party Sign',
            'Floor Poufs & Informal Seating',
            'Appetizer Finger Food Platters',
            'Bluetooth Party Sound Tower',
          ],
          suggestedAddons: [
            'Ice Trough & Cocktail Glasses Kit',
            'Post-Party House Cleaning Crew',
            'Live Charcoal Tandoor Skewers',
          ],
          organizerTip: 'Effortless setup for intimate 15–30 guest gatherings without cluttering your apartment or damaging walls.',
        };
      }
      if (tier === 'luxury') {
        return {
          tier: 'luxury',
          tierName: 'VIP Lounge Experience',
          tagline: 'Private club atmosphere with flair mixologists, live BBQ and party DJ lighting',
          section1: 'Full Ambient RGB LED Wash & Fairy Light Canopy, Custom Illuminated Acrylic Bar Counter, Neon Photo Backdrop with Greenery Wall',
          section2: 'Plush White Leatherette Lounge Couches, Cocktail High-Tables with LED Coasters, Dedicated Terrace/Backyard Chillout Zone',
          section3: 'Live Chef-Manned Charcoal Barbecue & Wood-Fired Pizza Counter, Gourmet Finger Foods, Premium Craft Mixology Cocktail Bar',
          section4: 'Private Club DJ with Moving Beam Lights & Low Smoke, 2 Professional Flair Bartenders, 2 Uniformed Party Servers, End-of-Night Deep Clean Crew',
          includedItems: [
            'Full Ambient RGB LED & Fairy Light Canopy',
            'Illuminated Acrylic Bar Counter',
            'Greenery Photo Wall with Custom Neon',
            'Plush Lounge Couches & High Tables',
            'Live BBQ & Wood-Fired Pizza Counter',
            'Craft Cocktail Mixology Bar',
            'Private Party DJ & Dance Lights',
            '2 Flair Bartenders & Uniformed Servers',
            'End-of-Night House Cleaning Crew',
          ],
          suggestedAddons: [
            'Midnight Cold Pyro Sparkler Fountains',
            'Acoustic Live Singer / Guitarist Pre-DJ',
            'Dedicated Valet Parking for Guests',
          ],
          organizerTip: 'Turns any apartment, terrace, or farmhouse into an exclusive private club night. Zero host stress from prep to post-cleanup.',
        };
      }
      // Standard
      return {
        tier: 'standard',
        tierName: 'Recommended Standard',
        tagline: 'The ideal house party setup with live tandoor, cocktails, and great music',
        section1: 'Bistro Fairy Bulb Canopy, 1 Neon Party Sign, Portable Bar Counter with Ice Chest',
        section2: 'Cocktail High-Tables for standing crowd, Floor Poufs & Terrace Rugs',
        section3: 'Live Tandoor & Grill Counter (Paneer/Chicken Skewers, Sliders, Dips) + Mocktail/Cocktail Station',
        section4: 'Party Sound Tower with Moving Party Lights, 1 Certified Bartender / Mixologist',
        includedItems: [
          'Bistro Fairy Light Canopy',
          'Custom Neon Party Sign',
          'Portable Bar Counter with Ice Chest',
          'Cocktail High-Tables & Floor Rugs',
          'Live Tandoor & Grill Counter',
          'Mocktail / Cocktail Station',
          'Party Sound System with Lights',
          '1 Certified Bartender / Mixologist',
        ],
        suggestedAddons: [
          'Post-Party Deep Clean Crew',
          'Second Bartender for 40+ Guests',
          'Live Pasta / Chaat Station',
        ],
        organizerTip: 'Nagpur favorites—keeps the food hot and freshly grilled while the host enjoys drinks with guests.',
      };

    case 'pooja':
      if (tier === 'budget') {
        return {
          tier: 'budget',
          tierName: 'Smart Essentials',
          tagline: 'Respectful, authentic Vedic pooja setup for intimate home rituals',
          section1: 'Fresh Marigold Altar Backdrop, Doorway Mango Leaf Toran, Authentic Copper Hawan Kund, Brass Samai Lamps',
          section2: 'White-Sheeted Floor Mattresses (Gaddi) for 25–40 guests, 2 Low Wooden Chowkis (Paats)',
          section3: 'Pure-Veg Satvik Prasad Feast (Maharashtrian Kesar Shira, Chana Masala, Puri, Boondi Ladoo)',
          section4: 'Soft Devotional Background Audio, Complete Pre-Packaged Vedic Hawan Samagri Kit',
          includedItems: [
            'Fresh Marigold Altar Backdrop',
            'Doorway Mango Leaf Torans',
            'Copper Hawan Kund Setup',
            'Floor Mattresses (Gaddi) with White Sheets',
            'Low Wooden Chowkis (Paats)',
            'Satvik Prasad Bhojan',
            'Vedic Samagri Kit Included',
          ],
          suggestedAddons: [
            'Panditji Arrangement Assistance',
            'Chairs for Elderly Family Members',
            'Banana Stems Entrance Decor',
          ],
          organizerTip: 'Ideal for Griha Pravesh, Satyanarayan, and Vastu Shanti where tradition and sacred purity are the priority.',
        };
      }
      if (tier === 'luxury') {
        return {
          tier: 'luxury',
          tierName: 'Royal Mangal Darbar',
          tagline: 'Grand Vedic darbar with temple brass work, live shehnai troupe & royal satvik banquet',
          section1: 'Carved Wooden Temple Mandap draped in 1,000+ Fresh Fragrant Tuberose & Dutch Marigolds, Pure Brass Urli Floating Diyas, Intimate Hawan Yagya Altar, Rangoli with Rose Petals',
          section2: 'Plush Carpeted Hall with Silk-Bordered Floor Gaddi Mattresses, 10 Low Wooden Pooja Paats with Silver Thalis, 30 Banquet Cushioned Chairs for Senior Relatives',
          section3: 'Grand Royal Satvik Feast (Puran Poli with Ghee, Masale Bhaat, Mattha, Katachi Amti, 3 Sabzis, Basundi & Fresh Jalebi Bar), Brass Thali Service or Banana Leaf Service',
          section4: 'Live Nagpur Shehnai & Dholak Mangal Vadya Troupe for morning entry, Acoustically Tuned Soft PA with Lapel Mic for Panditji, Sacred Rituals Video Documentary',
          includedItems: [
            'Carved Wooden Temple Mandap',
            '1,000+ Fresh Tuberose & Marigolds Decor',
            'Pure Brass Urlis & Hawan Kund',
            'Silk-Bordered Floor Mattresses',
            'Cushioned Chairs for Elders',
            'Grand Royal Satvik Bhojan Feast',
            'Live Shehnai & Mangal Vadya Troupe',
            'Soft Audio with Panditji Lapel Mic',
            'Pooja Video & Portrait Shoot',
          ],
          suggestedAddons: [
            'Silver Pooja Samagri Kit',
            'Entrance Floral Arch with Bells',
            'Dedicated Prasad Pack Gift Boxes',
          ],
          organizerTip: 'Turns a new home or ancestral hall into an auspicious temple sanctuary with divine acoustics and authentic food.',
        };
      }
      // Standard
      return {
        tier: 'standard',
        tierName: 'Recommended Standard',
        tagline: 'Complete traditional setup with fresh marigold mandap, hawan kund and prasad feast',
        section1: 'Fresh Yellow & Orange Marigold Altar, Copper Hawan Kund, Brass Samai Lamps, Doorway Floral Torans',
        section2: 'Clean White Floor Mattresses (Gaddi) + 4 Low Wooden Chowkis (Paats) + 15 Chairs for Seniors',
        section3: 'Traditional Maharashtrian Satvik Bhojan (Shira, Puri, Batata Sukhi Bhaji, Dal Bhaat, Koshimbir & Ladoo)',
        section4: 'Soft Distributed PA System with Wireless Mic for Panditji, Complete Vedic Samagri Kit',
        includedItems: [
          'Fresh Marigold & Floral Altar',
          'Copper Hawan Kund Setup',
          'Doorway Toran & Rangoli',
          'Floor Gaddi Seating + Chairs for Seniors',
          'Traditional Satvik Bhojan Feast',
          'Soft PA System with Panditji Mic',
          'Complete Hawan Samagri Kit',
        ],
        suggestedAddons: [
          'Live Mangal Vadya / Shehnai Entry',
          'Ritual Photographer (2 Hours)',
          'Sweet Box Hampers for Guests',
        ],
        organizerTip: 'Nagpur’s most booked pooja setup. Everything from samagri to prasad is coordinated smoothly without hassle.',
      };

    case 'birthday':
      if (tier === 'budget') {
        return {
          tier: 'budget',
          tierName: 'Smart Essentials',
          tagline: 'Chic balloon ring arch, neon sign and cake plinths setup in under 90 minutes',
          section1: 'Pastel & Chrome Double-Layer Balloon Ring Arch, Custom Name LED Neon Sign, 2 Cake Plinths',
          section2: 'Living Room / Hall Backdrop Setup (No wall damage, free-standing structure)',
          section3: 'Hot Finger Food Snacks (Mini Pizza, Spring Rolls, Cheese Balls) + Soft Drinks & Cake Service',
          section4: 'Bluetooth High-Power Party Speaker with Wireless Mic for Birthday Toast',
          includedItems: [
            'Pastel Chrome Balloon Ring Arch',
            'Custom LED Neon Sign',
            '2 Cake Plinths & Cake Stand',
            'Party Finger Food Snacks',
            'Bluetooth Party Speaker with Mic',
          ],
          suggestedAddons: [
            'Live Popcorn & Cotton Candy Cart',
            'Kids Magic Show & Balloon Twister',
            'Candid Cake Cutting Photographer',
          ],
          organizerTip: 'Clean, hassle-free party setup. Quick installation and completely self-supporting frames.',
        };
      }
      if (tier === 'luxury') {
        return {
          tier: 'luxury',
          tierName: 'Grand Milestone Pod',
          tagline: 'Immersive theme universe with interactive entertainers, gourmet counters and 4K memories',
          section1: 'Giant 3D Character or Floral Theme Backdrop (Jungle/Barbie/Superhero/Gatsby), Organic Metallic Balloon Cascades, 3 Ribbed Plinths with Designer Cake Table, Personalized Neon Sign',
          section2: 'Themed Photo-Op Zone with Carpet Walkway, Velvet Ropes & Designer Seating for VIP Guests',
          section3: 'Live Nagpur Street Chaat Counter (Pani Puri, Dahi Papdi), Live Pasta & Wood-Fired Pizza Bar, Belgian Waffle & Gelato Station, Custom Kids Bento Meal Boxes',
          section4: 'Professional Comedy Magic Show, Airbrush Tattoo Artist, Kids Games Coordinator with Prizes, Party DJ with Moving Club Lights, 3-Hour Candid Photographer & 4K Reel Cinematographer',
          includedItems: [
            '3D Theme Custom Backdrop',
            'Organic Metallic Balloon Cascade',
            '3 Ribbed Cake Plinths',
            'Themed Photo-Op Walkway',
            'Live Chaat & Pasta Stations',
            'Gelato & Waffle Dessert Bar',
            'Kids Magic Show & Games Coordinator',
            'Airbrush Tattoo & Face Painter',
            'Party DJ with Club Lights',
            'Candid Photo & 4K Reel Video',
          ],
          suggestedAddons: [
            'Giant Inflatable Castle / Trampoline',
            'Personalized Return Gift Hampers',
            'Cold Pyro Fountains for Cake Cutting',
          ],
          organizerTip: 'Unforgettable milestone celebration for 1st, 18th, 21st, 50th, or themed kids birthdays.',
        };
      }
      // Standard
      return {
        tier: 'standard',
        tierName: 'Recommended Standard',
        tagline: 'The most popular birthday package with balloon arch, live chaat, magic and DJ',
        section1: 'Double-Layered Pastel Balloon Arch with Custom Name Neon Sign, 3 Cylinder Cake Plinths, Welcome Easel Stand',
        section2: 'Free-Standing Party Zone Layout with Cake Cutting Area and Guest Seating',
        section3: 'Live Chaat & Snack Counter (Pani Puri, Sev Puri, Sliders, Fries, Cupcakes) + Mocktail Punch Station',
        section4: 'Kids Magic Show & Balloon Twisting, DJ with Dance Floor Lights, 2-Hour Portrait Photographer',
        includedItems: [
          'Pastel Balloon Ring Arch',
          'Custom Name Neon Sign',
          '3 Cylinder Cake Plinths',
          'Live Chaat & Snack Counters',
          'Mocktail Punch Station',
          'Interactive Magic Show',
          'Party DJ with Dance Lights',
          '2-Hour Portrait Photographer',
        ],
        suggestedAddons: [
          'Cotton Candy & Popcorn Machine',
          'Theme Cake Recommendation',
          'Instant Photo Magnet Printing',
        ],
        organizerTip: 'Balanced fun for both kids and parents. Keeps guests thoroughly entertained and well fed.',
      };

    case 'baby_family':
      if (tier === 'luxury') {
        return {
          tier: 'luxury',
          tierName: 'Royal Matriarch Gala',
          tagline: 'Ornate fresh flower swing, handcrafted floral jewelry & gourmet family banquet',
          section1: 'Double Royal Floral Swing embellished with imported orchids, roses & gypsophila, Pastel Organic Balloon Cloud Arch, Personalized Name Sign',
          section2: 'Carpeted Seating Area with Low Wooden Paats, Velvet Cushions & Dedicated Photo Lounge',
          section3: 'Traditional Royal Maharashtrian Dohale Feast (Puran Poli, Basundi, Kothimbir Vadi, 4 Sabzis, Pulao) + High-Tea Mocktails Bar',
          section4: 'Handcrafted Real Flower Jewelry Set (Necklace, Earrings, Maang Tikka, Bajuband), Traditional Ooti Bharane Brass Thali Kit, Candid Family Photographer & 4K Teaser Video',
          includedItems: [
            'Royal Fresh Flower Swing Decor',
            'Pastel Balloon Cloud Arch',
            'Low Paats & Velvet Cushions',
            'Royal Maharashtrian Feast',
            'Handcrafted Flower Jewelry Set',
            'Ooti Bharane Brass Thali Kit',
            'Candid Photo & 4K Video Teaser',
          ],
          suggestedAddons: [
            'Live Shehnai Morning Welcome Troupe',
            'Live Kulfi & Mithai Bar',
            'Welcome Easel with Maternity Portraits',
          ],
          organizerTip: 'Unforgettable memory for the mother-to-be and grandparents. High-touch cultural authenticity.',
        };
      }
      return {
        tier: 'standard',
        tierName: 'Recommended Standard',
        tagline: 'Floral swing, pastel clouds, traditional feast and family photography',
        section1: 'Floral Swing Setup with Marigolds and Roses, Pastel Balloon Cloud Arch, Welcome Board',
        section2: 'Comfortable Seating for Family & Relatives, Floor Rugs & Low Wooden Paats',
        section3: 'Traditional Sweet Feast & Snacks Buffet (Shira, Puri, Batata Bhaji, Gulab Jamun, Tea/Coffee)',
        section4: 'Fresh Flower Jewelry for Mom-to-Be, Family Portrait Photographer (2 Hours)',
        includedItems: [
          'Fresh Floral Swing Setup',
          'Pastel Balloon Cloud Arch',
          'Family Seating Arrangement',
          'Traditional Sweet Feast & Snacks',
          'Fresh Flower Jewelry Set',
          'Family Portrait Photographer',
        ],
        suggestedAddons: [
          'Live Chaat Station',
          'Baby Milestone Memory Wall',
          'Return Gift Favor Boxes',
        ],
        organizerTip: 'The sweet spot for Godh Bharai, Dohale Jevan, and Naming Ceremonies across Nagpur.',
      };

    case 'wedding':
    default:
      if (tier === 'budget') {
        return {
          tier: 'budget',
          tierName: 'Smart Essentials',
          tagline: 'Clean lawn canopy, elegant floral mandap and traditional wedding feast',
          section1: '4-Pillar Floral Mandap with Marigold & Rose Torans, Varmala Stage Backdrop, Entry Arch',
          section2: 'Open-Air Lawn Canopy with Halogen Keylights, 100 Cushioned Banquet Chairs with White Covers',
          section3: 'Pure-Veg Traditional Wedding Buffet (1 Welcome Drink, 2 Starters, Dal Makhani, Paneer Gravy, Seasonal Sabzi, Pulao, Naan/Roti, Gulab Jamun)',
          section4: 'Baarat Sound Vehicle with Wireless Audio, Moving Lights on Stage, 1 Candid Photographer',
          includedItems: [
            '4-Pillar Floral Mandap',
            'Varmala Stage Backdrop',
            'Open-Air Lawn Canopy Tent',
            'Banquet Chairs with White Covers',
            'Pure-Veg Wedding Buffet',
            'Baarat Sound Vehicle',
            'Stage Lighting & Photographer',
          ],
          suggestedAddons: [
            'Puneri Dhol Tasha Troupe',
            'Cold Pyro for Varmala Moment',
            'Live Chaat Street Counters',
          ],
          organizerTip: 'Focuses on the core wedding essentials without unneeded fluff. Great for 100–250 guests.',
        };
      }
      if (tier === 'luxury') {
        return {
          tier: 'luxury',
          tierName: 'Royal Palace Grandeur',
          tagline: 'Clear-span AC German Hangar, carved temple mandap, celebrity DJ & master chef gala',
          section1: 'Grand Carved Royal Mandap with Exotic Lilies, Orchids & Red Dutch Roses, 100ft Floral Entrance Tunnel with Crystal Chandeliers, Sangeet LED Stage with Moving Beam Towers',
          section2: 'All-Weather AC German Hangar Structure with Velvet Ceiling Drapes, Round Banquet Tables with Gold Tiffany Chairs & Floral Centerpieces',
          section3: 'Grand Royal Banquet by Master Chefs (5 Welcome Cocktails/Mocktails, 8 Live Starters, Chaat Bazaar, 12 Main Course Specialties, Artisanal Bread Oven, 6-Dessert Mithai & Gelato Bar)',
          section4: 'Concert JBL VTX Line-Array Sound Towers, 12-Member Energetic Puneri Dhol Tasha Pathak, Cold Pyro Fountains & Heavy Dry-Ice Low Fog for Couple Entry, 4 Security Bouncers & 6 Valet Drivers, 4-Person 4K Drone & Candid Cinematography Crew',
          includedItems: [
            'AC German Hangar Banquet Tent',
            'Carved Royal Exotic Flower Mandap',
            '100ft Chandelier Floral Entryway',
            'Round Tables with Gold Tiffany Chairs',
            'Grand Royal Multi-Cuisine Banquet',
            'Concert JBL Line-Array Towers',
            '12-Member Puneri Dhol Pathak',
            'Cold Pyro & Low Fog Cloud Walking',
            '4 Security Bouncers & Valet Drivers',
            '4K Drone Cinematography Crew',
          ],
          suggestedAddons: [
            'Live Shehnai Mangal Vadya Troupe',
            'Celebrity Wedding Host / Anchor',
            'LED Dance Floor with Visual Visuals',
          ],
          organizerTip: 'The pinnacle of luxury wedding execution in Nagpur. Flawless all-weather climate control and 5-star hospitality.',
        };
      }
      // Standard
      return {
        tier: 'standard',
        tierName: 'Recommended Standard',
        tagline: 'Complete wedding setup with floral mandap, grand buffet, Sangeet DJ and dhol',
        section1: 'Royal Mandap with Fresh Flowers & Crystals, Stage Backdrop with Floral Framing, Entryway Archway',
        section2: 'Weatherproof Lawn Canopy / Banquet Setup, 200 Banquet Chairs with Covers, Buffet Food Counters',
        section3: 'Grand Pure-Veg Multi-Cuisine Buffet with Live Chaat & Dessert Bar (Paneer, Dal, Sabzis, Breads, Ice Cream)',
        section4: 'Concert DJ & Sound Stage with Moving Heads, Puneri Dhol for Baarat Entry, 2 Security Bouncers + Valet Drivers, Full Wedding Photo & Video Crew',
        includedItems: [
          'Royal Mandap with Fresh Flowers',
          'Stage Backdrop & Floral Framing',
          'Weatherproof Lawn Canopy / Setup',
          'Grand Pure-Veg Buffet with Chaat',
          'Concert DJ & Sound Stage',
          'Puneri Dhol Baarat Entry',
          '2 Security Bouncers & Valet',
          'Photo & Video Coverage',
        ],
        suggestedAddons: [
          'Cold Pyro Sparklers for Varmala',
          'Live Jalebi & Rabdi Station',
          '4K Drone Aerial Coverage',
        ],
        organizerTip: 'Nagpur’s benchmark wedding blueprint. Handles everything from baarat arrival to pheras and dinner smoothly.',
      };
  }
}
