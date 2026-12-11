import { Product } from '../types';
import womenSportsSetImg from '../assets/images/blank_gymwear_set_1792247564534.jpg';
import blueMuscleTankImg from '../assets/images/blank_gymwear_set_1792247564534.jpg';
import whiteLongSleeveImg from '../assets/images/blank_tshirts_rack_1792247565391.jpg';
import whiteGraphicTankImg from '../assets/images/blank_tshirts_rack_1792247565391.jpg';
import greenPufferJacketImg from '../assets/images/blank_tech_jacket_1792247565413.jpg';
import alpineSkiJacketImg from '../assets/images/blank_tech_jacket_1792247565413.jpg';
import mauveZipJacketImg from '../assets/images/blank_hoodies_rack_1792247566505.jpg';
import greyHalfzipShirtImg from '../assets/images/blank_hoodies_rack_1792247566505.jpg';
import terracottaRunTankImg from '../assets/images/blank_tracksuit_set_1792247567002.jpg';
import blackGymStringerImg from '../assets/images/blank_tracksuit_set_1792247567002.jpg';
import fitnessApparel1Img from '../assets/images/fitness_apparel_1.png';
import fitnessApparel2Img from '../assets/images/fitness_apparel_2.png';
import fitnessApparel3Img from '../assets/images/fitness_apparel_3.png';
import fitnessApparel4Img from '../assets/images/fitness_apparel_4.png';
import fitnessApparel5Img from '../assets/images/fitness_apparel_5.png';
import fitnessApparel6Img from '../assets/images/fitness_apparel_6.png';
import fitnessApparel7Img from '../assets/images/fitness_apparel_7.png';
import fitnessApparel8Img from '../assets/images/fitness_apparel_8.png';

export const hosieryProducts: Product[] = [
  // 1. GymWear Category
  {
    id: 'prod-acc-gw-01',
    name: 'Pro-Fit Seamless GymWear Training Set',
    slug: 'pro-fit-seamless-gymwear-training-set',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'gymwear',
    shortDescription: 'High-stretch ergonomic gym workout set with seamless compression knits and zoned moisture release.',
    longDescription: 'Engineered for bodybuilding, high-intensity functional training, and gym workouts. Woven with 4-way micro-elasticity yarn that adapts dynamically to deep squatting and pressing movements without slipping.',
    material: '85% Technical Polyamide, 15% Spandex High-Tensile Knit',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    features: [
      'Seamless friction-free circular knit construction',
      'Targeted sweat evaporation capillary matrix',
      'Non-slip compressive waistband with elastic recovery',
      'Anti-microbial silver-ion odor protection'
    ],
    productCode: 'ACC-GW-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: womenSportsSetImg,
    galleryImages: [womenSportsSetImg],
    seoTitle: 'Pro-Fit Seamless Gymwear Set | Safety Line',
    seoDescription: 'High-stretch seamless gymwear set manufactured by Safety Line in 85% polyamide and 15% spandex knit for private-label fitness clothing wholesale.',
    createdAt: '2026-03-15T08:00:00.000Z'
  },
  {
    id: 'prod-acc-gw-02',
    name: 'FlexCore Athletic Gym Performance Top',
    slug: 'flexcore-athletic-gym-performance-top',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'gymwear',
    shortDescription: 'Featherlight athletic training top engineered with breathable micro-mesh back panels and anti-chafe seams.',
    longDescription: 'Designed for relentless weight training cycles and cardio workouts. Offers supreme airflow and soft skin feel that keeps lifters cool during long training blocks.',
    material: '88% Poly-Microfiber, 12% Lycra (180 GSM)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Micro-porous heat dissipation back channels',
      'Flatlock ergonomic anti-chafe seaming',
      'Dynamic 4-way stretch unrestricted range',
      'Safety Line authentic craftsmanship insignia'
    ],
    productCode: 'ACC-GW-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: blueMuscleTankImg,
    galleryImages: [blueMuscleTankImg],
    seoTitle: 'FlexCore Gym Performance Top | Safety Line',
    seoDescription: 'Breathable 180 GSM poly-microfiber and Lycra gym top with flatlock seams from Safety Line, a direct gymwear manufacturer in Sialkot.',
    createdAt: '2026-03-16T08:00:00.000Z'
  },

  // 2. T-shirts Category
  {
    id: 'prod-acc-ts-01',
    name: 'Apex Classic Combed Cotton Performance T-Shirt',
    slug: 'apex-classic-combed-cotton-performance-t-shirt',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 't-shirts',
    shortDescription: 'Ultra-soft combed cotton athletic crewneck tee with reinforced collar recovery and tailored silhouette.',
    longDescription: 'Crafted from ring-spun super-combed cotton fibers blended with lightweight polyester for shape stabilization. Features reinforced shoulder taping that prevents collar stretching wash after wash.',
    material: '60% Super-Combed Cotton, 40% High-Grade Polyester (175 GSM)',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Ring-spun super-combed cotton for smooth tactile comfort',
      'Shoulder-to-shoulder inner tape reinforcement',
      'Twin-needle hem and sleeve finishing',
      'Pre-shrunk dimensional integrity guarantee'
    ],
    productCode: 'ACC-TS-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: whiteLongSleeveImg,
    galleryImages: [whiteLongSleeveImg],
    seoTitle: 'Apex Combed Cotton Athletic T-Shirt | Safety Line',
    seoDescription: '175 GSM combed cotton and polyester crewneck athletic tee from Safety Line, a wholesale athletic T-shirt manufacturer exporting worldwide.',
    createdAt: '2026-03-17T08:00:00.000Z'
  },
  {
    id: 'prod-acc-ts-02',
    name: 'VaporDry High-Cadence Athletic T-Shirt',
    slug: 'vapordry-high-cadence-athletic-t-shirt',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 't-shirts',
    shortDescription: 'Technical moisture-dispersion polyester training tee designed for fast evaporation and zero sweat cling.',
    longDescription: 'Engineered for athletes needing rapid moisture expulsion. The micro-waffle knit face lifts perspiration away from the skin instantly to maintain dry skin contact.',
    material: '100% VaporDry Performance Polyester Filament',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Rapid vapor evaporation micro-waffle knit matrix',
      'Chafe-free ergonomic collar binding',
      'Anti-odor active treatment',
      'Reflective Safety Line accent branding'
    ],
    productCode: 'ACC-TS-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: whiteGraphicTankImg,
    galleryImages: [whiteGraphicTankImg],
    seoTitle: 'VaporDry Athletic Training T-Shirt | Safety Line',
    seoDescription: 'Quick-drying micro-waffle polyester performance tee engineered for active training and custom OEM fitness clothing runs by Safety Line.',
    createdAt: '2026-03-18T08:00:00.000Z'
  },

  // 3. Jackets Category
  {
    id: 'prod-acc-jk-01',
    name: 'ShieldPro Technical Athletic Windbreaker Jacket',
    slug: 'shieldpro-technical-athletic-windbreaker-jacket',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'jackets',
    shortDescription: 'Lightweight weather-resistant athletic training jacket with water-repellent shell and ventilation eyelets.',
    longDescription: 'Engineered for team outerwear, outdoor training, and track warm-ups. Features a durable water repellent (DWR) ripstop shell, breathable interior mesh, and heavy-duty YKK zippers with custom pullers.',
    material: '100% Water-Repellent Ripstop Nylon with Breathable Poly Mesh Lining',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Durable water-repellent (DWR) wind-blocking shell',
      'Breathable interior mesh lining preventing moisture condensation',
      'Dual secure zippered side hand pockets and interior chest pocket',
      'Elastic storm cuffs and adjustable shock-cord waist hem'
    ],
    productCode: 'ACC-JK-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: greenPufferJacketImg,
    galleryImages: [greenPufferJacketImg],
    seoTitle: 'ShieldPro Athletic Windbreaker Jacket | Safety Line',
    seoDescription: 'Lightweight DWR ripstop nylon windbreaker jacket with breathable mesh lining and YKK zippers, produced for teamwear and wholesale buyers.',
    createdAt: '2026-03-19T08:00:00.000Z'
  },
  {
    id: 'prod-acc-jk-02',
    name: 'ThermalStorm Hybrid Athletic Zip Jacket',
    slug: 'thermalstorm-hybrid-athletic-zip-jacket',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'jackets',
    shortDescription: 'All-weather athletic zip jacket with bonded thermal fleece interior and protective stand-up collar.',
    longDescription: 'Combines the flexibility of an active mid-layer with the weather resistance of an outer shell. Perfect for cold-weather field training, athletic coaching staff, and team travel.',
    material: 'Bonded 3-Layer Softshell (92% Poly, 8% Elastane) with Micro-Fleece Back',
    sizes: ['M', 'L', 'XL', 'XXL'],
    features: [
      'Micro-brushed internal thermal insulation fleece',
      'Wind-resistant 4-way stretch flexible outer shell',
      'Stand-up chin guard collar with reverse-coil front zipper',
      'Bar-tack reinforced stress points for maximum durability'
    ],
    productCode: 'ACC-JK-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: alpineSkiJacketImg,
    galleryImages: [alpineSkiJacketImg],
    seoTitle: 'ThermalStorm Softshell Zip Jacket | Safety Line',
    seoDescription: 'Bonded 3-layer softshell jacket with brushed micro-fleece backing for cold-weather athletic training and workwear outerwear export.',
    createdAt: '2026-03-20T08:00:00.000Z'
  },

  // 4. Hoodies Category
  {
    id: 'prod-acc-hd-01',
    name: 'Heavyweight Pro Athletic Pullover Hoodie',
    slug: 'heavyweight-pro-athletic-pullover-hoodie',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'hoodies',
    shortDescription: 'Premium 320 GSM brushed fleece athletic hoodie with double-lined hood and reinforced kangaroo pocket.',
    longDescription: 'Spun from heavy-gauge cotton-rich fleece that delivers soft interior warmth and durable structure. Features heavy-duty ribbed cuffs, braided drawstrings, and reinforced kangaroo pocket bar-tacking.',
    material: '80% Premium Cotton, 20% Polyester Heavyweight Fleece (320 GSM)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Heavyweight 320 GSM interior brushed thermal fleece',
      'Double-ply structured hood with metal eyelets and flat-braided cords',
      'Spandex-ribbed cuffs and hem maintaining snug fit',
      'Deep kangaroo pocket with internal concealed phone sleeve'
    ],
    productCode: 'ACC-HD-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: mauveZipJacketImg,
    galleryImages: [mauveZipJacketImg],
    seoTitle: 'Heavyweight 320 GSM Pullover Hoodie | Safety Line',
    seoDescription: 'Heavyweight 320 GSM cotton-poly brushed fleece pullover hoodie from Safety Line, a wholesale hoodie manufacturer for USA, UK, and Europe.',
    createdAt: '2026-03-21T08:00:00.000Z'
  },
  {
    id: 'prod-acc-hd-02',
    name: 'FlexWarm Technical Full-Zip Training Hoodie',
    slug: 'flexwarm-technical-full-zip-training-hoodie',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'hoodies',
    shortDescription: 'Performance full-zip athletic hoodie engineered for dynamic warm-ups and cold-weather gym sessions.',
    longDescription: 'Designed for athletic movement and quick transitions. Features an ergonomic raglan sleeve cut, full-length front zipper, and moisture-wicking fleece that breathes during warm-up sets.',
    material: '75% Cotton, 20% Polyester, 5% Elastane Flex-Fleece (290 GSM)',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    features: [
      'Ergonomic raglan sleeve articulation for full overhead mobility',
      'Full-length YKK front zipper with self-fabric zipper garage',
      'Dual concealed zippered hand pockets',
      'Low-profile athletic hood fit'
    ],
    productCode: 'ACC-HD-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: greyHalfzipShirtImg,
    galleryImages: [greyHalfzipShirtImg],
    seoTitle: 'FlexWarm Full-Zip Training Hoodie | Safety Line',
    seoDescription: '290 GSM cotton-poly-elastane full-zip training hoodie with raglan sleeves and YKK zipper, made to order for private-label fitness lines.',
    createdAt: '2026-03-22T08:00:00.000Z'
  },

  // 5. Tracksuit (Summer & Winter) Category
  {
    id: 'prod-acc-tr-01',
    name: 'DualSeason Performance Tracksuit (Summer Series)',
    slug: 'dualseason-performance-tracksuit-summer-series',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'tracksuits',
    shortDescription: 'Ultra-breathable lightweight summer tracksuit set engineered with rapid-dry poly tricot and tapered track pants.',
    longDescription: 'Specially designed for warm-weather training, athletic warm-ups, and summer team travel. Includes a zip-up jacket with stand collar and matching lightweight pants with ankle zippers for quick shoe-on changes.',
    material: '100% Breathable Lightweight Poly Tricot (180 GSM)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Summer lightweight micro-porous breathable poly tricot',
      'Athletic stand collar jacket with full-zip front',
      'Tapered track pants with elastic waist and internal drawstring',
      'Ankle side zippers for effortless on/off over training shoes'
    ],
    productCode: 'ACC-TR-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: terracottaRunTankImg,
    galleryImages: [terracottaRunTankImg],
    seoTitle: 'DualSeason Summer Poly Tracksuit | Safety Line',
    seoDescription: '180 GSM breathable poly-tricot summer tracksuit with tapered pants and ankle zippers from Safety Line, a wholesale tracksuit manufacturer.',
    createdAt: '2026-03-23T08:00:00.000Z'
  },
  {
    id: 'prod-acc-tr-02',
    name: 'DualSeason Insulated Tracksuit (Winter Series)',
    slug: 'dualseason-insulated-tracksuit-winter-series',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'tracksuits',
    shortDescription: 'Thermal brushed fleece winter tracksuit set built for cold-weather training and outdoor athletic conditioning.',
    longDescription: 'Constructed for winter conditioning, sub-zero warm-ups, and travel. Features heavy thermal brushed poly-cotton fleece that seals in core warmth while resisting moisture and wind chill.',
    material: '65% Combed Cotton, 35% Polyester Brushed Winter Fleece (310 GSM)',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    features: [
      'Dense 310 GSM thermal brushed interior fleece for winter insulation',
      'Wind-blocking ribbed collar, cuffs, and waistband',
      'Zippered side pockets on both jacket and track pants',
      'Reinforced gusset crotch and knee articulation'
    ],
    productCode: 'ACC-TR-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: blackGymStringerImg,
    galleryImages: [blackGymStringerImg],
    seoTitle: 'DualSeason Winter Fleece Tracksuit | Safety Line',
    seoDescription: '310 GSM brushed winter cotton-poly fleece tracksuit with ribbed wind cuffs and zippered pockets for cold-weather athletic teams.',
    createdAt: '2026-03-24T08:00:00.000Z'
  },

  // 6. Fitness Apparel Category (8 Official Transparent-Cutout Activewear Styles)
  {
    id: 'prod-acc-fa-01',
    name: 'Safety Line Contrast-Stripe Fleece Hoodie & Jogger Tracksuit Set',
    slug: 'safety-line-contrast-stripe-fleece-hoodie-jogger-set',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'fitness-apparel',
    shortDescription: 'Two-piece yellow and black contrast-stripe fleece pullover hoodie and tapered jogger tracksuit with Safety Line SL chest and thigh emblems.',
    longDescription: 'Coordinated two-piece athletic warm-up tracksuit combining a brushed fleece pullover hoodie and matching tapered joggers. Finished in signal yellow with bold jet-black vertical contrast stripes along both sleeves and outer legs, drawstring hood, kangaroo pocket, ribbed cuffs, and Safety Line SL branding for private-label fitness collections.',
    material: 'Brushed Cotton-Polyester Athletic Fleece Knit',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Signal Yellow', 'Jet Black'],
    features: [
      'Matching pullover hoodie and tapered drawstring jogger set',
      'Full-length black contrast stripes along sleeves and outer pant legs',
      'Front kangaroo pocket, drawstring hood, and ribbed cuffs',
      'Available for custom colorways, private-label logos, and OEM export'
    ],
    productCode: 'ACC-FA-01',
    status: 'Active',
    displayOrder: 1,
    coverImage: fitnessApparel1Img,
    galleryImages: [fitnessApparel1Img],
    seoTitle: 'Contrast-Stripe Fleece Hoodie & Jogger Tracksuit Set | Safety Line',
    seoDescription: 'Two-piece yellow and black contrast-stripe fleece hoodie and jogger tracksuit set manufactured by Safety Line for wholesale fitness apparel brands.',
    createdAt: '2026-12-11T12:01:00.000Z'
  },
  {
    id: 'prod-acc-fa-02',
    name: 'Safety Line Stealth Matte Sports Bra & High-Waisted Leggings Set',
    slug: 'safety-line-stealth-matte-sports-bra-leggings-set',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'fitness-apparel',
    shortDescription: 'Sleek matte black two-piece women’s activewear set pairing a scoop-neck supportive sports bra with full-length high-waisted compression leggings.',
    longDescription: 'Coordinated studio and gym activewear set engineered in smooth matte black 4-way stretch compression knit. Features a scoop-neck sports bra with a wide stabilizing underbust band and matching full-length high-waisted leggings accented with crisp white Safety Line SL emblems on the chest and thigh.',
    material: '4-Way Stretch Polyamide-Spandex Compression Knit',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Stealth Matte Black', 'Optic White'],
    features: [
      'Coordinated scoop-neck sports bra and high-waisted full-length leggings',
      'Smooth 4-way stretch compression fabric with reliable shape recovery',
      'Wide supportive underbust elastic and stay-put high-rise waistband',
      'Crisp heat-transfer Safety Line SL branding with custom OEM options'
    ],
    productCode: 'ACC-FA-02',
    status: 'Active',
    displayOrder: 2,
    coverImage: fitnessApparel2Img,
    galleryImages: [fitnessApparel2Img],
    seoTitle: 'Stealth Matte Sports Bra & High-Waisted Leggings Set | Safety Line',
    seoDescription: 'Matte black 4-way stretch sports bra and high-waisted compression leggings set from Safety Line, a direct fitness clothing manufacturer.',
    createdAt: '2026-12-11T12:02:00.000Z'
  },
  {
    id: 'prod-acc-fa-03',
    name: 'Safety Line Lavender Seamless Ribbed High-Waisted Leggings',
    slug: 'safety-line-lavender-seamless-ribbed-leggings',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'fitness-apparel',
    shortDescription: 'Full-length lavender seamless ribbed high-waisted athletic leggings with wide compressive waistband and contoured knit leg panels.',
    longDescription: 'Seamless circular-knit women’s fitness leggings in soft lavender-periwinkle designed for yoga, pilates, and studio conditioning. Built with a deep ribbed high-rise waistband, textured micro-ribbed leg panels for breathable comfort, snug ankle cuffs, and white Safety Line SL hip branding.',
    material: 'Seamless Ribbed Nylon-Elastane Knit',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Lavender Periwinkle', 'White'],
    features: [
      'Seamless circular-knit construction minimizing chafe during movement',
      'Deep ribbed high-waisted band offering secure core hold',
      'Contoured ribbed leg texture with fitted ankle cuffs',
      'Custom dye-matching and private-label activewear manufacturing'
    ],
    productCode: 'ACC-FA-03',
    status: 'Active',
    displayOrder: 3,
    coverImage: fitnessApparel3Img,
    galleryImages: [fitnessApparel3Img],
    seoTitle: 'Lavender Seamless Ribbed High-Waisted Leggings | Safety Line',
    seoDescription: 'Seamless ribbed high-waisted lavender fitness leggings with compressive waistband manufactured by Safety Line for wholesale activewear labels.',
    createdAt: '2026-12-11T12:03:00.000Z'
  },
  {
    id: 'prod-acc-fa-04',
    name: 'Safety Line Cushioned Athletic Crew Compression Socks',
    slug: 'safety-line-cushioned-athletic-crew-compression-socks',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'fitness-apparel',
    shortDescription: 'Black and signal red cushioned mid-calf athletic crew socks with ribbed arch support band and reinforced heel and toe zones.',
    longDescription: 'Performance athletic crew socks knitted for running, gym training, and team sports. Designed in jet black with high-contrast signal red cushioned underfoot zones across the heel, arch sole, and toe box, paired with a supportive midfoot compression rib and stay-up crew cuff.',
    material: 'Combed Cotton, Performance Nylon & Spandex Knit',
    sizes: ['S/M', 'L/XL'],
    colors: ['Stealth Black', 'Signal Red'],
    features: [
      'High-contrast cushioned heel, sole, and reinforced toe padding',
      'Ribbed midfoot arch-support band for locked-in shoe stability',
      'Breathable upper knit zones with stay-up ribbed crew cuff',
      'Available for custom jacquard logos and retail multi-pack packaging'
    ],
    productCode: 'ACC-FA-04',
    status: 'Active',
    displayOrder: 4,
    coverImage: fitnessApparel4Img,
    galleryImages: [fitnessApparel4Img],
    seoTitle: 'Cushioned Athletic Crew Compression Socks | Safety Line',
    seoDescription: 'Black and red cushioned athletic crew compression socks with arch support and reinforced sole from Safety Line fitness apparel manufacturing.',
    createdAt: '2026-12-11T12:04:00.000Z'
  },
  {
    id: 'prod-acc-fa-05',
    name: 'Safety Line Stealth Criss-Cross Multi-Strap Back Sports Bra',
    slug: 'safety-line-stealth-criss-cross-strap-sports-bra',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'fitness-apparel',
    shortDescription: 'Jet black athletic sports bra featuring breathable triple criss-cross back straps, adjustable 3-row hook-and-eye back closure, and wide underbust band.',
    longDescription: 'Engineered for high-output studio and strength sessions, this stealth black sports bra pairs a clean scoop front silhouette with an open triple criss-cross multi-strap back for shoulder freedom and airflow. Completed with an adjustable 3-row hook-and-eye clasp and a wide underbust band featuring the white Safety Line SL emblem.',
    material: 'High-Support Nylon-Spandex Performance Knit',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Jet Black', 'White'],
    features: [
      'Triple criss-cross open-back strap architecture for airflow and mobility',
      'Adjustable 3-row hook-and-eye back closure for personalized band tension',
      'Wide supportive front underbust band with crisp SL insignia',
      'Custom pad options, private-label sizing, and bulk OEM export'
    ],
    productCode: 'ACC-FA-05',
    status: 'Active',
    displayOrder: 5,
    coverImage: fitnessApparel5Img,
    galleryImages: [fitnessApparel5Img],
    seoTitle: 'Stealth Criss-Cross Multi-Strap Sports Bra | Safety Line',
    seoDescription: 'Black criss-cross multi-strap back sports bra with 3-row hook-and-eye closure manufactured by Safety Line for wholesale fitness brands.',
    createdAt: '2026-12-11T12:05:00.000Z'
  },
  {
    id: 'prod-acc-fa-06',
    name: 'Safety Line Ocean Wave Sublimated Racerback Sports Bra',
    slug: 'safety-line-ocean-wave-sublimated-racerback-sports-bra',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'fitness-apparel',
    shortDescription: 'Sublimated periwinkle and navy racerback sports bra with front criss-cross white line graphics, geometric wave-print back, and contrast black trim.',
    longDescription: 'Full-dye sublimated racerback sports bra blending a soft lavender-to-navy front gradient with crisp white criss-cross line artwork and an intricate dark-navy geometric wave pattern across the racerback. Bound with durable black edge trim and finished with an inner-neck Safety Line SL emblem.',
    material: 'Sublimated 4-Way Stretch Polyester-Spandex Knit',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Periwinkle Lavender', 'Deep Navy', 'Optic White'],
    features: [
      'Fade-resistant full-dye sublimation with front line and back wave graphics',
      'Ergonomic racerback cut allowing unrestricted overhead movement',
      'Reinforced black edge binding and wide elastic bottom band',
      'Ready for custom all-over brand prints and private-label activewear lines'
    ],
    productCode: 'ACC-FA-06',
    status: 'Active',
    displayOrder: 6,
    coverImage: fitnessApparel6Img,
    galleryImages: [fitnessApparel6Img],
    seoTitle: 'Ocean Wave Sublimated Racerback Sports Bra | Safety Line',
    seoDescription: 'Sublimated periwinkle and navy racerback sports bra with 4-way stretch knit manufactured by Safety Line for custom fitness apparel brands.',
    createdAt: '2026-12-11T12:06:00.000Z'
  },
  {
    id: 'prod-acc-fa-07',
    name: 'Safety Line Heather Grey Drop-Armhole Performance Muscle Tank',
    slug: 'safety-line-heather-grey-drop-armhole-muscle-tank',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'fitness-apparel',
    shortDescription: 'Sleeveless heather grey drop-armhole gym muscle tank with deep cut-away armholes, curved drop-tail hem, and bold charcoal Safety Line SL chest print.',
    longDescription: 'Built for weightlifting, hypertrophy training, and warm-weather gym workouts. Cut from soft breathable heather grey jersey with generously dropped armholes for full upper-body airflow and mobility, a contoured scoop drop-tail hem, and a prominent charcoal Safety Line SL chest graphic.',
    material: 'Breathable Cotton-Polyester Heather Jersey Knit',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Heather Grey', 'Charcoal'],
    features: [
      'Deep drop-armhole cut built for unrestricted shoulder and chest training',
      'Soft breathable heather grey athletic jersey with curved drop-tail hem',
      'Bold centered charcoal Safety Line SL chest graphic',
      'Customizable screen prints, fabric weights, and woven hem labels'
    ],
    productCode: 'ACC-FA-07',
    status: 'Active',
    displayOrder: 7,
    coverImage: fitnessApparel7Img,
    galleryImages: [fitnessApparel7Img],
    seoTitle: 'Heather Grey Drop-Armhole Muscle Tank | Safety Line',
    seoDescription: 'Sleeveless heather grey drop-armhole gym muscle tank manufactured by Safety Line, a direct gymwear and fitness clothing manufacturer.',
    createdAt: '2026-12-11T12:07:00.000Z'
  },
  {
    id: 'prod-acc-fa-08',
    name: 'Safety Line Heather Grey & Black Mesh-Hem Training Shorts',
    slug: 'safety-line-heather-grey-black-mesh-hem-training-shorts',
    categoryId: 'cat-hosiery',
    categoryName: 'Accessories',
    subcategory: 'fitness-apparel',
    shortDescription: 'Heather grey athletic training shorts with contrast black drawstring waistband, black side stripes, breathable lower-back mesh hem panels, and rear pocket.',
    longDescription: 'Versatile above-the-knee gym and conditioning shorts crafted from soft heather grey French terry knit accented with a contrast jet-black elastic waistband, external drawstring, black side-seam panels, ventilated black mesh lower-back hem inserts, a rear patch pocket, and black Safety Line SL thigh logo.',
    material: 'French Terry Cotton-Polyester Knit with Mesh Hem Panels',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Heather Grey', 'Jet Black'],
    features: [
      'Contrast jet-black elastic waistband with external adjustable drawstring',
      'Breathable black mesh lower-back hem inserts and contrast side panels',
      'Convenient rear patch pocket and athletic above-the-knee length',
      'Full OEM customization for gymwear, club, and private-label orders'
    ],
    productCode: 'ACC-FA-08',
    status: 'Active',
    displayOrder: 8,
    coverImage: fitnessApparel8Img,
    galleryImages: [fitnessApparel8Img],
    seoTitle: 'Heather Grey & Black Mesh-Hem Training Shorts | Safety Line',
    seoDescription: 'Heather grey and black athletic training shorts with drawstring waist and mesh hem panels manufactured by Safety Line for wholesale gymwear.',
    createdAt: '2026-12-11T12:08:00.000Z'
  }
];
