import golfGlovesImg from '../assets/images/golf_glove_1.png';
import fishingApparelImg from '../assets/images/fishing_apparel_9.png';
import workGlovesImg from '../assets/images/work_glove_1.png';
import mechanicsGlovesImg from '../assets/images/mechanics_glove_1.png';
import tacticalPoliceGlovesImg from '../assets/images/blank_police_glove_1792247591145.jpg';
import motorcarsGlovesImg from '../assets/images/blank_racing_glove_1792247541163.jpg';
import cg1Img from '../assets/images/cg1.png';
import cyclingGlovesImg from '../assets/images/cycling_gloves_safetyline_10.png';
import roadCyclingImg from '../assets/images/blank_road_cycling_1792247567857.jpg';
import weightLiftingImg from '../assets/images/weight_lifting_1.png';
import tacticalGlovesImg from '../assets/images/blank_tactical_glove_1792247540904.jpg';
import carRacingImg from '../assets/images/blank_racing_glove_1792247541163.jpg';

export type GearwearGroup = 'tactical' | 'car' | 'athletic';

export interface GearwearWindow {
  id: string;
  slug: string;
  group: GearwearGroup;
  groupLabel: string;
  title: string;
  shortTitle: string;
  badge: string;
  minorDetail: string;
  tagline: string;
  description: string;
  image: string;
  heroImage?: string;
  features: string[];
  specs: { label: string; value: string }[];
  routePath: string;
  codePrefix: string;
  themeColor: string;
  iconName: 'ShieldAlert' | 'Bike' | 'Flame' | 'Dumbbell' | 'Wrench' | 'Fish' | 'Car' | 'Compass';
}

export const GEARWEAR_WINDOWS: GearwearWindow[] = [
  // ==========================================
  // TACTICAL GLOVES CATEGORIES (5 Categories)
  // ==========================================
  {
    id: 'golf-gloves',
    slug: 'golf-gloves',
    group: 'tactical',
    groupLabel: 'Tacticals Series',
    title: 'Golf Gloves',
    shortTitle: 'Golf Gloves',
    badge: 'Tour Precision',
    minorDetail: 'Cabretta leather golf gloves manufactured for touring, retail, and private-label export.',
    tagline: 'Cabretta Leather Golf Gloves Manufacturer for Global Brands',
    description: 'Safety Line is a direct golf gloves manufacturer crafting Grade-AAA Cabretta leather and all-weather golf gloves in Sialkot for wholesale distribution across the USA, UK, and Europe. Press-cut consistency, micro-perforated ventilation, and custom Velcro tab branding.',
    image: golfGlovesImg,
    features: [
      'Grade-AAA Ethiopian & Indonesian Cabretta leather for supple second-skin fit',
      'Micro-perforation arrays across fingers for rapid sweat dispersion',
      'Angled ergonomic Velcro tab closure with elasticized wrist contouring',
      'Reinforced palm heel pad for extended durability across 100+ rounds'
    ],
    specs: [
      { label: 'Leather Grade', value: '0.45mm AAA Cabretta' },
      { label: 'Closure', value: 'Comfort-Tab Velcro' },
      { label: 'Weather Rating', value: 'All-Weather Hydrophobic' }
    ],
    routePath: '/gearwear/golf-gloves',
    codePrefix: 'GW-GG',
    themeColor: '#0B3D3B',
    iconName: 'Compass'
  },
  {
    id: 'fishing-apparel',
    slug: 'fishing-apparel',
    group: 'tactical',
    groupLabel: 'Tacticals Series',
    title: 'Fishing Apparel',
    shortTitle: 'Fishing Apparel',
    badge: 'Marine Kevlar®',
    minorDetail: 'Puncture-resistant marine & fishing apparel and protective gloves with wet-grip palms.',
    tagline: 'Marine & Offshore Fishing Apparel & Protective Gloves Manufacturer',
    description: 'Sports gear and apparel manufacturer producing cut- and puncture-resistant marine fishing apparel and gloves for offshore angling, leader handling, and wet-deck performance in North American and European coastal markets.',
    image: fishingApparelImg,
    features: [
      'Sublimated quick-dry fishing jerseys & collared polos with custom OEM artwork',
      'Puncture-resistant Kevlar® & silicone scale-grip marine fishing gloves',
      'Breathable long-sleeve, raglan thumbhole, and fingerless sun-protection styles',
      'All-weather insulated and convertible 2-finger gloves for cold-water angling'
    ],
    specs: [
      { label: 'Apparel Knit', value: 'Breathable Sublimated Poly' },
      { label: 'Grip Matrix', value: 'Silicone Scale & Anti-Slip' },
      { label: 'OEM Options', value: 'Custom Prints & Private Label' }
    ],
    routePath: '/gearwear/fishing-apparel',
    codePrefix: 'GW-FA',
    themeColor: '#0A4B54',
    iconName: 'Fish'
  },
  {
    id: 'work-gloves',
    slug: 'work-gloves',
    group: 'tactical',
    groupLabel: 'Tacticals Series',
    title: 'Work Gloves',
    shortTitle: 'Work Gloves',
    badge: 'Industrial Duty',
    minorDetail: 'Industrial work gloves and protective work gloves built from cowhide leather and heavy-duty rigging fabrics.',
    tagline: 'Industrial Work Gloves & Protective Handwear Manufacturer',
    description: 'Direct industrial work gloves and protective work gloves manufacturer producing split cowhide rigger gloves, high-visibility utility styles, and TPR impact styles for construction, logistics, and industrial buyers in the USA, UK, and Europe.',
    image: workGlovesImg,
    features: [
      'Heavy-duty 1.1mm split cowhide leather palm and finger tips',
      'Reinforced keystone thumb design for ergonomic natural movement',
      'Double-stitched stress zones with heat-resistant Kevlar® thread',
      'Snug elastic shirred wrist keeping out gravel, wood chips, and debris'
    ],
    specs: [
      { label: 'Abrasion Level', value: 'EN 388 Level 4 Abrasion' },
      { label: 'Leather Type', value: 'Select Grain Cowhide' },
      { label: 'Seam Construction', value: 'Dual-Bonded Kevlar® Thread' }
    ],
    routePath: '/gearwear/work-gloves',
    codePrefix: 'GW-WG',
    themeColor: '#7A4100',
    iconName: 'Wrench'
  },
  {
    id: 'mechanics-gloves',
    slug: 'mechanics-gloves',
    group: 'tactical',
    groupLabel: 'Tacticals Series',
    title: 'Mechanics Gloves',
    shortTitle: 'Mechanics Gloves',
    badge: 'Workshop TPR',
    minorDetail: 'Protective work gloves with TPR knuckle shields, synthetic leather palms, and workshop dexterity.',
    tagline: 'Workshop Mechanics & Protective Work Gloves Manufacturer',
    description: 'Protective work gloves and mechanics handwear built in Sialkot for automotive repair, machinery maintenance, and fleet service teams across USA, UK, and European distributors, featuring molded TPR impact guards and touchscreen fingertips.',
    image: mechanicsGlovesImg,
    features: [
      'Molded TPR impact protection over knuckles and dorsal metacarpals',
      'Clarino synthetic leather palm offering high tactile tool feedback',
      'EVA foam padding on heel of hand absorbing impact wrench vibrations',
      'Conductive index and thumb pads for automotive diagnostic tablets'
    ],
    specs: [
      { label: 'Impact Defense', value: 'ANSI/ISEA 138 Level 2' },
      { label: 'Palm Material', value: 'Clarino Microfiber' },
      { label: 'Tool Grip', value: 'Silicon Hex Textured' }
    ],
    routePath: '/gearwear/mechanics-gloves',
    codePrefix: 'GW-MG',
    themeColor: '#1A365D',
    iconName: 'Wrench'
  },
  {
    id: 'tactical-police-gloves',
    slug: 'tactical-police-gloves',
    group: 'tactical',
    groupLabel: 'Tacticals Series',
    title: 'Tactical Police Gloves',
    shortTitle: 'Tactical Police',
    badge: 'Law Enforcement',
    minorDetail: 'Molded knuckle shields, cut-resistant inner linings, and articulated goat leather palms.',
    tagline: 'Tactical & Law Enforcement Protective Gloves Manufacturer',
    description: 'Protective gloves manufacturer producing tactical and security handwear with molded knuckle armor, Kevlar® cut-resistant linings, and articulated goat leather palms with custom private-label branding.',
    image: tacticalPoliceGlovesImg,
    features: [
      'Ballistic molded knuckle armor with ventilation exhaust ports',
      'Full Kevlar® cut-resistant palm and finger inner lining (Level 5)',
      'Subdued matte covert hardware with quiet hook-and-loop wrist tab',
      'Laser-textured goat leather palm providing high weapon retention'
    ],
    specs: [
      { label: 'Cut Resistance', value: 'ANSI A5 / EN 388 Level 5' },
      { label: 'Knuckle Armor', value: 'Molded Carbon-Polymer' },
      { label: 'Touchscreen', value: 'Dual-Finger Capacitive' }
    ],
    routePath: '/gearwear/tactical-police-gloves',
    codePrefix: 'GW-TP',
    themeColor: '#0B3D3B',
    iconName: 'ShieldAlert'
  },

  // ==========================================
  // CAR CATEGORIES (2 Categories)
  // ==========================================
  {
    id: 'motorcars-gloves',
    slug: 'motorcars-gloves',
    group: 'car',
    groupLabel: 'Car Categories',
    title: 'Car Racing Gloves',
    shortTitle: 'Car Racing Gloves',
    badge: 'FIA Motorsport 8856',
    minorDetail: 'Fire-retardant aramid racing gloves with external seams and silicone steering wheel grip.',
    tagline: 'Motorsport & Car Racing Sports Gloves Manufacturer',
    description: 'Sports gloves manufacturer crafting circuit, rally, and formula motorsport gloves with double-layer aramid fabrics, external reverse seams, and high-tack silicone palm grids for custom team liveries.',
    image: cg1Img,
    heroImage: cg1Img,
    features: [
      'Double-layer flame-retardant aramid and authentic Nomex® fabric (15s+ direct flame rating)',
      '100% external reverse-seam stitching preventing hand blisters during endurance stints',
      'High-tack silicone palm and finger print calibrated for suede and Alcantara steering wheels',
      'Elasticated extended wrist gauntlet for seamless fire-suit overlap compliance'
    ],
    specs: [
      { label: 'Safety Standard', value: 'FIA 8856-2018 / SFI 3.3/5' },
      { label: 'Thermal Core', value: 'Dual Nomex® Aramid' },
      { label: 'Seam Design', value: '100% External Reverse' },
      { label: 'Grip Matrix', value: 'High-Tack Silicone Grid' }
    ],
    routePath: '/gearwear/motorcars-gloves',
    codePrefix: 'GW-CR',
    themeColor: '#EA2227',
    iconName: 'Car'
  },
  {
    id: 'cycling-gloves',
    slug: 'cycling-gloves',
    group: 'car',
    groupLabel: 'Car Categories',
    title: 'Cycling Gloves',
    shortTitle: 'Cycling Gloves',
    badge: 'Aero Pro Road',
    minorDetail: 'Gel-padded road cycling gloves, breathable mesh backs, and quick-release finger loops.',
    tagline: 'Cycling Gloves Manufacturer for Road, Gravel & MTB Brands',
    description: 'Dedicated cycling gloves manufacturer producing shock-absorbing road cycling gloves, aerodynamic half-finger styles, and all-weather MTB handwear for wholesale brands in the USA, UK, and Europe.',
    image: cyclingGlovesImg,
    features: [
      'Multi-zone anatomical silicone gel pads shielding the ulnar nerve from road chatter',
      '4-way stretch aerodynamic micro-mesh back for continuous evaporative cooling',
      'Finger pull-loops and wrist tab for effortless removal after sweaty rides',
      'Absorbent micro-fleece thumb panel for quick brow sweat clearance'
    ],
    specs: [
      { label: 'Gel Padding', value: 'Multi-Density 5mm Shock Gel' },
      { label: 'Airflow Back', value: 'Laser-Cut Aero Mesh' },
      { label: 'Grip Texture', value: 'Non-Slip Microfiber' }
    ],
    routePath: '/gearwear/cycling-gloves',
    codePrefix: 'GW-CG',
    themeColor: '#FF5A36',
    iconName: 'Bike'
  },

  // ==========================================
  // ATHLETIC & POWER CATEGORIES
  // ==========================================
  {
    id: 'road-cycling-apparel',
    slug: 'road-cycling-apparel',
    group: 'athletic',
    groupLabel: 'Athletic Wear',
    title: 'Road & Cycling Apparel',
    shortTitle: 'Cycling Apparel',
    badge: 'Aero-Speed Pro',
    minorDetail: 'Aerodynamic road cycling jerseys, breathable mesh panels, and 3D gel chamois bib shorts.',
    tagline: 'Road Cycling Apparel & Athletic Teamwear Manufacturer',
    description: 'Direct sportswear and cycling apparel manufacturer supplying aerodynamic jerseys, windproof vests, and Italian Lycra compression bib shorts for clubs and distributors across Europe, UK, and the USA.',
    image: roadCyclingImg,
    features: [
      'Aerodynamic textured sleeve fabrics for boundary-layer airflow reduction',
      'Multi-density anatomical 3D gel chamois with anti-bacterial silver treatment',
      'Micro-porous rapid vapor evaporation matrices (130 GSM featherlight)',
      'UPF 50+ UV solar protection barrier for extended sun exposure'
    ],
    specs: [
      { label: 'Fabric Gauge', value: 'Italian Warp Knit Lycra' },
      { label: 'Chamois', value: 'Multi-Density 120kg/m³ Gel' },
      { label: 'Zippers', value: 'Full-Length YKK Self-Locking' }
    ],
    routePath: '/gearwear/road-cycling-apparel',
    codePrefix: 'GW-RC',
    themeColor: '#FF5A36',
    iconName: 'Bike'
  },
  {
    id: 'weight-lifting',
    slug: 'weight-lifting',
    group: 'athletic',
    groupLabel: 'Athletic Wear',
    title: 'Weight Lifting',
    shortTitle: 'Weight Lifting',
    badge: 'Heavy Powerlifting',
    minorDetail: 'Leather powerlifting belts, wrist wraps, neoprene knee sleeves, and padded gym gloves.',
    tagline: 'Weight Lifting Sports Gloves & Leather Belt Manufacturer',
    description: 'Sports gloves manufacturer producing padded weight lifting gloves, buffalo leather powerlifting belts, and SCR neoprene knee sleeves with private-label embroidery and export packaging.',
    image: weightLiftingImg,
    features: [
      'Top-grain genuine buffalo leather with non-stretch heavy-duty core',
      'Heavy-gauge stainless steel lever and dual-prong buckle hardware',
      'Honey-comb silicone textured palm padding for non-slip bar grip',
      'High-elasticity thumb-loop wrist wraps for maximum joint stability'
    ],
    specs: [
      { label: 'Tensile Load', value: 'Tested up to 500kg Barbell Loads' },
      { label: 'Hardware', value: 'Matte Stainless Steel Lever' },
      { label: 'Thickness', value: '10mm & 13mm Competition Specs' }
    ],
    routePath: '/gearwear/weight-lifting',
    codePrefix: 'GW-WL',
    themeColor: '#0B3D3B',
    iconName: 'Dumbbell'
  }
];

export function getGearwearWindowBySlug(slug: string): GearwearWindow | undefined {
  const normalized = slug.toLowerCase().trim();
  
  // Exact match
  const directMatch = GEARWEAR_WINDOWS.find(w => w.slug === normalized || w.id === normalized);
  if (directMatch) return directMatch;

  // Semantic & Aliased Matches
  if (normalized === 'golf' || normalized === 'golf-glove') {
    return GEARWEAR_WINDOWS.find(w => w.slug === 'golf-gloves');
  }
  if (normalized === 'fish' || normalized === 'fishing' || normalized === 'fish-gloves' || normalized === 'fishing-gloves' || normalized === 'fishing-apparel') {
    return GEARWEAR_WINDOWS.find(w => w.slug === 'fishing-apparel');
  }
  if (normalized === 'work' || normalized === 'working-gloves' || normalized === 'work-glove') {
    return GEARWEAR_WINDOWS.find(w => w.slug === 'work-gloves');
  }
  if (normalized === 'mechanic' || normalized === 'mechanics' || normalized === 'mechanic-gloves') {
    return GEARWEAR_WINDOWS.find(w => w.slug === 'mechanics-gloves');
  }
  if (normalized === 'tactical-police' || normalized === 'police' || normalized === 'tactical-police-gloves' || normalized === 'police-gloves' || normalized === 'tactical-gloves' || normalized === 'tactical') {
    return GEARWEAR_WINDOWS.find(w => w.slug === 'tactical-police-gloves');
  }
  if (normalized === 'motorcar' || normalized === 'motorcars' || normalized === 'motorcars-gloves' || normalized === 'car-racing' || normalized === 'racing' || normalized === 'motorsport') {
    return GEARWEAR_WINDOWS.find(w => w.slug === 'motorcars-gloves');
  }
  if (normalized === 'cycling-gloves' || normalized === 'cycle-gloves' || normalized === 'biking-gloves') {
    return GEARWEAR_WINDOWS.find(w => w.slug === 'cycling-gloves');
  }
  if (normalized === 'cycling' || normalized === 'road-cycling' || normalized === 'cycling-apparel') {
    return GEARWEAR_WINDOWS.find(w => w.slug === 'road-cycling-apparel');
  }
  if (normalized === 'lifting' || normalized === 'weightlifting') {
    return GEARWEAR_WINDOWS.find(w => w.slug === 'weight-lifting');
  }

  return undefined;
}
