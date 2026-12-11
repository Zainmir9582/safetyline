import gymwearImg from '../assets/images/blank_gymwear_set_1792247564534.jpg';
import tshirtsImg from '../assets/images/blank_tshirts_rack_1792247565391.jpg';
import jacketsImg from '../assets/images/blank_tech_jacket_1792247565413.jpg';
import hoodiesImg from '../assets/images/blank_hoodies_rack_1792247566505.jpg';
import tracksuitsImg from '../assets/images/blank_tracksuit_set_1792247567002.jpg';
import fitnessApparelImg from '../assets/images/fitness_apparel_1.png';

export interface AccessoriesWindow {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  minorDetail: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
  specs: { label: string; value: string }[];
  routePath: string;
  codePrefix: string;
  themeColor: string;
}

export const ACCESSORIES_WINDOWS: AccessoriesWindow[] = [
  {
    id: 'gymwear',
    slug: 'gymwear',
    title: 'GymWear',
    shortTitle: 'GymWear',
    badge: 'Active Athletic',
    minorDetail: 'Gymwear & fitness clothing manufacturer producing compression knits and training sets.',
    tagline: 'Gymwear Manufacturer & Conditioning Apparel Supplier',
    description: 'Direct gymwear manufacturer and fitness clothing manufacturer crafting 4-way stretch training sets, seamless compression tops, and moisture-wicking workout garments in Sialkot for private-label brands across the USA, UK, and Europe.',
    image: gymwearImg,
    features: [
      'High-gauge elastic recovery microfiber activewear composite',
      'Ergonomic seamless anti-chafing flatlock construction',
      'Rapid-drying hydrophilic moisture-dispersion channels',
      'Reinforced high-load stress point seaming'
    ],
    specs: [
      { label: 'Fabric Composition', value: '85% Poly-Microfiber, 15% Spandex' },
      { label: 'Weight Gauge', value: '190 GSM High-Tensile Knit' },
      { label: 'Stitching', value: 'Zero-Friction 4-Needle Flatlock' }
    ],
    routePath: '/accessories/gymwear',
    codePrefix: 'ACC-GW',
    themeColor: '#0B3D3B'
  },
  {
    id: 't-shirts',
    slug: 't-shirts',
    title: 'T-shirts',
    shortTitle: 'T-shirts',
    badge: 'Technical Tees',
    minorDetail: 'Athletic T-shirt manufacturer producing combed cotton and dry-fit polyester tees.',
    tagline: 'Athletic T-Shirt Manufacturer & Private-Label Fitness Tees',
    description: 'Dedicated athletic T-shirt manufacturer and fitness clothing manufacturer producing ring-spun combed cotton crewnecks and rapid-evaporation polyester training tees with custom printing, embroidery, and hangtag branding.',
    image: tshirtsImg,
    features: [
      'Super-combed cotton and performance polyester blend',
      'Reinforced shoulder-to-shoulder tape binding for shape retention',
      'Ultra-soft touch with high breathability micro-porous matrix',
      'Colorfast reactive dyeing resisting repetitive laundering'
    ],
    specs: [
      { label: 'Fabric Blend', value: '60% Combed Cotton, 40% Poly' },
      { label: 'Neckline', value: '1x1 Spandex Ribbed Collar' },
      { label: 'Fit Profile', value: 'Athletic Contoured Silhouette' }
    ],
    routePath: '/accessories/t-shirts',
    codePrefix: 'ACC-TS',
    themeColor: '#FF5A36'
  },
  {
    id: 'jackets',
    slug: 'jackets',
    title: 'Jackets',
    shortTitle: 'Jackets',
    badge: 'Performance Outerwear',
    minorDetail: 'Outerwear & workwear jackets with windproof ripstop shells and thermal softshell linings.',
    tagline: 'Industrial Workwear & Sports Outerwear Jacket Manufacturer',
    description: 'Industrial workwear manufacturer and team outerwear supplier producing DWR ripstop windbreakers, bonded 3-layer softshell zip jackets, and all-weather training shells for international buyers in the USA, UK, and Europe.',
    image: jacketsImg,
    features: [
      'Hydrophobic windproof shell with water-repellent DWR coating',
      'Full-length YKK self-locking front ventilation zipper',
      'Concealed zippered side pockets and internal media pouch',
      'Elasticated cuffs and adjustable dynamic bungee hem'
    ],
    specs: [
      { label: 'Shell Material', value: '100% Ripstop Hydrophobic Nylon' },
      { label: 'Hardware', value: 'Heavy-Duty YKK Reverse Coil Zippers' },
      { label: 'Ventilation', value: 'Concealed Underarm Mesh Panels' }
    ],
    routePath: '/accessories/jackets',
    codePrefix: 'ACC-JK',
    themeColor: '#0B3D3B'
  },
  {
    id: 'hoodies',
    slug: 'hoodies',
    title: 'Hoodies',
    shortTitle: 'Hoodies',
    badge: 'Fleece & Warm-Up',
    minorDetail: 'Hoodie manufacturer crafting heavyweight 320 GSM fleece pullovers and full-zip warm-ups.',
    tagline: 'Hoodie Manufacturer for Fitness & Lifestyle Apparel Brands',
    description: 'Direct hoodie manufacturer and fitness clothing supplier crafting 320 GSM brushed cotton-poly fleece pullovers and 290 GSM flex-fleece full-zip hoodies with custom private-label embroidery and export packaging.',
    image: hoodiesImg,
    features: [
      'Heavyweight 320 GSM brushed interior thermal fleece',
      'Double-lined anatomical hood with braided drawstrings',
      'Reinforced bar-tacked kangaroo pocket with phone pouch',
      'Heavy-duty spandex-ribbed cuffs and waistband'
    ],
    specs: [
      { label: 'Fabric Composition', value: '80% Cotton, 20% Polyester Fleece' },
      { label: 'Fleece Weight', value: '320 GSM Pre-Shrunk Terry/Fleece' },
      { label: 'Construction', value: 'Twin-Needle Coverseam Stitching' }
    ],
    routePath: '/accessories/hoodies',
    codePrefix: 'ACC-HD',
    themeColor: '#EA2227'
  },
  {
    id: 'tracksuits',
    slug: 'tracksuits',
    title: 'Tracksuit (Summer & Winter)',
    shortTitle: 'Tracksuits',
    badge: 'Dual-Season Apparel',
    minorDetail: 'Tracksuit manufacturer offering 180 GSM summer tricot and 310 GSM winter fleece sets.',
    tagline: 'Tracksuit Manufacturer for Summer & Winter Athletic Teams',
    description: 'Direct tracksuit manufacturer and fitness clothing manufacturer producing complete two-piece summer poly-tricot and winter brushed fleece tracksuits for athletic clubs and wholesale buyers across the USA, UK, and Europe.',
    image: tracksuitsImg,
    features: [
      'Dual-season line: Summer ultralight knit & Winter thermal brushed fleece',
      'Matching athletic jacket with stand-up collar and tapered track pants',
      'Elasticated waistband with high-tensile inner drawstring',
      'Ankle side zippers for quick shoe-on dressing and ventilation'
    ],
    specs: [
      { label: 'Summer Series', value: '180 GSM Rapid-Dry Poly Tricot' },
      { label: 'Winter Series', value: '300 GSM Brushed Thermal Poly-Cotton' },
      { label: 'Zippers', value: 'YKK Ankle & Pocket Zippers' }
    ],
    routePath: '/accessories/tracksuits',
    codePrefix: 'ACC-TR',
    themeColor: '#0B3D3B'
  },
  {
    id: 'fitness-apparel',
    slug: 'fitness-apparel',
    title: 'Fitness Apparel',
    shortTitle: 'Fitness Apparel',
    badge: 'Performance Activewear',
    minorDetail: 'Fitness clothing manufacturer producing 4-way stretch activewear, leggings, and conditioning apparel.',
    tagline: 'Fitness Clothing Manufacturer for Activewear & Studio Brands',
    description: 'Direct fitness clothing manufacturer producing moisture-wicking training tops, 4-way stretch leggings, sports bras, athletic shorts, and coordinated activewear sets in Sialkot for private-label brands across the USA, UK, and Europe.',
    image: fitnessApparelImg,
    features: [
      '4-way stretch breathable polyamide-spandex performance knits',
      'Chafe-free 4-needle flatlock seams built for dynamic movement',
      'Quick-dry moisture-wicking finish for studio, running, and HIIT sessions',
      'Full private-label OEM customization with heat-transfer logos and woven tags'
    ],
    specs: [
      { label: 'Fabric Blend', value: '82% Nylon/Polyester, 18% Spandex' },
      { label: 'Weight Gauge', value: '185–220 GSM 4-Way Stretch' },
      { label: 'Stitching', value: '4-Needle Flatlock Active Seams' }
    ],
    routePath: '/accessories/fitness-apparel',
    codePrefix: 'ACC-FA',
    themeColor: '#0B3D3B'
  }
];

export function getAccessoriesWindowBySlug(slug: string): AccessoriesWindow | undefined {
  const normalized = slug.toLowerCase().trim();
  return ACCESSORIES_WINDOWS.find(w => 
    w.slug === normalized || 
    w.id === normalized ||
    (normalized === 'gym-wear' && w.slug === 'gymwear') ||
    (normalized === 'tshirts' && w.slug === 't-shirts') ||
    (normalized === 'tshirt' && w.slug === 't-shirts') ||
    (normalized === 't-shirt' && w.slug === 't-shirts') ||
    (normalized === 'jacket' && w.slug === 'jackets') ||
    (normalized === 'hoodie' && w.slug === 'hoodies') ||
    (normalized === 'tracksuit' && w.slug === 'tracksuits') ||
    (normalized === 'track-suit' && w.slug === 'tracksuits') ||
    (normalized === 'track-suits' && w.slug === 'tracksuits') ||
    (normalized === 'fitness' && w.slug === 'fitness-apparel') ||
    (normalized === 'fitness-wear' && w.slug === 'fitness-apparel') ||
    (normalized === 'fitness-clothing' && w.slug === 'fitness-apparel')
  );
}
