import { Product } from '../types';
import tacticalGlovesImg from '../assets/images/blank_tactical_glove_1792247540904.jpg';
import tacticalPoliceGlovesImg from '../assets/images/blank_police_glove_1792247591145.jpg';
import workGlovesImg from '../assets/images/blank_mechanic_glove_1792247541453.jpg';
import roadCyclingImg from '../assets/images/blank_road_cycling_1792247567857.jpg';
import cyclingGlovesImg from '../assets/images/blank_cycling_glove_1792247541304.jpg';
import motorcarsGlovesImg from '../assets/images/blank_racing_glove_1792247541163.jpg';
import carRacingImg from '../assets/images/blank_racing_glove_1792247541163.jpg';
import mechanicsGlovesImg from '../assets/images/blank_mechanic_glove_1792247541453.jpg';
import weightLiftingImg from '../assets/images/blank_weight_lifting_1792247542179.jpg';
import fishGlovesImg from '../assets/images/blank_fish_glove_1792247591287.jpg';
import golfGlovesImg from '../assets/images/blank_golf_glove_1792247520769.jpg';
import cg1Img from '../assets/images/cg1.png';
import cg3Img from '../assets/images/cg3.png';
import cg4Img from '../assets/images/cg4.png';
import cg5Img from '../assets/images/cg5.png';

// Cycling Gloves Assets
import cy2Img from '../assets/images/cycling_glove_safetyline_2.png';
import cy4Img from '../assets/images/cycling_glove_safetyline_4.png';
import cy6Img from '../assets/images/cycling_glove_safetyline_6.png';
import cy9Img from '../assets/images/cycling_glove_safetyline_9.png';
import cy10Img from '../assets/images/cycling_gloves_safetyline_10.png';
import cy11Img from '../assets/images/cycling_gloves_safetyline_11.png';

// Golf Gloves Assets
import gg1Img from '../assets/images/golf_glove_1.png';
import gg2Img from '../assets/images/golf_glove_2.png';
import gg3Img from '../assets/images/golf_glove_3.png';
import gg4Img from '../assets/images/golf_glove_4.png';
import gg5Img from '../assets/images/golf_glove_5.png';
import gg6Img from '../assets/images/golf_glove_6.png';
import gg7Img from '../assets/images/golf_glove_7.png';
import gg8Img from '../assets/images/golf_glove_8.png';

// Fishing Apparel Assets (Transparent PNGs)
import fg1Img from '../assets/images/fish_glove_1.png';
import fg2Img from '../assets/images/fish_glove_2.png';
import fg3Img from '../assets/images/fish_glove_3.png';
import fa1Img from '../assets/images/fishing_apparel_1.png';
import fa2Img from '../assets/images/fishing_apparel_2.png';
import fa3Img from '../assets/images/fishing_apparel_3.png';
import fa4Img from '../assets/images/fishing_apparel_4.png';
import fa5Img from '../assets/images/fishing_apparel_5.png';
import fa6Img from '../assets/images/fishing_apparel_6.png';
import fa7Img from '../assets/images/fishing_apparel_7.png';
import fa8Img from '../assets/images/fishing_apparel_8.png';
import fa9Img from '../assets/images/fishing_apparel_9.png';

// Work Gloves Assets
import wg1Img from '../assets/images/work_glove_1.png';
import wg2Img from '../assets/images/work_glove_2.png';
import wg3Img from '../assets/images/work_glove_3.png';

// Mechanics Gloves Assets
import mg1Img from '../assets/images/mechanics_glove_1.png';
import mg2Img from '../assets/images/mechanics_glove_2.png';
import mg3Img from '../assets/images/mechanics_glove_3.png';

// Weight Lifting Assets
import wl1Img from '../assets/images/weight_lifting_1.png';
import wl2Img from '../assets/images/weight_lifting_2.png';
import wl3Img from '../assets/images/weight_lifting_3.png';
import wl4Img from '../assets/images/weight_lifting_4.png';

export const gearwearProducts: Product[] = [
  // 1. Tactical Gloves Category
  {
    id: 'prod-tg-01',
    name: 'Operator Tactical Hard-Knuckle Gloves',
    slug: 'operator-tactical-hard-knuckle-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'tactical-gloves',
    shortDescription: 'Combat-grade tactical gloves with molded composite knuckle guards, anti-abrasion goat leather palms, and touchscreen conductivity.',
    longDescription: 'Engineered for military operators, tactical units, and law enforcement personnel. Spun with cut-resistant Kevlar® inner lining and heavy-duty double-stitched goat leather palms. Meets EN 388 Level 4 abrasion resistance.',
    material: 'Goat Leather, Kevlar® Lining & Thermal TPR Knuckles',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Molded thermal TPR impact knuckle guards',
      'EN 388 Level 4 abrasion-resistant goat leather palm',
      'Touchscreen conductive thumb and index fingertips',
      'Hook-and-loop adjustable neoprene wrist closure'
    ],
    productCode: 'GW-TG-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: tacticalGlovesImg,
    galleryImages: [tacticalGlovesImg],
    seoTitle: 'Operator Tactical Knuckle Gloves | Safety Line',
    seoDescription: 'Protective tactical gloves with molded TPR knuckle guards, goat leather palm, and Kevlar lining built for wholesale and OEM supply by Safety Line.',
    createdAt: '2026-03-01T08:00:00.000Z'
  },
  {
    id: 'prod-tg-02',
    name: 'Combat Recon High-Dexterity Tactical Gloves',
    slug: 'combat-recon-high-dexterity-tactical-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'tactical-gloves',
    shortDescription: 'Ultra-lightweight tactical gloves designed for extreme trigger dexterity, weapon manipulation, and rapid ventilation.',
    longDescription: 'Designed for precision marksmanship and patrol duties. Features a 0.5mm synthetic micro-suede palm for barehand trigger sensitivity combined with 4-way stretch breathable Cordura® backing.',
    material: 'Synthetic Micro-Suede & 4-Way Stretch Cordura®',
    sizes: ['S', 'M', 'L', 'XL'],
    features: [
      '0.5mm ultra-thin high-dexterity trigger sensitivity palm',
      'Breathable moisture-wicking backhand ventilation mesh',
      'Reinforced thumb saddle for rapid weapon cycling',
      'Integrated nylon pull loop for fast deployment'
    ],
    productCode: 'GW-TG-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: tacticalPoliceGlovesImg,
    galleryImages: [tacticalPoliceGlovesImg],
    seoTitle: 'Combat Recon High-Dexterity Gloves | Safety Line',
    seoDescription: 'High-dexterity protective gloves with 0.5mm synthetic micro-suede palm and 4-way stretch Cordura backing for OEM distribution by Safety Line.',
    createdAt: '2026-03-02T08:00:00.000Z'
  },
  {
    id: 'prod-tg-03',
    name: 'Desert Storm Heavy Duty Combat Gloves',
    slug: 'desert-storm-heavy-duty-combat-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'tactical-gloves',
    shortDescription: 'Heavy-duty arid operational tactical handwear with reinforced palm padding and thermal knuckle shielding.',
    longDescription: 'Built to withstand high-friction arid terrain, fast-roping, and extreme operational maneuvers. Double reinforced palm overlays prevent friction burns while ergonomic finger articulation prevents fatigue.',
    material: 'Full-Grain Goat Leather & Reinforced Kevlar® Stitching',
    sizes: ['M', 'L', 'XL', 'XXL'],
    features: [
      'Double-layer leather palm reinforced for fast-roping operations',
      'Split-knuckle design for maximum natural hand curvature',
      'High-tensile Kevlar® thread stitching across all high-wear points',
      'Breathable air-mesh finger sidewalls'
    ],
    productCode: 'GW-TG-03',
    status: 'Active',
    displayOrder: 3,
    coverImage: workGlovesImg,
    galleryImages: [workGlovesImg],
    seoTitle: 'Desert Storm Heavy Combat Gloves | Safety Line',
    seoDescription: 'Heavy-duty goat leather protective work and duty gloves with double palm overlays and Kevlar thread stitching crafted by Safety Line Sialkot.',
    createdAt: '2026-03-03T08:00:00.000Z'
  },

  // 2. Road & Cycling Apparel Category
  {
    id: 'prod-rc-01',
    name: 'AeroSpeed Pro Road Cycling Jersey',
    slug: 'aerospeed-pro-road-cycling-jersey',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'road-cycling-apparel',
    shortDescription: 'Ultra-lightweight aerodynamic road cycling jersey with textured drag-reducing sleeves and micro-mesh ventilation.',
    longDescription: 'Engineered for high-cadence road racing and gravel riding. Incorporates wind-tunnel tested textured shoulder fabric that trips the boundary layer of air, dramatically decreasing aerodynamic drag at high speeds.',
    material: '80% Performance Poly-Microfiber, 20% Elastane',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Aerodynamic textured boundary-layer sleeve fabric',
      'Full-length YKK semi-autolock front ventilation zipper',
      'Triple reinforced rear cargo pockets with hidden zip security pocket',
      'Laser-cut silicone elastic gripper hem preventing jersey ride-up',
      'UPF 50+ UV solar protection'
    ],
    productCode: 'GW-RC-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: roadCyclingImg,
    galleryImages: [roadCyclingImg],
    seoTitle: 'AeroSpeed Pro Road Cycling Jersey | Safety Line',
    seoDescription: 'Aerodynamic road cycling jersey with textured sleeve panels, YKK front zipper, and triple rear cargo pockets made for global teamwear OEM.',
    createdAt: '2026-03-04T08:00:00.000Z'
  },
  {
    id: 'prod-rc-02',
    name: 'Velocity Carbon 3D Gel Chamois Bib Shorts',
    slug: 'velocity-carbon-3d-gel-chamois-bib-shorts',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'road-cycling-apparel',
    shortDescription: 'Premium endurance road cycling bib shorts featuring a multi-density 3D gel chamois and Italian Lycra compression.',
    longDescription: 'Crafted for 6+ hour epic road endurance rides. Features anatomical multi-density foam and gel chamois inserts treated with anti-bacterial silver ions to alleviate perineal pressure points.',
    material: 'Italian Warp Knit Lycra (220 GSM) & High-Density Gel Chamois',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Multi-density 120kg/m³ perforated anatomical 3D gel chamois',
      'Graduated vascular compression Lycra stabilizing thigh muscles',
      'Seamless flat-stitched breathable mesh shoulder braces',
      '7cm wide laser-cut silicone printed leg bands for secure lock'
    ],
    productCode: 'GW-RC-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: cyclingGlovesImg,
    galleryImages: [cyclingGlovesImg],
    seoTitle: 'Velocity 3D Gel Cycling Bib Shorts | Safety Line',
    seoDescription: 'Endurance road cycling bib shorts crafted from 220 GSM Italian compression Lycra with multi-density 3D gel chamois and mesh braces.',
    createdAt: '2026-03-05T08:00:00.000Z'
  },
  {
    id: 'prod-rc-03',
    name: 'WindBarrier Lightweight Packable Cycling Gilet',
    slug: 'windbarrier-lightweight-packable-cycling-gilet',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'road-cycling-apparel',
    shortDescription: 'Ultra-compact windproof and water-resistant cycling vest designed for mountain descents and brisk mornings.',
    longDescription: 'Weighing only 85 grams, this cycling vest packs down into its own jersey pocket pouch. Features a dual-slider front zipper for easy mid-ride ventilation and rear reach-through jersey pocket slits.',
    material: '100% Ultralight Ripstop Hydrophobic Polyamide',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    features: [
      'Total wind-blocking chest and shoulder barrier',
      'High-stretch breathable mesh rear panel for heat dumping',
      'Dual-slider two-way YKK front zipper for quick jersey access',
      'High-visibility 3M Scotchlite™ reflective rear safety strips'
    ],
    productCode: 'GW-RC-03',
    status: 'Active',
    displayOrder: 3,
    coverImage: roadCyclingImg,
    galleryImages: [roadCyclingImg],
    seoTitle: 'WindBarrier Packable Cycling Gilet | Safety Line',
    seoDescription: 'Ultralight packable ripstop polyamide cycling vest with windproof chest barrier, mesh back panel, and two-way YKK zipper by Safety Line.',
    createdAt: '2026-03-06T08:00:00.000Z'
  },

  // Cycling Gloves Category (GW-CG)
  {
    id: 'prod-cg-02',
    name: 'Safety Line Veloce Signal Aero Cycling Gloves',
    slug: 'safety-line-veloce-signal-aero-cycling-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'cycling-gloves',
    shortDescription: 'High-visibility aerodynamic cycling gloves engineered with fluorescent signal accents, shock-absorbing gel palm pads, and breathable stretch airflow mesh.',
    longDescription: 'High-performance aerodynamic cycling gloves engineered with anti-shock gel palm pads, high-breathability mesh backing, quick-release finger loops, and embroidered Safety Line insignia.',
    material: 'Reinforced Microfiber Suede, Gel Cushioning & Airflow Mesh',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Signal Neon Yellow / Carbon Black'],
    features: [
      'Reinforced microfiber suede with anti-shock gel cushioning',
      'High-visibility fluorescent signal accents for road visibility',
      'Breathable air-mesh finger framing with quick release tabs',
      'Adjustable wrist velcro strap with embroidered Safety Line logo'
    ],
    productCode: 'GW-CG-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: cy2Img,
    galleryImages: [cy2Img],
    seoTitle: 'Safety Line Veloce Signal Road Cycling Gloves',
    seoDescription: 'High-visibility road cycling gloves from cycling gloves manufacturer Safety Line with microfiber suede palm, gel cushioning, and airflow mesh.',
    createdAt: '2026-03-14T10:00:00.000Z'
  },
  {
    id: 'prod-cg-10',
    name: 'Safety Line Stealth Knuckle-Guard Fingerless Cycling Gloves',
    slug: 'safety-line-stealth-knuckle-guard-cycling-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'cycling-gloves',
    shortDescription: 'Stealth black half-finger cycling gloves engineered with segmented dorsal knuckle padding, breathable ribbed stretch mesh, high-traction bar grip, and Safety Line hook-and-loop wrist closure.',
    longDescription: 'Built for road sprints, urban cycling, and aggressive trail riding. Features a segmented synthetic suede-framed knuckle shield, breathable ribbed stretch-knit backhand, half-finger tactile brake & shifter control, reinforced thumb grip overlay, quick-pull wrist loop, and a heavy-duty Velcro wrist strap emblazoned with the official Safety Line SL IND emblem.',
    material: 'Ribbed Stretch Mesh, Synthetic Suede Overlay & Padded Knuckle Guard',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Stealth Matte Black / Safety Line SL IND Trim'],
    features: [
      'Segmented padded dorsal knuckle shield with reinforced synthetic suede framing',
      'Breathable ribbed stretch-mesh backhand for continuous airflow',
      'High-traction half-finger cut for direct handlebar, brake & shifter feedback',
      'Heavy-duty adjustable Velcro wrist strap with embroidered Safety Line SL IND emblem'
    ],
    productCode: 'GW-CG-10',
    status: 'Active',
    displayOrder: 3,
    coverImage: cy10Img,
    galleryImages: [cy10Img, cy11Img],
    seoTitle: 'Safety Line Stealth Knuckle-Guard Cycling Gloves',
    seoDescription: 'Half-finger road cycling gloves featuring segmented padded knuckles, ribbed stretch mesh backhand, and adjustable wrist strap by Safety Line.',
    createdAt: '2026-03-14T12:00:00.000Z'
  },
  {
    id: 'prod-cg-04',
    name: 'Safety Line Endurance Gel Road Cycling Gloves',
    slug: 'safety-line-endurance-gel-road-cycling-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'cycling-gloves',
    shortDescription: 'Endurance road cycling gloves engineered for long-distance century rides with advanced gel vibration damping and breathable stretch backing.',
    longDescription: 'Engineered for long-distance century rides and Gran Fondo racing. Features advanced gel vibration damping to prevent hand fatigue, absorbent micro-fleece thumb wipe, and secure velcro closure with embroidered Safety Line emblem.',
    material: 'Hydrophobic Microfiber Palm & High-Damping Gel Inserts',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Endurance White / Stealth Black'],
    features: [
      'High-damping silicon grip palm with vibration isolation',
      'Seamless flex-zone finger framing with terry sweat wipe',
      'Breathable stretch vent backing for optimal airflow',
      'Secure adjustable velcro wrist closure'
    ],
    productCode: 'GW-CG-04',
    status: 'Active',
    displayOrder: 4,
    coverImage: cy4Img,
    galleryImages: [cy4Img],
    seoTitle: 'Safety Line Endurance Gel Road Cycling Gloves',
    seoDescription: 'Endurance road cycling gloves with hydrophobic microfiber palm, shock-absorbing gel pads, and stretch vent backing for export brands.',
    createdAt: '2026-03-15T08:00:00.000Z'
  },
  {
    id: 'prod-cg-06',
    name: 'Safety Line Chrono Speed Track Cycling Gloves',
    slug: 'safety-line-chrono-speed-track-cycling-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'cycling-gloves',
    shortDescription: 'Ultra-lightweight track and road racing gloves designed for maximum tactile handlebar connection and aerodynamic efficiency.',
    longDescription: 'Ultra-lightweight track and road racing gloves designed for maximum tactile handlebar connection and aerodynamic efficiency with embroidered Safety Line SL emblem.',
    material: 'Tacky Synthetic Leather & Ultra-Low Profile Aero Fabric',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Chrono Racer Red / Black'],
    features: [
      'Tacky synthetic leather palm with direct handlebar feedback',
      'Ultra-low profile aero stitching for zero drag',
      'Flexible knuckle articulation panels',
      'Embroidered Safety Line SL insignia'
    ],
    productCode: 'GW-CG-06',
    status: 'Active',
    displayOrder: 3,
    coverImage: cy6Img,
    galleryImages: [cy6Img],
    seoTitle: 'Safety Line Chrono Speed Track Cycling Gloves',
    seoDescription: 'Lightweight road and track cycling gloves with tacky synthetic leather palm and low-profile aero seams from sports gloves maker Safety Line.',
    createdAt: '2026-03-16T08:00:00.000Z'
  },
  {
    id: 'prod-cg-09',
    name: 'Safety Line All-Weather Gravel & MTB Cycling Gloves',
    slug: 'safety-line-all-weather-gravel-mtb-cycling-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'cycling-gloves',
    shortDescription: 'Rugged all-weather gravel and cross-country cycling gloves built with abrasion-resistant palm reinforcement and touchscreen compatibility.',
    longDescription: 'Rugged all-weather gravel and cross-country cycling gloves built with abrasion-resistant palm reinforcement, touchscreen compatibility, and Safety Line wrist security.',
    material: 'Abrasion-Resistant Synthetic Leather & TPR Impact Guards',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Gravel Explorer Slate / Orange'],
    features: [
      'All-weather silicon traction palm with double stitching',
      'Reinforced durability seams with neoprene cuff',
      'TPR impact guards and flexible mesh',
      'Touchscreen compatible finger tips'
    ],
    productCode: 'GW-CG-09',
    status: 'Active',
    displayOrder: 4,
    coverImage: cy9Img,
    galleryImages: [cy9Img],
    seoTitle: 'Safety Line All-Weather Gravel & MTB Gloves',
    seoDescription: 'All-weather cycling gloves with abrasion-resistant synthetic leather palm, TPR impact guards, and touchscreen fingertips for private label.',
    createdAt: '2026-03-17T08:00:00.000Z'
  },

  // 2.5. Golf Gloves Category (GW-GG)
  {
    id: 'prod-gg-01',
    name: 'Safety Line Tour Precision Cabretta Golf Gloves',
    slug: 'safety-line-tour-precision-cabretta-golf-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'golf-gloves',
    shortDescription: 'Tour-grade AAA Indonesian Cabretta leather golf gloves with micro-perforated airflow design and Velcro precision tab.',
    longDescription: 'Precision-tailored golf gloves crafted from Grade-AAA Indonesian Cabretta leather for velvet-soft tactile feedback, all-weather moisture control, and zero-slip club head stability in competitive play.',
    material: '0.45mm AAA Cabretta Leather & Micro-Porated Airflow Mesh',
    sizes: ['S', 'M', 'ML', 'L', 'XL'],
    colors: ['Tour Pearl White / Stealth Black Tab'],
    features: [
      'Grade-AAA Ethiopian & Indonesian Cabretta leather for supple second-skin fit',
      'Micro-perforation arrays across fingers for rapid sweat dispersion',
      'Angled ergonomic Velcro tab closure with elasticized wrist contouring',
      'Reinforced palm heel pad for extended durability across 100+ rounds'
    ],
    productCode: 'GW-GG-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: gg1Img,
    galleryImages: [gg1Img],
    seoTitle: 'Safety Line Tour Precision Cabretta Golf Gloves',
    seoDescription: 'Grade-AAA Cabretta leather golf gloves with micro-perforated ventilation and custom Velcro tab from golf gloves manufacturer Safety Line.',
    createdAt: '2026-03-18T08:00:00.000Z'
  },
  {
    id: 'prod-gg-02',
    name: 'Safety Line Pure Grip All-Weather Golf Gloves',
    slug: 'safety-line-pure-grip-all-weather-golf-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'golf-gloves',
    shortDescription: 'All-weather golf gloves engineered with tacky synthetic leather palm matrix and 4-way stretch flex mesh for high humidity.',
    longDescription: 'Engineered to maintain maximum club face control in damp, humid, or rainy conditions. Combines hydrophobic microfiber palm texture with flexible knuckle inserts.',
    material: 'Hydrophobic Microfiber Suede & 4-Way Stretch PowerMesh',
    sizes: ['S', 'M', 'ML', 'L', 'XL'],
    colors: ['Optic White / Signal Red Accent'],
    features: [
      'Hydrophobic tacky synthetic leather palm for zero-slip wet grip',
      'Flexible 4-way stretch mesh over knuckles and finger joints',
      'Moisture-wicking interior lining for dry hands in hot climates',
      'Precision Velcro closure tab with Safety Line branding'
    ],
    productCode: 'GW-GG-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: gg2Img,
    galleryImages: [gg2Img],
    seoTitle: 'Safety Line Pure Grip All-Weather Golf Gloves',
    seoDescription: 'All-weather golf gloves engineered with hydrophobic microfiber suede palm and 4-way stretch PowerMesh for humid golf rounds and OEM supply.',
    createdAt: '2026-03-18T10:00:00.000Z'
  },
  {
    id: 'prod-gg-03',
    name: 'Safety Line Master Tour Soft Cabretta Golf Gloves',
    slug: 'safety-line-master-tour-soft-cabretta-golf-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'golf-gloves',
    shortDescription: 'Ultra-thin 0.40mm AAA Cabretta leather golf gloves with seamless palm overlay and precision elastic wrist band.',
    longDescription: 'Crafted for low-handicap players and PGA tournament contenders seeking ultimate feel. Features hand-selected featherlight Cabretta leather.',
    material: '0.40mm Ultra-Thin AAA Ethiopian Cabretta Leather',
    sizes: ['S', 'M', 'ML', 'L', 'XL', 'XXL'],
    colors: ['Classic White / Midnight Black'],
    features: [
      'Hand-selected 0.40mm ultra-soft Ethiopian Cabretta leather',
      'Seamless palm surface ensuring pure feedback on leather or rubber grips',
      'Targeted finger perforations for continuous airflow',
      'Elasticized wrist binding with micro-velcro closure'
    ],
    productCode: 'GW-GG-03',
    status: 'Active',
    displayOrder: 3,
    coverImage: gg3Img,
    galleryImages: [gg3Img],
    seoTitle: 'Safety Line Master Tour Soft Cabretta Golf Gloves',
    seoDescription: '0.40mm ultra-thin Ethiopian Cabretta leather golf gloves with seamless palm construction and perforated fingers from Safety Line Sialkot.',
    createdAt: '2026-03-18T12:00:00.000Z'
  },
  {
    id: 'prod-gg-04',
    name: 'Safety Line Pro-Feel Perforated Tour Golf Gloves',
    slug: 'safety-line-pro-feel-perforated-tour-golf-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'golf-gloves',
    shortDescription: 'High-ventilation tour golf gloves featuring full-back laser micro-perforations and anatomical palm padding.',
    longDescription: 'Optimized for warm summer rounds and intense practice sessions. Features high-density laser-drilled perforations along all fingers and backhand.',
    material: 'Perforated AAA Cabretta Leather & Moisture-Wicking Spandex',
    sizes: ['S', 'M', 'ML', 'L', 'XL'],
    colors: ['Pearl White / Carbon Grey Accent'],
    features: [
      'Full laser-perforated finger and dorsal panels for max ventilation',
      'Anatomically contoured palm patch for reduced grip pressure',
      'Soft terry wrist lining absorbing sweat before reaching palms',
      'Ergonomic angled pull-tab closure'
    ],
    productCode: 'GW-GG-04',
    status: 'Active',
    displayOrder: 4,
    coverImage: gg4Img,
    galleryImages: [gg4Img],
    seoTitle: 'Safety Line Pro-Feel Perforated Golf Gloves',
    seoDescription: 'Breathable perforated AAA Cabretta leather golf gloves with anatomical palm patch and terry sweat-absorbent wrist lining by Safety Line.',
    createdAt: '2026-03-19T08:00:00.000Z'
  },
  {
    id: 'prod-gg-05',
    name: 'Safety Line Elite Comfort Stretch Hybrid Golf Gloves',
    slug: 'safety-line-elite-comfort-stretch-hybrid-golf-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'golf-gloves',
    shortDescription: 'Hybrid golf gloves combining premium Cabretta leather palm grip with 3D stretch Lycra backhand flexibility.',
    longDescription: 'Designed for golfers seeking the ideal blend of leather grip tactile sensitivity and synthetic stretch mobility across all 18 holes.',
    material: 'AAA Cabretta Leather Palm & 3D Elastic Stretch Lycra Back',
    sizes: ['S', 'M', 'ML', 'L', 'XL'],
    colors: ['Pure White / Slate Grey Elastic'],
    features: [
      'AAA Cabretta leather palm and thumb for maximum club tackiness',
      'Flexible 3D Lycra backhand conforming to every hand shape',
      'Quick-drying stretch fabric preventing glove distortion over time',
      'Reinforced thumb saddle for high-frequency driving range sessions'
    ],
    productCode: 'GW-GG-05',
    status: 'Active',
    displayOrder: 5,
    coverImage: gg5Img,
    galleryImages: [gg5Img],
    seoTitle: 'Safety Line Elite Stretch Hybrid Golf Gloves',
    seoDescription: 'Hybrid Cabretta leather and 3D stretch Lycra golf gloves combining club grip tackiness with flexible knuckle fit for wholesale buyers.',
    createdAt: '2026-03-19T10:00:00.000Z'
  },
  {
    id: 'prod-gg-06',
    name: 'Safety Line Tour Select Hydrophobic Cabretta Golf Gloves',
    slug: 'safety-line-tour-select-hydrophobic-cabretta-golf-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'golf-gloves',
    shortDescription: 'Hydrophobic nano-treated Cabretta leather golf gloves repelling dew, sweat, and light rain.',
    longDescription: 'Nano-treated Cabretta leather shields hands against morning dew and summer humidity while delivering uncompromised shot feedback.',
    material: 'Nano-Treated Hydrophobic Cabretta Leather',
    sizes: ['S', 'M', 'ML', 'L', 'XL'],
    colors: ['Optic White / Royal Blue Trim'],
    features: [
      'Nano-coating repels water and sweat while maintaining natural leather softness',
      'Reinforced palm heel pad providing long-lasting abrasion resistance',
      'Micro-porous finger sidewalls ensuring rapid thermal release',
      'Embroidered Safety Line tab logo with secure Velcro fastening'
    ],
    productCode: 'GW-GG-06',
    status: 'Active',
    displayOrder: 6,
    coverImage: gg6Img,
    galleryImages: [gg6Img],
    seoTitle: 'Safety Line Tour Select Hydrophobic Golf Gloves',
    seoDescription: 'Hydrophobic nano-treated Cabretta leather golf gloves with reinforced palm heel pad for morning dew and warm-weather rounds by Safety Line.',
    createdAt: '2026-03-19T12:00:00.000Z'
  },
  {
    id: 'prod-gg-07',
    name: 'Safety Line Apex Precision Micro-Mesh Golf Gloves',
    slug: 'safety-line-apex-precision-micro-mesh-golf-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'golf-gloves',
    shortDescription: 'Lightweight tour golf gloves featuring micro-mesh knuckle inserts and high-tack Cabretta thumb saddle.',
    longDescription: 'Engineered for smooth swing mechanics and effortless wrist cocking. Features precision micro-mesh breathability across stress points.',
    material: 'Cabretta Leather & Breathable Micro-Mesh Framing',
    sizes: ['S', 'M', 'ML', 'L', 'XL'],
    colors: ['Pearl White / Emerald Green Logo'],
    features: [
      'Micro-mesh inserts along knuckles and between fingers for maximum mobility',
      'High-tack Cabretta palm providing immediate feedback on irons and woods',
      'Elastic wrist band holding glove snug through full high-speed swings',
      'Durable double stitching across high-friction palm zones'
    ],
    productCode: 'GW-GG-07',
    status: 'Active',
    displayOrder: 7,
    coverImage: gg7Img,
    galleryImages: [gg7Img],
    seoTitle: 'Safety Line Apex Precision Micro-Mesh Golf Gloves',
    seoDescription: 'Lightweight Cabretta leather golf gloves with breathable micro-mesh knuckle framing and elastic wristband manufactured for global golf brands.',
    createdAt: '2026-03-20T08:00:00.000Z'
  },
  {
    id: 'prod-gg-08',
    name: 'Safety Line Championship Gold Medal Tour Golf Gloves',
    slug: 'safety-line-championship-gold-medal-tour-golf-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'golf-gloves',
    shortDescription: 'Championship-grade Cabretta leather golf gloves with gold medal accent tab and Tour-validated fit.',
    longDescription: 'Designed to commemorate championship victories. Features master-crafted Cabretta leather, gold-embossed Safety Line emblem, and flawless second-skin fit.',
    material: 'Select Grade-AAA Cabretta Leather & Satin Gold Trim',
    sizes: ['S', 'M', 'ML', 'L', 'XL', 'XXL'],
    colors: ['Championship White / Satin Gold Tab'],
    features: [
      'Select Grade-AAA Cabretta leather for the ultimate velvet-soft grip feel',
      'Gold-embossed Safety Line insignia on the ergonomic tab closure',
      'Precision hand-tailored finger seams for zero bunching during swing',
      'Tournament-grade Cabretta leather construction'
    ],
    productCode: 'GW-GG-08',
    status: 'Active',
    displayOrder: 8,
    coverImage: gg8Img,
    galleryImages: [gg8Img],
    seoTitle: 'Safety Line Championship Gold Cabretta Golf Gloves',
    seoDescription: 'Select Grade-AAA Cabretta leather golf gloves with satin gold trim and private-label tab customization crafted by Safety Line Industries.',
    createdAt: '2026-03-20T10:00:00.000Z'
  },

  // 3. Car Racing Category (Featuring Official Safety Line CG1 to CG5 Lineup)
  {
    id: 'prod-cr-01',
    name: 'Safety Line Signature Flame FIA Racing Gloves (Purple / Black)',
    slug: 'safety-line-signature-flame-fia-racing-gloves-purple-black',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'car-racing',
    shortDescription: 'Official Safety Line FIA-compliant fireproof racing gloves with iconic purple tiger flame Nomex® backing, suede reinforced grip, and embroidered SL insignia.',
    longDescription: 'Engineered in Safety Line’s Sialkot facility to meet FIA 8856-2018 and SFI 3.3/5 international motorsport safety benchmarks. Constructed with genuine double-layer Nomex® aramid knit certified to withstand direct flame contact for over 15 seconds. Features 100% external reverse-seam finger construction to eliminate blisters and pressure points, durable black suede palm reinforcements with padded metacarpal shielding, and official embroidered Safety Line branding on the wrist closure and gauntlet cuff.',
    material: 'Double-Layer Nomex® Aramid Matrix, Fire-Retardant Suede Leather & Padded Knuckle Shields',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Purple / Black Tiger Flame', 'Custom Team Livery'],
    features: [
      'Iconic Safety Line purple tiger flame high-definition Nomex® backhand',
      'FIA 8856-2018 & SFI 3.3/5 benchmark certified fire & thermal flash protection (15s+ rating)',
      '100% external reverse-seam finger construction eliminating blisters during long stints',
      'Reinforced fireproof black suede palm with anti-slip steering wheel grip',
      'Extended safety gauntlet featuring the embroidered official Safety Line SL racing emblem',
      'Adjustable hook-and-loop velcro wrist tab ensuring firm cockpit security'
    ],
    productCode: 'GW-CR-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: cg1Img,
    galleryImages: [cg1Img],
    seoTitle: 'Safety Line Signature Flame Racing Gloves | Purple',
    seoDescription: 'Double-layer Nomex aramid car racing gloves with external reverse seams, fire-treated suede palm, and custom team livery options by Safety Line.',
    createdAt: '2026-03-07T08:00:00.000Z'
  },
  {
    id: 'prod-cr-03',
    name: 'Safety Line Veloce High-Visibility Endurance Racing Gloves (Signal Yellow / Black)',
    slug: 'safety-line-veloce-high-visibility-endurance-racing-gloves-yellow',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'car-racing',
    shortDescription: 'FIA 8856 certified high-visibility fluorescent yellow Nomex® racing gloves with black palm reinforcements, velcro safety cuff, and embroidered SL racing emblem.',
    longDescription: 'Optimized for night stints, 24-hour endurance GT racing, and rally stages where visual signaling in dark cockpits is vital. Spun with fluorescent high-visibility signal yellow Nomex® aramid that stands out under cockpit ambient lighting. Features full-palm abrasion-resistant traction padding, ergonomic thumb saddle reinforcement, and a dedicated Safety Line hook-and-loop wrist security closure with embroidered SL racing insignia.',
    material: 'Fluorescent Signal Yellow Nomex® Fabric, Fire-Retardant Black Suede & Reinforced Seams',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Signal Neon Yellow / Black', 'Fluorescent Neon'],
    features: [
      'Ultra-high visibility signal yellow backhand for night cockpit clarity and rapid driver signaling',
      'FIA 8856-2000 and SFI 3.3/5 dual safety certified aramid construction',
      'Reinforced black leather palm inserts resisting high steering wheel friction and vibration',
      'Official Safety Line rubberized wrist strap with adjustable micro-velcro closure',
      'Embroidered multi-color SL emblem on extended protective gauntlet',
      'Breathable fire-retardant aramid inner liner preventing slippage during multi-hour endurance stints'
    ],
    productCode: 'GW-CR-03',
    status: 'Active',
    displayOrder: 2,
    coverImage: cg3Img,
    galleryImages: [cg3Img],
    seoTitle: 'Safety Line Veloce Endurance Racing Gloves | Yellow',
    seoDescription: 'High-visibility yellow Nomex aramid endurance racing gloves with reinforced black leather palm inserts and Velcro wrist strap by Safety Line.',
    createdAt: '2026-03-09T08:00:00.000Z'
  },
  {
    id: 'prod-cr-04',
    name: 'Safety Line Pro-Circuit Two-Tone Racing Gloves (Stealth Black / Pure White)',
    slug: 'safety-line-pro-circuit-two-tone-racing-gloves-black-white',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'car-racing',
    shortDescription: 'Classic high-contrast two-tone black and white Nomex® racing gloves with padded knuckles, reverse-stitched palm, and embroidered SL safety gauntlet.',
    longDescription: 'Engineered specifically for single-seaters, formula regional, and sprint championships where clean visual lines and maximum wheel sensitivity are paramount. Constructed with deep black fireproof Nomex® aramid, high-contrast pure white leather palm and finger reinforcements, integrated white metacarpal impact padding, and clean white wrist patch bearing the embroidered Safety Line SL emblem.',
    material: 'Deep Black Nomex® Fireproof Aramid & Pure White Full-Grain Fire-Treated Leather',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Monochrome Stealth Black / Pure White', 'Speed White'],
    features: [
      'Timeless high-contrast black and pure white motorsport livery',
      'Supple white fire-treated leather palm providing telepathic feedback on Alcantara and suede wheels',
      'Padded white knuckle crossbar deflecting cockpit kicks and wheel vibrations',
      '100% external reverse-seam finger framing eliminating friction points',
      'Extended black safety gauntlet with embroidered SL emblem on white patch',
      'FIA 8856-2018 benchmark flame-tested aramid composition'
    ],
    productCode: 'GW-CR-04',
    status: 'Active',
    displayOrder: 3,
    coverImage: cg4Img,
    galleryImages: [cg4Img],
    seoTitle: 'Safety Line Pro-Circuit Racing Gloves | Black White',
    seoDescription: 'Two-tone black and white Nomex aramid racing gloves with white fire-treated leather palm and external reverse-seam fingers by Safety Line.',
    createdAt: '2026-03-10T08:00:00.000Z'
  },
  {
    id: 'prod-cr-05',
    name: 'Safety Line Grand Prix Monza Flame-Retardant Racing Gloves (Championship Red / White)',
    slug: 'safety-line-grand-prix-monza-flame-retardant-racing-gloves-red',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'car-racing',
    shortDescription: 'Championship-grade fire-retardant racing gloves in radiant Monza Red with white finger sidewalls, extended Nomex safety gauntlet, and iconic SL insignia.',
    longDescription: 'Crafted for Formula racing, historic touring cars, and competitive GT drivers. Features striking championship Monza Red Nomex® fire-retardant aramid with white finger inserts, soft white leather palm reinforcements, white metacarpal protective crossbar, and an oversized white embroidered Safety Line SL emblem across the wide slash-cut gauntlet.',
    material: 'Championship Monza Red Nomex® Interlock Knit & Pure White Fire-Treated Leather',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Championship Monza Red / White', 'Formula Red'],
    features: [
      'Radiant Monza Red fireproof Nomex® construction with pure white contrasting accents',
      'Soft white leather palm and finger linings for anti-fatigue grip during high-G cornering',
      'Extended slash gauntlet with prominent white embroidered Safety Line SL racing emblem',
      'Integrated white metacarpal bar and finger impact dampening',
      'FIA 8856-2018 & SFI safety approved for all international circuit and rally series',
      'Full fire-suit sleeve overlap compliance with black piped safety trim'
    ],
    productCode: 'GW-CR-05',
    status: 'Active',
    displayOrder: 4,
    coverImage: cg5Img,
    galleryImages: [cg5Img],
    seoTitle: 'Safety Line Grand Prix Monza Racing Gloves | Red',
    seoDescription: 'Monza Red Nomex interlock knit racing gloves with white leather palm grip and wide gauntlet manufactured in Sialkot by Safety Line.',
    createdAt: '2026-03-11T08:00:00.000Z'
  },

  // 4. Weight Lifting Category (GW-WL)
  {
    id: 'prod-wl-01',
    name: 'Safety Line Pro-Series Padded Wrist-Wrap Gym Gloves',
    slug: 'safety-line-pro-series-padded-wrist-wrap-gym-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'weight-lifting',
    shortDescription: 'Professional bodybuilding weight lifting gloves featuring cushioned leather palm pads, integrated 18-inch wrist wrap support, and heavy-duty velcro lock.',
    longDescription: 'Engineered for heavy barbell bench presses, dumbbell rows, and high-volume bodybuilding workouts. Crafted with supple black leather, anatomical high-friction suede palm cushioning, and an extra-long 18-inch elastic wrist wrap providing cast-like joint stabilization.',
    material: 'Full-Grain Black Leather, Suede Cushioning & 18-Inch Elastic Wrist Wrap',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Stealth Black / Padded Suede'],
    features: [
      'Dual-layer anatomical suede palm padding absorbing bar knurling pressure',
      'Integrated 18-inch elastic wrist wrap with industrial hook-and-loop stabilization',
      'Breathable knuckle flex zone preventing hand fatigue under maximal loads',
      'Half-finger ergonomic cut providing natural tactile feedback'
    ],
    productCode: 'GW-WL-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: wl1Img,
    galleryImages: [wl1Img],
    seoTitle: 'Safety Line Pro-Series Wrist-Wrap Gym Gloves',
    seoDescription: 'Full-grain leather weight lifting gloves with cushioned suede palms and integrated 18-inch elastic wrist wraps by sports gloves maker Safety Line.',
    createdAt: '2026-03-21T08:00:00.000Z'
  },
  {
    id: 'prod-wl-02',
    name: 'Safety Line AeroMesh Hex-Grip Fitness Training Gloves',
    slug: 'safety-line-aeromesh-hex-grip-fitness-training-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'weight-lifting',
    shortDescription: 'Ventilated fitness training gloves featuring breathable flex mesh, honeycomb silicone anti-slip palm cushioning, and quick-pull removal tabs.',
    longDescription: 'Designed for cross-training, kettlebell circuits, pull-ups, and gym workouts. Features high-ventilation dark grey mesh backing that dumps heat rapidly and silicone hexagonal textured palm padding.',
    material: 'Breathable Flex Mesh, Microfiber Suede & Silicone Honeycomb Cushioning',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Charcoal Flex Mesh / Stealth Black'],
    features: [
      'Honeycomb silicone palm cushioning preventing calluses and blisters',
      'Ultralight evaporative cooling mesh back keeping hands cool and dry',
      'Quick-release finger pull loops for rapid post-workout removal',
      'Low-profile adjustable neoprene wrist closure'
    ],
    productCode: 'GW-WL-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: wl2Img,
    galleryImages: [wl2Img],
    seoTitle: 'Safety Line AeroMesh Hex-Grip Training Gloves',
    seoDescription: 'Ventilated fitness training gloves with honeycomb silicone palm padding, breathable mesh back, and pull loops made for gymwear brands.',
    createdAt: '2026-03-21T10:00:00.000Z'
  },
  {
    id: 'prod-wl-03',
    name: 'Safety Line Titan 10mm Buffalo Leather Lever Powerlifting Belt',
    slug: 'safety-line-titan-10mm-buffalo-leather-lever-powerlifting-belt',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'weight-lifting',
    shortDescription: 'Heavy-duty 10mm genuine buffalo leather powerlifting belt equipped with a precision matte black steel quick-release lever.',
    longDescription: 'Engineered for competitive powerlifters, heavy squats, and maximal deadlifts. Constructed with uniform 10mm top-grain buffalo leather, non-stretch suede interior, four-row heavy-duty bonded perimeter stitching, and a matte black quick-release steel lever tested to 500kg+ loads.',
    material: '100% Genuine Top-Grain Buffalo Leather & Matte Black Steel Lever',
    sizes: ['S (26-32")', 'M (30-36")', 'L (34-40")', 'XL (38-44")', 'XXL (42-48")'],
    colors: ['Matte Black Leather / Steel Lever'],
    features: [
      'Uniform 10mm competition-grade thickness (4-inch width)',
      'Heavy-duty quick-release zinc-alloy lever buckle tested to 500kg+',
      'Non-slip genuine suede inner lining preventing belt shifting',
      'Four-row high-density bonded nylon perimeter stitching'
    ],
    productCode: 'GW-WL-03',
    status: 'Active',
    displayOrder: 3,
    coverImage: wl3Img,
    galleryImages: [wl3Img],
    seoTitle: 'Safety Line Titan 10mm Leather Powerlifting Belt',
    seoDescription: '10mm genuine top-grain buffalo leather powerlifting belt with steel quick-release lever and 4-row bonded stitching from Safety Line Sialkot.',
    createdAt: '2026-03-21T12:00:00.000Z'
  },
  {
    id: 'prod-wl-04',
    name: 'Safety Line 7mm High-Density SCR Neoprene Knee Sleeves',
    slug: 'safety-line-7mm-high-density-scr-neoprene-knee-sleeves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'weight-lifting',
    shortDescription: 'High-density 7mm neoprene compression knee sleeves providing joint warmth, rebound assistance, and lateral knee stabilization.',
    longDescription: 'Spun from competition-grade 7mm SCR neoprene with an anatomical contoured 3D cut that stays locked in place through deep squat sets. Promotes joint warmth, blood circulation, and rebound power out of the squat hole.',
    material: '7mm High-Density SCR Neoprene with Bonded Flatlock Seams',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Stealth Black / Charcoal Stitching'],
    features: [
      '7mm competition-grade high-density SCR neoprene core',
      'Anatomical 3D contour preventing slippage and bunching behind the knee',
      'Reinforced zig-zag double flatlock stitching resisting tensile rupture',
      'Graduated compression boosting patellar tracking and joint lubrication'
    ],
    productCode: 'GW-WL-04',
    status: 'Active',
    displayOrder: 4,
    coverImage: wl4Img,
    galleryImages: [wl4Img],
    seoTitle: 'Safety Line 7mm Neoprene Competition Knee Sleeves',
    seoDescription: '7mm high-density SCR neoprene knee sleeves with 3D anatomical contour and double flatlock stitching for strength brands and wholesale OEM.',
    createdAt: '2026-03-22T08:00:00.000Z'
  },

  // 5. Fishing Apparel Category (GW-FA & GW-FG)
  {
    id: 'prod-fa-01',
    name: 'Safety Line Ocean Marlin Long-Sleeve Performance Fishing Jersey',
    slug: 'safety-line-ocean-marlin-long-sleeve-fishing-jersey',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Long-sleeve crew-neck fishing jersey with full-dye ocean blue marlin front graphic, patterned sleeves, and breathable quick-dry performance fabric.',
    longDescription: 'Engineered for offshore angling, coastal charters, and warm-weather tournament wear. Constructed from lightweight moisture-wicking polyester knit with vibrant full-bleed dye sublimation featuring an ocean-blue gradient, leaping marlin front artwork, and "Gone Fishing" back print.',
    material: 'Lightweight Breathable Polyester Knit (Sublimated Performance Finish)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Ocean Sky Blue / Deep Navy'],
    features: [
      'Full-coverage dye-sublimated ocean blue gradient with leaping marlin front artwork and "Gone Fishing" back graphic',
      'Lightweight moisture-wicking polyester knit engineered for hot-weather coastal and offshore comfort',
      'Long-sleeve crew-neck cut providing full-arm coverage under direct sunlight',
      'Available for custom OEM sublimation artwork, club branding, and private-label neck tags'
    ],
    productCode: 'GW-FA-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: fa1Img,
    galleryImages: [fa1Img],
    seoTitle: 'Ocean Marlin Long-Sleeve Fishing Jersey | Safety Line',
    seoDescription: 'Sublimated long-sleeve ocean blue marlin performance fishing jersey made with quick-dry breathable polyester knit for wholesale OEM buyers by Safety Line.',
    createdAt: '2026-12-11T10:00:00.000Z'
  },
  {
    id: 'prod-fa-02',
    name: 'Safety Line Shadow Camo Scale-Grip Neoprene Fishing Gloves',
    slug: 'safety-line-shadow-camo-scale-grip-fishing-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Full-finger marine fishing gloves pairing a dark monochrome camo backhand with high-contrast orange silicone fish-scale palm grip and slip-on cuff.',
    longDescription: 'Built for wet-deck rod handling, cold spray protection, and non-slip control in offshore and freshwater conditions. Features a sleek dark grey and black camo backhand paired with a matte black palm overlaid with raised orange silicone fish-scale traction zones.',
    material: 'Water-Resistant Neoprene Backhand & Silicone Fish-Scale Grip Palm',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Charcoal Camo / Matte Black / High-Vis Orange'],
    features: [
      'Raised orange fish-scale silicone grip pattern across thumb, index finger, and palm for wet line control',
      'Smooth water-resistant neoprene shell helping shield hands against cold wind and spray',
      'Ergonomic full-finger contour with extended slip-on cuff for a snug, snag-free fit',
      'Custom camo patterns, silicone grip colors, and private-label OEM branding available'
    ],
    productCode: 'GW-FA-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: fa2Img,
    galleryImages: [fa2Img],
    seoTitle: 'Shadow Camo Scale-Grip Fishing Gloves | Safety Line',
    seoDescription: 'Full-finger dark camo neoprene fishing gloves with high-visibility orange silicone fish-scale grip palm manufactured by Safety Line.',
    createdAt: '2026-12-11T10:05:00.000Z'
  },
  {
    id: 'prod-fa-03',
    name: 'Safety Line Sketch Camo Fingerless Sun-Protection Fishing Gloves',
    slug: 'safety-line-sketch-camo-fingerless-fishing-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Half-finger breathable fishing gloves with all-over monochrome fish sketch print, reinforced grey microfiber palm overlays, and wrist pull tab.',
    longDescription: 'Designed for warm-weather casting, flats angling, and high-dexterity tackle work. Combines a lightweight stretch monochrome fish-illustration fabric with durable grey synthetic suede palm and thumb pads plus an integrated wrist pull tab.',
    material: '4-Way Stretch Sun-Shield Knit & Reinforced Microfiber Suede Palm Pads',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ice White / Slate Grey Fish Sketch'],
    features: [
      'Open-fingertip cut preserving bare-finger sensitivity for knot tying, baiting, and reel control',
      'Reinforced light-grey microfiber palm and thumb overlays guarding against line burn and rod friction',
      'Lightweight breathable stretch backhand with extended cuff for prolonged sun coverage',
      'Integrated woven wrist pull tab for fast removal when hands are wet'
    ],
    productCode: 'GW-FA-03',
    status: 'Active',
    displayOrder: 3,
    coverImage: fa3Img,
    galleryImages: [fa3Img],
    seoTitle: 'Sketch Camo Fingerless Fishing Gloves | Safety Line',
    seoDescription: 'Breathable half-finger sun-protection fishing gloves with fish sketch print, reinforced microfiber palm pads, and wrist pull tab by Safety Line.',
    createdAt: '2026-12-11T10:10:00.000Z'
  },
  {
    id: 'prod-fa-04',
    name: 'Safety Line Blue Wave Convertible 2-Finger Fishing Gloves',
    slug: 'safety-line-blue-wave-convertible-fishing-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Convertible fishing gloves featuring flip-back thumb and index fingertips, dotted non-slip grey palm, blue water-camo backhand, and Safety Line Velcro cuff.',
    longDescription: 'Versatile cold-morning and all-season angling gloves engineered for instant transition between warmth and fine tackle work. Flip-back thumb and index finger caps expose fingertips on demand while the raised-dot grey palm and adjustable Velcro wrist strap secure every cast.',
    material: 'Water-Camo Stretch Neoprene, Textured Anti-Slip Palm & Hook-and-Loop Cuff',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Ocean Blue Wave Camo / Charcoal / Black'],
    features: [
      'Flip-back thumb and index fingertip caps for effortless knot tying and lure changes without removing gloves',
      'High-traction raised-dot grip zones across grey synthetic palm and thumb base',
      'Adjustable black Velcro wrist strap with Safety Line SL logo and side pairing clip buckle',
      'Flexible ocean-blue water-camo neoprene upper ideal for windy decks and cool mornings'
    ],
    productCode: 'GW-FA-04',
    status: 'Active',
    displayOrder: 4,
    coverImage: fa4Img,
    galleryImages: [fa4Img],
    seoTitle: 'Blue Wave Convertible 2-Finger Fishing Gloves | Safety Line',
    seoDescription: 'Convertible blue camo fishing gloves with flip-back thumb and index tips, anti-slip dotted palm, and Velcro wrist strap by Safety Line.',
    createdAt: '2026-12-11T10:15:00.000Z'
  },
  {
    id: 'prod-fa-05',
    name: 'Safety Line Lakefront Trout Short-Sleeve Fishing Polo Shirt',
    slug: 'safety-line-lakefront-trout-fishing-polo-shirt',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Short-sleeve 3-button collared fishing polo in olive-grey camo and charcoal with sublimated lakefront silhouette, trout artwork, and moisture-wicking comfort.',
    longDescription: 'Crafted for casual freshwater angling, fishing clubs, and retail gift collections. Cut from breathable polyester pique with a structured 3-button collar and crisp full-bleed dye sublimation depicting woodland lake scenery and leaping trout graphics.',
    material: 'Breathable Sublimated Polyester Pique Knit',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Olive Camo / Charcoal / Stone Grey'],
    features: [
      'Classic 3-button front placket and fold-over collar crafted in quick-drying polyester pique',
      'Full-bleed dye-sublimated graphics that resist cracking, peeling, and fading over repeated washes',
      'Relaxed athletic cut allowing full shoulder mobility during casting and boat handling',
      'Customizable OEM graphic layouts, club crests, and private-label packaging available'
    ],
    productCode: 'GW-FA-05',
    status: 'Active',
    displayOrder: 5,
    coverImage: fa5Img,
    galleryImages: [fa5Img],
    seoTitle: 'Lakefront Trout Short-Sleeve Fishing Polo | Safety Line',
    seoDescription: 'Short-sleeve sublimated fishing polo shirt with 3-button collar, olive camo woodland trout artwork, and breathable knit by Safety Line.',
    createdAt: '2026-12-11T10:20:00.000Z'
  },
  {
    id: 'prod-fa-06',
    name: 'Safety Line All-Weather Insulated Marine Fishing Gloves',
    slug: 'safety-line-all-weather-insulated-fishing-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Cold-water full-finger fishing gloves combining black and charcoal weather-resistant panels, high-visibility orange fingertip reinforcements, and extended cuff.',
    longDescription: 'Built for brisk offshore runs, winter river fishing, and damp marine conditions. Multi-panel insulated black and charcoal softshell construction pairs with high-visibility orange fingertip and thumb reinforcements and a snug bound cuff bearing the Safety Line wrist mark.',
    material: 'Insulated Weather-Resistant Softshell, Neoprene Cuff & Reinforced Palm',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black / Charcoal Grey / Safety Orange'],
    features: [
      'Insulated weather-resistant multi-panel shell engineered for cold-water angling and windy decks',
      'High-visibility safety-orange reinforced fingertips and thumb for abrasion resistance and low-light visibility',
      'Structured dorsal knuckle panel and bound extended wrist cuff helping block wind and splash',
      'Safety Line wrist branding with full OEM private-label color and logo customization'
    ],
    productCode: 'GW-FA-06',
    status: 'Active',
    displayOrder: 6,
    coverImage: fa6Img,
    galleryImages: [fa6Img],
    seoTitle: 'All-Weather Insulated Marine Fishing Gloves | Safety Line',
    seoDescription: 'Cold-water insulated fishing gloves in black, charcoal, and high-visibility orange with reinforced fingertips and extended cuff by Safety Line.',
    createdAt: '2026-12-11T10:25:00.000Z'
  },
  {
    id: 'prod-fa-07',
    name: 'Safety Line Raglan Wave Camo Performance Fishing Shirt',
    slug: 'safety-line-raglan-wave-camo-fishing-shirt',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Long-sleeve raglan fishing shirt featuring a clean white torso, blue watercolor wave-camo sleeves with thumbhole cuffs, chest logo, and full-back bass artwork.',
    longDescription: 'Performance tournament fishing jersey combining a crisp heat-reflecting white body with ergonomic blue wave-camo raglan sleeves, integrated thumbhole cuffs, subtle Safety Line SL chest branding, and full-color patriotic bass artwork across the back.',
    material: 'Featherlight Moisture-Wicking Polyester Spandex Knit',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Crisp White / Ocean Blue Wave Camo / Red-White-Blue Back'],
    features: [
      'Ergonomic raglan sleeve construction delivering unrestricted shoulder motion for overhead casting',
      'Integrated thumbhole cuffs keeping sleeves locked in place for extra back-of-hand sun protection',
      'Breathable quick-dry stretch knit keeping anglers cool during humid tournament days',
      'Full OEM customization for sleeve camo, front chest emblems, and custom back illustrations'
    ],
    productCode: 'GW-FA-07',
    status: 'Active',
    displayOrder: 7,
    coverImage: fa7Img,
    galleryImages: [fa7Img],
    seoTitle: 'Raglan Wave Camo Performance Fishing Shirt | Safety Line',
    seoDescription: 'White raglan long-sleeve fishing shirt with blue wave camo sleeves, thumbhole cuffs, and sublimated bass back graphic by Safety Line.',
    createdAt: '2026-12-11T10:30:00.000Z'
  },
  {
    id: 'prod-fa-08',
    name: 'Safety Line Stealth Cyan Wave Long-Sleeve Fishing Shirt',
    slug: 'safety-line-stealth-cyan-wave-fishing-shirt',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Sleek black crew-neck long-sleeve fishing shirt accented with cyan and slate wave camo panels, chest Safety Line emblem, and vertical cyan back stripe.',
    longDescription: 'Modern performance long-sleeve fishing top finished in stealth matte black with bold cyan and slate-grey wave camo accents wrapping the lower torso and forearms, complemented by a clean Safety Line SL chest emblem and vertical cyan upper-back stripe.',
    material: 'Quick-Dry Breathable Performance Polyester Knit',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Stealth Black / Cyan Wave / Slate Grey'],
    features: [
      'Stealth black silhouette accented with high-contrast cyan and slate-grey wave camo graphics',
      'Smooth moisture-wicking performance polyester engineered for breathable all-day comfort',
      'Minimalist vertical cyan back stripe leaving generous space for custom team or sponsor prints',
      'Wholesale export size runs with custom sublimation palettes and woven private labels'
    ],
    productCode: 'GW-FA-08',
    status: 'Active',
    displayOrder: 8,
    coverImage: fa8Img,
    galleryImages: [fa8Img],
    seoTitle: 'Stealth Cyan Wave Long-Sleeve Fishing Shirt | Safety Line',
    seoDescription: 'Black and cyan wave camo long-sleeve performance fishing shirt with quick-dry polyester knit and custom OEM branding by Safety Line.',
    createdAt: '2026-12-11T10:35:00.000Z'
  },
  {
    id: 'prod-fa-09',
    name: 'Safety Line Electric Blue Marlin Long-Sleeve Fishing Polo',
    slug: 'safety-line-electric-blue-marlin-fishing-polo',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Long-sleeve 3-button collared tournament fishing polo in electric ocean blue and black with leaping marlin artwork on front and back and chest Safety Line logo.',
    longDescription: 'Signature offshore tournament collared fishing polo combining electric ocean-blue moisture-wicking knit, jet-black side and hem panels, a 3-button sun-protective collar, chest Safety Line SL insignia, and matching leaping marlin illustrations on both front and back.',
    material: 'Breathable Sublimated Performance Polyester Knit (3-Button Polo)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Electric Ocean Blue / Jet Black'],
    features: [
      'Structured 3-button polo collar providing added neck shade and a crisp tournament look',
      'High-definition leaping marlin artwork sublimated across both front and back lower panels',
      'Contrasting jet-black side panels in lightweight quick-dry fabric for offshore breathability',
      'Engineered for custom charter fleets, tournament teams, and private-label OEM export orders'
    ],
    productCode: 'GW-FA-09',
    status: 'Active',
    displayOrder: 9,
    coverImage: fa9Img,
    galleryImages: [fa9Img],
    seoTitle: 'Electric Blue Marlin Long-Sleeve Fishing Polo | Safety Line',
    seoDescription: 'Electric blue and black collared long-sleeve tournament fishing polo with front and back marlin graphics by Safety Line.',
    createdAt: '2026-12-11T10:40:00.000Z'
  },
  {
    id: 'prod-fg-01',
    name: 'Safety Line Marine Kevlar® Anti-Puncture Fishing Gloves',
    slug: 'safety-line-marine-kevlar-anti-puncture-fishing-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Heavy-duty marine fishing gloves equipped with puncture-resistant Kevlar® palmar lining, textured silicone fish-scale grip, and water-repellent neoprene.',
    longDescription: 'Engineered for big game angling, deck handling, and saltwater wire leadering. Built with puncture-resistant Kevlar® thread shielding against sharp dorsal spines and hooks, high-friction silicone fish-scale grip palm, quick-dry neoprene, and a safety wrist pull tab.',
    material: 'Puncture-Resistant Kevlar® Stitching, Neoprene & Silicone Fish-Scale Palm',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Ocean Blue / Slate Grey'],
    features: [
      'Puncture-resistant Kevlar® palmar weave protecting against dorsal fins and wire leaders',
      'High-traction silicone fish-scale palm pattern for non-slip grip on wet, slimy catches',
      'Water-repellent neoprene backhand providing thermal insulation in cold spray',
      'Extended wrist gauntlet with heavy-duty pull tab and velcro strap'
    ],
    productCode: 'GW-FG-01',
    status: 'Active',
    displayOrder: 10,
    coverImage: fg1Img,
    galleryImages: [fg1Img],
    seoTitle: 'Safety Line Marine Kevlar Fishing Gloves',
    seoDescription: 'Saltwater protective fishing gloves crafted with Kevlar palm stitching, silicone fish-scale wet grip, and neoprene cuff by Safety Line.',
    createdAt: '2026-03-22T10:00:00.000Z'
  },
  {
    id: 'prod-fg-02',
    name: 'Safety Line Steel-Core Fillet & Cut-Resistant Gloves',
    slug: 'safety-line-steel-core-fillet-cut-resistant-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'ANSI Level 5 cut-resistant fish filleting gloves woven with stainless steel core fibers and crinkle nitrile dipped palm for knife safety.',
    longDescription: 'Engineered for commercial fish processing, offshore filleting, and razor-sharp knife work. Combines high-gauge stainless steel micro-wire core fibers with textured navy blue crinkle nitrile dipping that locks onto slippery fish skin.',
    material: 'Stainless Steel Wire Core, HPPE Fiber Knit & Crinkle Nitrile Dipped Palm',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Silver-Grey Knit / Navy Blue Dipped'],
    features: [
      'ANSI A5 / EN 388 Level 5 cut resistance preventing accidental blade slices',
      'Crinkle textured nitrile palm delivering superior grip in wet and oily conditions',
      'Seamless 13-gauge breathable knit shell for unmatched fingertip dexterity',
      'Snug elastic knit wrist keeping out scales and water runoff'
    ],
    productCode: 'GW-FG-02',
    status: 'Active',
    displayOrder: 11,
    coverImage: fg2Img,
    galleryImages: [fg2Img],
    seoTitle: 'Safety Line Steel-Core Fillet Cut-Resistant Gloves',
    seoDescription: 'Protective fillet and marine work gloves combining stainless steel core HPPE knit shell with crinkle nitrile dipped palm for wet grip.',
    createdAt: '2026-03-22T12:00:00.000Z'
  },
  {
    id: 'prod-fg-03',
    name: 'Safety Line Offshore Big Game Leadering Gloves',
    slug: 'safety-line-offshore-big-game-leadering-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'fishing-apparel',
    shortDescription: 'Heavy-duty offshore leadering fishing gloves featuring reinforced double-layer Kevlar® palm pads, cyan flex webbing, and grommet pull tab.',
    longDescription: 'Crafted for extreme offshore tournament angling, marlin wire leadering, and gaff handling. Features thick Kevlar® palmar armor that stops monofilament and fluorocarbon leader cuts, reinforced finger gussets, and quick-drying marine neoprene.',
    material: 'Double-Layer Kevlar® Palmar Armor, Marine Neoprene & Cyan Grip Webbing',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Cyan Teal / Stealth Black'],
    features: [
      'Double-layer heavy Kevlar® palm overlays engineered for heavy wire leader wraps',
      'Molded rubber finger bumpers protecting against gunwale impact and line snaps',
      'Quick-drying saltwater-resistant neoprene with drain ports',
      'Heavy-duty brass grommet pull tab for easy clipping onto tackle gear'
    ],
    productCode: 'GW-FG-03',
    status: 'Active',
    displayOrder: 12,
    coverImage: fg3Img,
    galleryImages: [fg3Img],
    seoTitle: 'Safety Line Offshore Big Game Leadering Gloves',
    seoDescription: 'Offshore protective fishing gloves with double-layer Kevlar palm pads, molded finger bumpers, and quick-dry marine neoprene by Safety Line.',
    createdAt: '2026-03-22T14:00:00.000Z'
  },

  // 6. Work Gloves Category (GW-WG)
  {
    id: 'prod-wg-01',
    name: 'Safety Line Heavy-Duty Split Cowhide Leather Work Gloves',
    slug: 'safety-line-heavy-duty-split-cowhide-leather-work-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'work-gloves',
    shortDescription: 'Industrial heavy-duty work gloves built with golden tan select split cowhide leather, keystone thumb, and rubberized safety cuff.',
    longDescription: 'Rugged job-site work gloves built with premium split-grain cowhide leather, reinforced keystone thumb saddle, double-needle bonded nylon stitching, and rubberized safety cuff for lumber handling, brick masonry, and heavy rigging.',
    material: '1.2mm Select Split Cowhide Leather & Heavy Duty Canvas Back',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Golden Tan Cowhide / Natural Canvas'],
    features: [
      'Heavy-duty 1.2mm select split cowhide leather palm and fingertips',
      'Reinforced keystone thumb for natural grip ergonomics and reduced hand fatigue',
      'Double-stitched palm stress zones with heat-resistant Kevlar® thread',
      'Rubberized safety cuff protecting wrists and allowing rapid slip-off'
    ],
    productCode: 'GW-WG-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: wg1Img,
    galleryImages: [wg1Img],
    seoTitle: 'Safety Line Split Cowhide Leather Work Gloves',
    seoDescription: 'Industrial work gloves built from 1.2mm split cowhide leather with keystone thumb, canvas back, and safety cuff for USA, UK, and Europe buyers.',
    createdAt: '2026-03-23T08:00:00.000Z'
  },
  {
    id: 'prod-wg-02',
    name: 'Safety Line High-Visibility Site Utility Work Gloves',
    slug: 'safety-line-high-visibility-site-utility-work-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'work-gloves',
    shortDescription: 'Modern construction site utility work gloves featuring high-visibility fluorescent lime-yellow backhand and microfiber synthetic leather palm.',
    longDescription: 'Engineered for commercial construction, equipment operators, and roadwork crews. Features fluorescent lime-yellow stretch mesh for maximum daytime worker visibility, padded abrasion-resistant microfiber palm, and an elastic wrist with hook-and-loop closure.',
    material: 'Fluorescent Lime-Yellow Stretch Spandex & Microfiber Synthetic Leather',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['High-Vis Lime Yellow / Stealth Black'],
    features: [
      'High-visibility fluorescent lime-yellow backhand for daytime job-site signaling',
      'Padded abrasion-resistant microfiber synthetic leather palm',
      'Breathable 4-way stretch fabric between fingers for all-day comfort',
      'Adjustable hook-and-loop velcro wrist strap keeping out sawdust and gravel'
    ],
    productCode: 'GW-WG-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: wg2Img,
    galleryImages: [wg2Img],
    seoTitle: 'Safety Line High-Visibility Utility Work Gloves',
    seoDescription: 'High-visibility protective work gloves featuring fluorescent lime stretch spandex and padded microfiber leather palm for construction crews.',
    createdAt: '2026-03-23T10:00:00.000Z'
  },
  {
    id: 'prod-wg-03',
    name: 'Safety Line Extreme Rigging TPR Impact Work Gloves',
    slug: 'safety-line-extreme-rigging-tpr-impact-work-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'work-gloves',
    shortDescription: 'Heavy-duty oilfield and rigging impact work gloves featuring safety orange dorsal mesh and flexible segmented black TPR impact armor.',
    longDescription: 'Engineered for oil & gas drilling, heavy steel erection, and industrial rigging. Features molded thermal TPR impact guards running the length of each finger and knuckle to absorb heavy pinch and crush impacts, paired with a reinforced leather palm.',
    material: 'Thermal TPR Impact Skeleton, High-Vis Orange Mesh & Leather Palm',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Safety Orange / Stealth Black Armor'],
    features: [
      'ANSI/ISEA 138 Level 2 flexible TPR impact armor shielding knuckles and fingers',
      'High-visibility safety orange mesh back for clear hand signaling around cranes',
      'Abrasion-resistant black leather palm with high-tensile Kevlar® stitching',
      'Wide neoprene wrist cuff with adjustable pull tab closure'
    ],
    productCode: 'GW-WG-03',
    status: 'Active',
    displayOrder: 3,
    coverImage: wg3Img,
    galleryImages: [wg3Img],
    seoTitle: 'Safety Line Extreme Rigging TPR Impact Work Gloves',
    seoDescription: 'Industrial work gloves with segmented TPR dorsal impact armor, safety orange mesh back, and Kevlar-stitched leather palm by Safety Line.',
    createdAt: '2026-03-23T12:00:00.000Z'
  },

  // 7. Mechanics Gloves Category (GW-MG)
  {
    id: 'prod-mg-01',
    name: 'Safety Line Stealth TPR Armor Automotive Mechanics Gloves',
    slug: 'safety-line-stealth-tpr-armor-automotive-mechanics-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'mechanics-gloves',
    shortDescription: 'Professional workshop mechanics gloves featuring molded TPR impact knuckle armor, silicone hex grip Clarino palm, and touchscreen fingers.',
    longDescription: 'Engineered for automotive technicians, engine overhauls, and race pit crews. Features full-coverage low-profile black TPR impact armor that deflects wrench slips, durable Clarino synthetic leather palm with silicone hex grip, and touchscreen compatibility.',
    material: 'Clarino Synthetic Leather, Silicone Hex Matrix & Molded TPR Impact Ribs',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Stealth Matte Black'],
    features: [
      'Molded thermal TPR impact protection across knuckles and metacarpals',
      'High-tactile Clarino synthetic leather palm with silicone hex grip matrix',
      'EVA foam heel pad absorbing pneumatic impact wrench vibrations',
      'Touchscreen conductive thumb and index finger pads for diagnostic tablets'
    ],
    productCode: 'GW-MG-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: mg1Img,
    galleryImages: [mg1Img],
    seoTitle: 'Safety Line Stealth TPR Armor Mechanics Gloves',
    seoDescription: 'Protective work and mechanics gloves featuring Clarino synthetic leather palm, silicone hex grip, TPR knuckle ribs, and touchscreen fingers.',
    createdAt: '2026-03-24T08:00:00.000Z'
  },
  {
    id: 'prod-mg-02',
    name: 'Safety Line Cobalt Precision Technician Mechanics Gloves',
    slug: 'safety-line-cobalt-precision-technician-mechanics-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'mechanics-gloves',
    shortDescription: 'High-dexterity automotive technician gloves featuring vibrant cobalt blue stretch spandex, TPR knuckle shields, and tactile grey Clarino palm.',
    longDescription: 'Engineered for electrical wiring, precision engine timing, and tight engine bay maneuvering. Combines breathable 4-way stretch cobalt blue spandex with flexible segmented TPR knuckle protection and a 0.6mm ultra-sensitive grey Clarino palm.',
    material: 'Cobalt Breathable Spandex, TPR Finger Flex Armor & Suede Palm',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Cobalt Blue / Stealth Black'],
    features: [
      '0.6mm ultra-sensitive synthetic suede palm for small nut and bolt tactile sensitivity',
      'Segmented TPR knuckle flex armor that moves effortlessly with hand articulation',
      'Breathable 4-way stretch cobalt blue mesh for evaporative cooling in hot shops',
      'Reinforced thumb saddle for extended wrenching durability'
    ],
    productCode: 'GW-MG-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: mg2Img,
    galleryImages: [mg2Img],
    seoTitle: 'Safety Line Cobalt Precision Mechanics Gloves',
    seoDescription: 'High-dexterity protective work and technician gloves with 0.6mm synthetic suede palm, cobalt stretch spandex, and flexible TPR finger armor.',
    createdAt: '2026-03-24T10:00:00.000Z'
  },
  {
    id: 'prod-mg-03',
    name: 'Safety Line Diesel Heavy-Machinery Oily-Grip Gloves',
    slug: 'safety-line-diesel-heavy-machinery-oily-grip-gloves',
    categoryId: 'cat-gearwear',
    categoryName: 'Gearwear',
    subcategory: 'mechanics-gloves',
    shortDescription: 'Heavy-machinery diesel mechanic gloves with micro-sandy nitrile dipped palm, hi-vis red impact ribs, and seamless breathable knit.',
    longDescription: 'Engineered for diesel engine mechanics, hydraulic fluid lines, and heavy equipment maintenance. Incorporates a double-dipped micro-sandy nitrile palm that repels motor oils and fuels while maintaining maximum friction on greasy bolts.',
    material: 'Micro-Sandy Nitrile Dipped Palm, Hi-Vis Red TPR & Seamless Knit Shell',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Charcoal Grey / Hi-Vis Red Armor'],
    features: [
      'Double-dipped micro-sandy nitrile palm repelling motor oil, diesel fuel, and grease',
      'Hi-vis red molded TPR impact ribs protecting dorsal knuckles and fingers',
      'Seamless 13-gauge breathable knit shell preventing hand perspiration',
      'Extended knit wrist cuff preventing grease ingress'
    ],
    productCode: 'GW-MG-03',
    status: 'Active',
    displayOrder: 3,
    coverImage: mg3Img,
    galleryImages: [mg3Img],
    seoTitle: 'Safety Line Diesel Heavy-Machinery Work Gloves',
    seoDescription: 'Oily-grip industrial work and mechanics gloves with double-dipped micro-sandy nitrile palm and TPR impact ribs made by Safety Line Sialkot.',
    createdAt: '2026-03-24T12:00:00.000Z'
  }
];
