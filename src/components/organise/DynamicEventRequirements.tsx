'use client';

import React from 'react';
import {
  FileText,
  Sliders,
  Check,
  Plus,
  Sparkles
} from 'lucide-react';
import { EventArchetype } from '@/lib/data/occasionsData';
import AIShortlistAssistant from './AIShortlistAssistant';

interface DynamicRequirementsProps {
  archetype: EventArchetype;
  eventName: string;
  guestCount?: string;
  requirements: {
    section1: string; // Specific setup (AV / Mandap / Party setup / Balloon theme / etc.)
    section2: string; // Seating / Tent / Structure / Layout
    section3: string; // Food / Catering / Bar
    section4: string; // Entertainment / Staffing / Audio
    additionalNotes: string;
  };
  onChange: (key: string, value: string) => void;
  onApplyBlueprint?: (blueprint: {
    section1: string;
    section2: string;
    section3: string;
    section4: string;
  }) => void;
}

export default function DynamicEventRequirements({
  archetype,
  eventName,
  guestCount = '50 - 150 guests',
  requirements,
  onChange,
  onApplyBlueprint,
}: DynamicRequirementsProps) {

  // Dynamic configuration based on archetype
  const config = React.useMemo(() => {
    switch (archetype) {
      case 'corporate':
        return {
          title: 'Corporate Setup & Audio-Visual Requirements',
          s1Label: '1. Stage, AV & Video Wall Setup',
          s1Placeholder: 'e.g. 16x9ft P3 LED Video Wall, Stage Truss, Podium with Lapel Mics, Projector Screen',
          s1Chips: ['P3 LED Video Wall', 'Podium & Lapel Mics', 'Stage Truss Backdrop', 'Projector & Dual Screens', 'Basic PA System'],
          s2Label: '2. Seating Style & Hall Layout',
          s2Placeholder: 'e.g. Theater style for 150 pax, or Round table cluster banquet',
          s2Chips: ['Theater Style', 'Round Table Banquet (Clusters)', 'Classroom Style with Desks', 'Boardroom U-Shape', 'Cocktail Standing'],
          s3Label: '3. Corporate Catering & Hospitality',
          s3Placeholder: 'e.g. Executive Hi-Tea & snacks, Packed working lunch box, or Multi-cuisine buffet',
          s3Chips: ['Executive Hi-Tea & Snacks', 'Packed Working Lunch Boxes', 'Multi-Cuisine Buffet Lunch', 'Continuous Tea/Coffee Lounge'],
          s4Label: '4. Branding, Logistics & Media',
          s4Placeholder: 'e.g. Registration desk, Standees, Corporate photography, Valet drivers',
          s4Chips: ['Registration Desk & Hostesses', 'Corporate Photographer & Video', 'Branded Stage Backdrop', 'Valet Parking Drivers'],
        };

      case 'house_party':
        return {
          title: 'House Party & Social Gathering Requirements',
          s1Label: '1. Party Setup, Lights & Mood Styling',
          s1Placeholder: 'e.g. Bistro fairy lights, Neon party sign, Chillout floor poufs, Bar counter',
          s1Chips: ['Fairy Lights & Bistro Bulbs', 'Custom Neon Sign', 'Outdoor Bar Counter', 'Cocktail High Tables', 'Lounge Floor Poufs'],
          s2Label: '2. Venue Space & Layout',
          s2Placeholder: 'e.g. Apartment living room, Terrace rooftop, Farmhouse lawn, Poolside',
          s2Chips: ['Apartment Living Room', 'Terrace / Rooftop', 'Lawn / Backyard', 'Farmhouse Villa', 'Poolside'],
          s3Label: '3. Party Food, Snacks & Bar Service',
          s3Placeholder: 'e.g. Live BBQ / Tandoor grill counter, Finger food platters, Cocktail/Mocktail bar',
          s3Chips: ['Finger Food & Starters Platter', 'Live BBQ & Tandoor Counter', 'Cocktail / Mocktail Bar', 'Buffet Dinner Feast'],
          s4Label: '4. Music, Sound & Staffing',
          s4Placeholder: 'e.g. High-bass party bluetooth tower, DJ console, Bartender/Mixologist',
          s4Chips: ['High-Bass Party Bluetooth Tower', 'DJ with Moving Lights', 'Professional Bartender / Mixologist', 'Post-Party Cleaning Crew'],
        };

      case 'pooja':
        return {
          title: 'Pooja Altar, Hawan & Ritual Requirements',
          s1Label: '1. Pooja Mandap, Altar & Hawan Setup',
          s1Placeholder: 'e.g. Fresh marigold & rose altar, Brass hawan kund, Doorway torans & rangoli',
          s1Chips: ['Fresh Marigold & Rose Altar', 'Brass Hawan Kund Setup', 'Doorway Torans & Rangoli', 'Traditional Brass Samai Lamps'],
          s2Label: '2. Guest Seating & Flooring Arrangement',
          s2Placeholder: 'e.g. Floor mattresses (Gaddi) with white sheets, Low wooden chowkis (paats), Chairs for elders',
          s2Chips: ['Floor Mattresses (Gaddi) with White Sheets', 'Low Wooden Chowkis (Paats)', 'Carpet Floor Runners', 'Chairs for Seniors & Elders'],
          s3Label: '3. Traditional Bhojan / Prasad Service',
          s3Placeholder: 'e.g. Satvik pure-veg prasad feast, Maharashtrian bhojan (Puran Poli / Shira), Banana leaf dining',
          s3Chips: ['Satvik Pure-Veg Prasad Feast', 'Maharashtrian Bhojan (Puran Poli / Shira)', 'Banana Leaf Service', 'Hi-Tea & Sweets Box'],
          s4Label: '4. Sacred Audio & Panditji Coordination',
          s4Placeholder: 'e.g. Soft distributed speakers with collar mic for Panditji, Live Shehnai, Bhajan tracks',
          s4Chips: ['Soft Sound with Panditji Collar Mic', 'Live Mangal Vadya / Shehnai', 'Devotional Bhajan Playlist', 'Samagri Kit Needed'],
        };

      case 'birthday':
        return {
          title: 'Birthday Theme, Entertainment & Treats',
          s1Label: '1. Theme Backdrop & Cake Table Styling',
          s1Placeholder: 'e.g. Organic pastel balloon arch, Custom name neon sign, Cylinder cake plinths, Theme cutouts',
          s1Chips: ['Pastel Chrome Balloon Arch', 'Custom Name LED Neon Sign', 'Cylinder Cake Plinths', 'Theme Backdrop (Jungle / Barbie / Superhero)', 'Floral Ring Arch'],
          s2Label: '2. Setup Space / Venue Area',
          s2Placeholder: 'e.g. Home living room, Society clubhouse, Restaurant banquet, Terrace',
          s2Chips: ['Home Living Room', 'Society Clubhouse', 'Restaurant Private Hall', 'Outdoor Terrace / Lawn'],
          s3Label: '3. Snacks, Cake & Food Stalls',
          s3Placeholder: 'e.g. Live chaat station, Popcorn & cotton candy machine, Kids meal boxes, Party buffet',
          s3Chips: ['Live Chaat & Snacks Station', 'Popcorn & Cotton Candy Cart', 'Kids Meal Boxes', 'Full Party Dinner Buffet'],
          s4Label: '4. Entertainment & Photography',
          s4Placeholder: 'e.g. Kids magic show & balloon twisting, Tattoo artist, DJ party lights, Candid photographer',
          s4Chips: ['Kids Magic Show & Balloon Twisting', 'Tattoo Artist & Face Painter', 'Party DJ with Dance Lights', '2-Hour Candid Portrait Shoot'],
        };

      case 'baby_family':
        return {
          title: 'Celebration Focal Setup & Family Hospitality',
          s1Label: '1. Main Focal Setup & Backdrop',
          s1Placeholder: 'e.g. Traditional ornate floral swing, Pastel balloon clouds, Cradle floral styling',
          s1Chips: ['Traditional Ornate Floral Swing', 'Pastel Balloon Clouds', 'Cradle Floral Styling', 'Maternity Portrait Backdrop', 'Felicitation Stage'],
          s2Label: '2. Accessories & Traditional Styling',
          s2Placeholder: 'e.g. Handcrafted fresh flower jewelry set, Ooti bharane brass thali, Welcome easel',
          s2Chips: ['Handcrafted Fresh Flower Jewelry', 'Ooti Bharane Brass Thali Kit', 'Welcome Easel Signboard', 'Carpet Runners & Seating'],
          s3Label: '3. Hospitality & Traditional Dining',
          s3Placeholder: 'e.g. Traditional sweet feast, Hi-tea snacks buffet, Full family lunch',
          s3Chips: ['Traditional Sweet Bhojan & Prasad', 'Hi-Tea Snacks Buffet', 'Full Family Lunch/Dinner', 'Live Mocktail Station'],
          s4Label: '4. Music, Sound & Memories',
          s4Placeholder: 'e.g. Soft acoustic melodies, Family candid photographer, Nostalgic video montage',
          s4Chips: ['Family Candid Photographer', 'Soft Acoustic Melodies', '4K Drone Reel', 'Nostalgic Photo Slideshow'],
        };

      case 'wedding':
        return {
          title: 'Wedding Setup, Decor & Hospitality Specifications',
          s1Label: '1. Decor Style & Sacred Stage',
          s1Placeholder: 'e.g. Royal mandap with fresh flowers, Sangeet LED dance floor, Haldi floral swing',
          s1Chips: ['Royal Mandap with Fresh Exotic Flowers', 'Sangeet LED Dance Floor & Truss', 'Haldi Floral Swing & Urli', 'Grand Entry Floral Walkway'],
          s2Label: '2. Tent & Structural Setup',
          s2Placeholder: 'e.g. 60x100ft AC German Hangar, Open-air lawn canopy, Shamiana, Indoor hall setup',
          s2Chips: ['AC German Hangar Tent', 'Open-Air Lawn Canopy', 'Waterproof Traditional Shamiana', 'No Tent (Indoor Banquet Hall)'],
          s3Label: '3. Catering & Hospitality Services',
          s3Placeholder: 'e.g. Pure-veg grand buffet with live chaat, Maharashtrian feast, Cocktail bar',
          s3Chips: ['Pure-Veg Multi-Cuisine Grand Buffet', 'Live Chaat & Street Food Bars', 'Traditional Maharashtrian Feast', 'Dessert & Mocktail Bar'],
          s4Label: '4. Audio, Special FX & Security Crew',
          s4Placeholder: 'e.g. Concert JBL line arrays, Baarat Puneri dhol, Moving beam lasers, 2+ security bouncers',
          s4Chips: ['Concert Line-Array Audio', 'Baarat Puneri Dhol & Tasha', 'Moving Beam Lasers & Cold Pyro', '2+ Security Bouncers & Valet'],
        };

      case 'general':
      default:
        return {
          title: 'Event Requirements & Setup Specifications',
          s1Label: '1. Main Stage & Decor Requirements',
          s1Placeholder: 'e.g. Stage backdrop, floral styling, lighting, tables, display screens',
          s1Chips: ['Stage Backdrop & Lighting', 'Fresh Floral Styling', 'Balloon / Theme Setup', 'Display Screens / AV'],
          s2Label: '2. Structure, Tent or Seating Layout',
          s2Placeholder: 'e.g. German hangar, lawn canopy, banquet chairs, classroom seating',
          s2Chips: ['Lawn Canopy / Tent', 'Banquet Chairs & Tables', 'Indoor Hall Arrangement', 'No Structure Needed'],
          s3Label: '3. Catering & Food Preferences',
          s3Placeholder: 'e.g. Pure-veg buffet, Hi-tea snacks, Live street food counters',
          s3Chips: ['Pure-Veg Buffet Feast', 'Hi-Tea Snacks & Beverages', 'Live Food Counters', 'Self-Arranged (No Food)'],
          s4Label: '4. Sound, Equipment & Staffing',
          s4Placeholder: 'e.g. PA sound system & mics, DJ console, Event coordinator, Security bouncers',
          s4Chips: ['PA Sound System & Mics', 'DJ & Party Lighting', 'Event Coordinator / Host', 'Security Bouncers'],
        };
    }
  }, [archetype]);

  const handleChipClick = (sectionKey: 'section1' | 'section2' | 'section3' | 'section4', chipText: string) => {
    const current = requirements[sectionKey] || '';
    if (current.includes(chipText)) {
      // remove chip text
      const updated = current
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s && s !== chipText)
        .join(', ');
      onChange(sectionKey, updated);
    } else {
      // add chip text
      const updated = current ? `${current}, ${chipText}` : chipText;
      onChange(sectionKey, updated);
    }
  };

  const handleApplyBlueprint = (bp: {
    section1: string;
    section2: string;
    section3: string;
    section4: string;
  }) => {
    onChange('section1', bp.section1);
    onChange('section2', bp.section2);
    onChange('section3', bp.section3);
    onChange('section4', bp.section4);
    if (onApplyBlueprint) {
      onApplyBlueprint(bp);
    }
  };

  const hasAnyFilled =
    Boolean(requirements.section1 || requirements.section2 || requirements.section3 || requirements.section4);

  return (
    <div className="space-y-4">
      {/* 1. AI SHORTLIST ASSISTANT (Curates the list so client can review & edit!) */}
      <AIShortlistAssistant
        eventName={eventName}
        archetype={archetype}
        guestCount={guestCount}
        onApplyBlueprint={handleApplyBlueprint}
      />

      {/* 2. EDITABLE REQUIREMENTS SECTION */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#F8F9FA] border border-stone-200/90 space-y-5">
        <div className="flex items-center justify-between border-b border-stone-200/80 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-[#E23744]" />
                <span>Customise Your Requirements Checklist</span>
              </h3>
              {hasAnyFilled && (
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/90 px-2 py-0.5 rounded-full">
                  Editable Checklist
                </span>
              )}
            </div>
            <p className="text-[11px] text-stone-500 mt-0.5">
              Review and tweak your requirements. You can click suggestions, type your own specifics, or remove anything:
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Section 1 */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-stone-800">
                {config.s1Label}
              </label>
              <span className="text-[10px] text-stone-400">Click to add/remove</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {config.s1Chips.map((chip) => {
                const isSelected = (requirements.section1 || '').includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleChipClick('section1', chip)}
                    className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1 ${
                      isSelected
                        ? 'bg-stone-900 text-white border-stone-900 shadow-2xs font-semibold'
                        : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />}
                    <span>{chip}</span>
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={requirements.section1}
              onChange={(e) => onChange('section1', e.target.value)}
              placeholder={config.s1Placeholder}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-medium"
            />
          </div>

          {/* Section 2 */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-stone-800">
                {config.s2Label}
              </label>
              <span className="text-[10px] text-stone-400">Click to add/remove</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {config.s2Chips.map((chip) => {
                const isSelected = (requirements.section2 || '').includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleChipClick('section2', chip)}
                    className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1 ${
                      isSelected
                        ? 'bg-stone-900 text-white border-stone-900 shadow-2xs font-semibold'
                        : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />}
                    <span>{chip}</span>
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={requirements.section2}
              onChange={(e) => onChange('section2', e.target.value)}
              placeholder={config.s2Placeholder}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-medium"
            />
          </div>

          {/* Section 3 */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-stone-800">
                {config.s3Label}
              </label>
              <span className="text-[10px] text-stone-400">Click to add/remove</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {config.s3Chips.map((chip) => {
                const isSelected = (requirements.section3 || '').includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleChipClick('section3', chip)}
                    className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1 ${
                      isSelected
                        ? 'bg-stone-900 text-white border-stone-900 shadow-2xs font-semibold'
                        : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />}
                    <span>{chip}</span>
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={requirements.section3}
              onChange={(e) => onChange('section3', e.target.value)}
              placeholder={config.s3Placeholder}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-medium"
            />
          </div>

          {/* Section 4 */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-stone-800">
                {config.s4Label}
              </label>
              <span className="text-[10px] text-stone-400">Click to add/remove</span>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {config.s4Chips.map((chip) => {
                const isSelected = (requirements.section4 || '').includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleChipClick('section4', chip)}
                    className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all cursor-pointer flex items-center gap-1 ${
                      isSelected
                        ? 'bg-stone-900 text-white border-stone-900 shadow-2xs font-semibold'
                        : 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />}
                    <span>{chip}</span>
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={requirements.section4}
              onChange={(e) => onChange('section4', e.target.value)}
              placeholder={config.s4Placeholder}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-medium"
            />
          </div>

          {/* Additional Notes */}
          <div className="space-y-1.5 pt-1">
            <label className="block text-xs font-bold text-stone-800">
              Additional Notes or Special Instructions
            </label>
            <textarea
              rows={2}
              value={requirements.additionalNotes}
              onChange={(e) => onChange('additionalNotes', e.target.value)}
              placeholder="Any other details, specific timings, preferred color theme, or special requests..."
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:border-black font-medium resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
