import React, { useState, useEffect, useMemo } from 'react';
import { 
  ArrowLeft, 
  Search, 
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Filter,
  Sparkles,
  Eye,
  LayoutGrid,
  List,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from '../lib/router';
import { AccessoriesWindow, ACCESSORIES_WINDOWS } from '../data/accessoriesWindows';
import { Product, Settings } from '../types';
import { CANONICAL_ORIGIN, getBreadcrumbSchema, getOrganizationSchema, toAbsoluteUrl } from '../lib/seoSchemas';
import SmoothImage from './SmoothImage';
import SEO from './SEO';
import brandLogo from '../assets/images/safetyline_landing.png';
import InquiryLoadingModal from './InquiryLoadingModal';

// Background-Removed Fitness Apparel Cutout Assets
import fa1Img from '../assets/images/fitness_apparel_1.png';
import fa2Img from '../assets/images/fitness_apparel_2.png';
import fa3Img from '../assets/images/fitness_apparel_3.png';
import fa4Img from '../assets/images/fitness_apparel_4.png';
import fa5Img from '../assets/images/fitness_apparel_5.png';
import fa6Img from '../assets/images/fitness_apparel_6.png';
import fa7Img from '../assets/images/fitness_apparel_7.png';
import fa8Img from '../assets/images/fitness_apparel_8.png';

export interface FitnessApparelSpec {
  code: string;
  name: string;
  slug: string;
  colorway: string;
  image: string;
  slideImage: string;
  badge: string;
  fabricSpec: string;
  construction: string;
  fitProfile: string;
  targetDiscipline: string;
  summary: string;
}

export const FITNESS_APPAREL_MODELS: FitnessApparelSpec[] = [
  {
    code: 'ACC-FA-01',
    name: 'Safety Line Contrast-Stripe Fleece Hoodie & Jogger Tracksuit Set',
    slug: 'safety-line-contrast-stripe-fleece-hoodie-jogger-set',
    colorway: 'Signal Yellow / Jet Black',
    image: fa1Img,
    slideImage: fa1Img,
    badge: '2-Piece Tracksuit',
    fabricSpec: 'Brushed Cotton-Polyester Athletic Fleece',
    construction: 'Pullover Hoodie with Kangaroo Pocket & Drawstring Joggers',
    fitProfile: 'Athletic Tapered Fit with Ribbed Cuffs & Contrast Stripes',
    targetDiscipline: 'Warm-Ups, Gym Travel & Street-Activewear Brands',
    summary: 'Two-piece yellow and black contrast-stripe fleece pullover hoodie and tapered jogger set accented with Safety Line SL chest and thigh emblems.'
  },
  {
    code: 'ACC-FA-02',
    name: 'Safety Line Stealth Matte Sports Bra & High-Waisted Leggings Set',
    slug: 'safety-line-stealth-matte-sports-bra-leggings-set',
    colorway: 'Stealth Matte Black / Optic White Logo',
    image: fa2Img,
    slideImage: fa2Img,
    badge: '2-Piece Active Set',
    fabricSpec: '4-Way Stretch Polyamide-Spandex Compression Knit',
    construction: 'Scoop-Neck Sports Bra & Full-Length High-Waisted Leggings',
    fitProfile: 'Second-Skin Compressive Contour with Wide Underbust Band',
    targetDiscipline: 'Studio Training, Pilates, Strength & Running',
    summary: 'Sleek matte black two-piece women’s activewear set combining a supportive scoop-neck sports bra with high-waisted compression leggings and white SL branding.'
  },
  {
    code: 'ACC-FA-03',
    name: 'Safety Line Lavender Seamless Ribbed High-Waisted Leggings',
    slug: 'safety-line-lavender-seamless-ribbed-leggings',
    colorway: 'Lavender Periwinkle / White SL Emblem',
    image: fa3Img,
    slideImage: fa3Img,
    badge: 'Seamless Ribbed',
    fabricSpec: 'Seamless Ribbed Nylon-Elastane Knit',
    construction: 'Circular-Knit Seamless Leggings with Deep Ribbed Waistband',
    fitProfile: 'High-Rise Sculpted Fit with Contoured Leg Texture',
    targetDiscipline: 'Yoga, Pilates, Studio Conditioning & Athleisure',
    summary: 'Full-length lavender seamless ribbed athletic leggings featuring a wide compressive high-rise waistband, textured leg panels, and white Safety Line SL hip emblem.'
  },
  {
    code: 'ACC-FA-04',
    name: 'Safety Line Cushioned Athletic Crew Compression Socks',
    slug: 'safety-line-cushioned-athletic-crew-compression-socks',
    colorway: 'Stealth Black / Signal Red',
    image: fa4Img,
    slideImage: fa4Img,
    badge: 'Cushioned Crew',
    fabricSpec: 'Combed Cotton, Performance Nylon & Spandex Knit',
    construction: 'Cushioned Heel, Arch-Support Band & Reinforced Toe',
    fitProfile: 'Stay-Up Mid-Calf Crew Fit with Midfoot Lock',
    targetDiscipline: 'Running, Weightlifting, Cross-Training & Court Sports',
    summary: 'Black and signal red cushioned mid-calf athletic crew socks with ribbed arch support, padded sole zones, and reinforced heel and toe durability.'
  },
  {
    code: 'ACC-FA-05',
    name: 'Safety Line Stealth Criss-Cross Multi-Strap Back Sports Bra',
    slug: 'safety-line-stealth-criss-cross-strap-sports-bra',
    colorway: 'Jet Black / White SL Emblem',
    image: fa5Img,
    slideImage: fa5Img,
    badge: 'Multi-Strap Back',
    fabricSpec: 'High-Support Nylon-Spandex Performance Knit',
    construction: 'Triple Criss-Cross Back Straps & 3-Row Hook-and-Eye Clasp',
    fitProfile: 'Adjustable Band Tension with Wide Stabilizing Hem',
    targetDiscipline: 'HIIT, Studio Conditioning & Strength Training',
    summary: 'Jet black athletic sports bra featuring breathable triple criss-cross back straps, adjustable 3-row hook-and-eye back closure, and wide branded underbust band.'
  },
  {
    code: 'ACC-FA-06',
    name: 'Safety Line Ocean Wave Sublimated Racerback Sports Bra',
    slug: 'safety-line-ocean-wave-sublimated-racerback-sports-bra',
    colorway: 'Periwinkle Lavender / Deep Navy / Optic White',
    image: fa6Img,
    slideImage: fa6Img,
    badge: 'Sublimated Racerback',
    fabricSpec: 'Sublimated 4-Way Stretch Polyester-Spandex Knit',
    construction: 'Full-Dye Sublimation with Reinforced Black Edge Binding',
    fitProfile: 'Ergonomic Racerback Silhouette for Overhead Mobility',
    targetDiscipline: 'Cardio, Functional Fitness & Custom Brand Collections',
    summary: 'Sublimated periwinkle and navy racerback sports bra featuring crisp white criss-cross front lines, geometric wave-print back, and contrast black trim.'
  },
  {
    code: 'ACC-FA-07',
    name: 'Safety Line Heather Grey Drop-Armhole Performance Muscle Tank',
    slug: 'safety-line-heather-grey-drop-armhole-muscle-tank',
    colorway: 'Heather Grey / Charcoal SL Print',
    image: fa7Img,
    slideImage: fa7Img,
    badge: 'Drop-Armhole Tank',
    fabricSpec: 'Breathable Cotton-Polyester Heather Jersey Knit',
    construction: 'Deep Drop-Armhole Cut with Curved Drop-Tail Hem',
    fitProfile: 'Relaxed Sleeveless Athletic Cut for Lifting Mobility',
    targetDiscipline: 'Weightlifting, Bodybuilding & Summer Gym Training',
    summary: 'Sleeveless heather grey drop-armhole gym muscle tank with deep cut-away armholes, curved drop-tail hem, and bold charcoal Safety Line SL chest graphic.'
  },
  {
    code: 'ACC-FA-08',
    name: 'Safety Line Heather Grey & Black Mesh-Hem Training Shorts',
    slug: 'safety-line-heather-grey-black-mesh-hem-training-shorts',
    colorway: 'Heather Grey / Jet Black',
    image: fa8Img,
    slideImage: fa8Img,
    badge: 'Mesh-Hem Shorts',
    fabricSpec: 'French Terry Cotton-Polyester with Mesh Hem Panels',
    construction: 'Contrast Drawstring Waist, Side Stripes & Rear Pocket',
    fitProfile: 'Above-the-Knee Athletic Cut with Breathable Back Hem',
    targetDiscipline: 'Gym Conditioning, Running & Everyday Activewear',
    summary: 'Heather grey athletic training shorts featuring a contrast black drawstring waistband, black side panels, ventilated lower-back mesh hem inserts, and rear pocket.'
  }
];

const ACCESSORIES_SEO_MAP: Record<string, { title: string; description: string; keywords: string }> = {
  gymwear: {
    title: 'Gymwear Manufacturer & Fitness Clothing Supplier',
    description: 'Direct gymwear manufacturer and fitness clothing manufacturer producing compression wear, training sets, and seamless activewear for USA, UK, and European brands.',
    keywords: 'gymwear manufacturer, fitness clothing manufacturer, wholesale gym apparel, private label fitness wear, Safety Line',
  },
  't-shirts': {
    title: 'Athletic T-Shirt Manufacturer | Custom Performance Tees',
    description: 'Athletic T-shirt manufacturer and fitness clothing manufacturer producing breathable dry-fit and jersey training tees for wholesale export.',
    keywords: 'athletic t-shirt manufacturer, fitness clothing manufacturer, gymwear manufacturer, performance training tees, Safety Line',
  },
  jackets: {
    title: 'Workwear & Sports Jacket Manufacturer | Outerwear OEM',
    description: 'Industrial workwear manufacturer and sports outerwear producer crafting softshell jackets, windbreakers, and insulated coats for global buyers.',
    keywords: 'industrial workwear manufacturer, sports jacket manufacturer, softshell outerwear OEM, wholesale work jackets, Safety Line',
  },
  hoodies: {
    title: 'Hoodie Manufacturer | Custom Athletic Fleece OEM',
    description: 'Direct hoodie manufacturer producing heavyweight fleece pullovers and zip-up athletic hoodies for fitness labels across USA, UK, and Europe.',
    keywords: 'hoodie manufacturer, fitness clothing manufacturer, gymwear manufacturer, custom fleece hoodies OEM, Safety Line',
  },
  tracksuits: {
    title: 'Tracksuit Manufacturer | Team & Fitness Apparel Supplier',
    description: 'Tracksuit manufacturer producing poly-tricot and stretch-knit teamwear tracksuits and training suits with private-label branding.',
    keywords: 'tracksuit manufacturer, fitness clothing manufacturer, gymwear manufacturer, custom athletic tracksuits, Safety Line',
  },
  'fitness-apparel': {
    title: 'Fitness Apparel & Clothing Manufacturer | Activewear OEM',
    description: 'Direct fitness clothing manufacturer producing 4-way stretch activewear, sports bras, seamless leggings, training shorts, and fleece sets for USA, UK, and Europe.',
    keywords: 'fitness clothing manufacturer, fitness apparel manufacturer, activewear OEM, gymwear manufacturer, Safety Line',
  },
};

interface AccessoriesWindowPageProps {
  window: AccessoriesWindow;
  products: Product[];
  settings: Settings;
}

export const AccessoriesWindowPage: React.FC<AccessoriesWindowPageProps> = ({
  window: currentWindow,
  products,
  settings
}) => {
  const isFitnessApparel = currentWindow.slug === 'fitness-apparel';

  // Search, size and view filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSize, setSelectedSize] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [inquiryProductTitle, setInquiryProductTitle] = useState<string>(
    isFitnessApparel ? 'Fitness Apparel Series' : `${currentWindow.title} Category Window`
  );

  // Auto slide animation index (for Gearwear-themed Hero 3D Carousel on Fitness Apparel)
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<'next' | 'prev'>('next');

  // Quick Inspection Modal State
  const [inspectItem, setInspectItem] = useState<FitnessApparelSpec | null>(null);

  // Reset modal / slide state when switching categories
  useEffect(() => {
    setActiveSlideIdx(0);
    setInspectItem(null);
    setSearchQuery('');
    setSelectedSize('All');
    setInquiryProductTitle(
      currentWindow.slug === 'fitness-apparel'
        ? 'Fitness Apparel Series'
        : `${currentWindow.title} Category Window`
    );
  }, [currentWindow.slug, currentWindow.title]);

  // Automatic continuous slideshow cycling every 3 seconds for Fitness Apparel
  useEffect(() => {
    if (!isFitnessApparel) return;

    const timer = setInterval(() => {
      setSlideDirection('next');
      setActiveSlideIdx((prev) => (prev + 1) % FITNESS_APPAREL_MODELS.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [isFitnessApparel]);

  const goToNextSlide = () => {
    setSlideDirection('next');
    setActiveSlideIdx((prev) => (prev + 1) % FITNESS_APPAREL_MODELS.length);
  };

  const goToPrevSlide = () => {
    setSlideDirection('prev');
    setActiveSlideIdx((prev) => (prev - 1 + FITNESS_APPAREL_MODELS.length) % FITNESS_APPAREL_MODELS.length);
  };

  // Filter products belonging to this specific category window
  const windowProducts = useMemo(() => {
    return products.filter(p => {
      const isAccessory = p.categoryId === 'cat-hosiery' || p.categoryId === 'cat-accessories';
      if (!isAccessory) return false;
      
      const sub = (p.subcategory || '').toLowerCase();
      const slug = currentWindow.slug.toLowerCase();
      const pName = p.name.toLowerCase();
      const pCode = (p.productCode || '').toLowerCase();

      // Check subcategory match or keywords
      const isSubMatch = sub === slug;
      if (isSubMatch) return true;

      // Avoid cross-contaminating other categories when an explicit subcategory is assigned
      if (sub && sub !== slug) return false;

      let isKeywordMatch = false;
      if (slug === 'gymwear') {
        isKeywordMatch = pName.includes('gym') || pName.includes('workout') || pName.includes('flexcore') || pCode.includes('gw');
      } else if (slug === 't-shirts') {
        isKeywordMatch = pName.includes('t-shirt') || pName.includes('tee') || pName.includes('crewneck') || pCode.includes('ts');
      } else if (slug === 'jackets') {
        isKeywordMatch = pName.includes('jacket') || pName.includes('windbreaker') || pCode.includes('jk');
      } else if (slug === 'hoodies') {
        isKeywordMatch = pName.includes('hoodie') || pName.includes('pullover') || pCode.includes('hd');
      } else if (slug === 'tracksuits') {
        isKeywordMatch = pName.includes('tracksuit') || pName.includes('track') || pCode.includes('tr');
      } else if (slug === 'fitness-apparel') {
        isKeywordMatch = pName.includes('fitness') || pName.includes('activewear') || pCode.includes('acc-fa');
      }

      return isKeywordMatch;
    });
  }, [products, currentWindow.slug]);

  // Extract available sizes in this category
  const availableSizes = useMemo(() => {
    const sizeSet = new Set<string>();
    windowProducts.forEach(p => {
      p.sizes?.forEach(s => sizeSet.add(s));
    });
    return ['All', ...Array.from(sizeSet)];
  }, [windowProducts]);

  // Filter products by search and size
  const filteredProducts = useMemo(() => {
    return windowProducts.filter(p => {
      const q = searchQuery.toLowerCase().trim();
      const matchSearch = !q || 
        p.name.toLowerCase().includes(q) ||
        p.productCode.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);

      const matchSize = selectedSize === 'All' || (p.sizes && p.sizes.includes(selectedSize));

      return matchSearch && matchSize;
    });
  }, [windowProducts, searchQuery, selectedSize]);

  // Other windows for quick switcher
  const otherWindows = useMemo(() => {
    return ACCESSORIES_WINDOWS.filter(w => w.slug !== currentWindow.slug);
  }, [currentWindow.slug]);

  const activeModel = FITNESS_APPAREL_MODELS[activeSlideIdx] || FITNESS_APPAREL_MODELS[0];
  const prevModel = FITNESS_APPAREL_MODELS[(activeSlideIdx - 1 + FITNESS_APPAREL_MODELS.length) % FITNESS_APPAREL_MODELS.length];
  const nextModel = FITNESS_APPAREL_MODELS[(activeSlideIdx + 1) % FITNESS_APPAREL_MODELS.length];

  const activeSeo = ACCESSORIES_SEO_MAP[currentWindow.slug] || {
    title: `${currentWindow.title} Manufacturer | Safety Line`,
    description: `${currentWindow.title}: ${currentWindow.minorDetail} Manufactured at Safety Line's Sialkot facilities for global export.`,
    keywords: `${currentWindow.title}, gymwear manufacturer, fitness clothing manufacturer, Safety Line`,
  };

  const accessoriesSchemas = useMemo(() => {
    const pageUrl = `${CANONICAL_ORIGIN}${currentWindow.routePath}`;
    return [
      getOrganizationSchema(),
      getBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Accessories', path: '/accessories' },
        { name: currentWindow.title, path: currentWindow.routePath },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: currentWindow.title,
        description: activeSeo.description,
        url: pageUrl,
        image: toAbsoluteUrl(currentWindow.image),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: windowProducts.length,
          itemListElement: windowProducts.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: p.name,
            url: `${CANONICAL_ORIGIN}/product/${p.slug}`,
          })),
        },
      },
    ];
  }, [currentWindow, activeSeo.description, windowProducts]);

  // =========================================================================
  // FITNESS APPAREL VIEW — EXACT GEARWEAR CATEGORIES THEME
  // =========================================================================
  if (isFitnessApparel) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        id="accessories-category-page"
        className="min-h-screen font-sans bg-[#F8FAFC] text-[#0F172A] pb-24"
      >
        <SEO
          title={activeSeo.title}
          description={activeSeo.description}
          keywords={activeSeo.keywords}
          image={currentWindow.image}
          schema={accessoriesSchemas}
        />

        {/* Top Navigation Bar (Matches Gearwear Categories Theme) */}
        <header className="sticky top-0 z-40 bg-[#070D14]/95 backdrop-blur-md text-white border-b border-slate-800 shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            
            {/* Logo & Category Identification with High-Contrast Emblem Badge */}
            <Link to="/" className="flex items-center space-x-3 sm:space-x-3.5 cursor-pointer group">
              <div className="relative shrink-0 flex items-center justify-center p-1.5 rounded-xl bg-gradient-to-b from-white via-white to-slate-100 shadow-md shadow-black/40 border border-white/80 group-hover:border-[#EA2227] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(234,34,39,0.35)]">
                <img
                  src={brandLogo}
                  alt="Safety Line"
                  className="h-8 sm:h-8.5 w-auto object-contain filter drop-shadow-xs"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-sm sm:text-base tracking-[0.16em] uppercase leading-none">
                  <span className="text-[#EA2227] drop-shadow-[0_0_10px_rgba(234,34,39,0.35)]">SAFETY</span>{' '}
                  <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]">LINE</span>
                </span>
                <span className="text-[10px] font-mono tracking-widest text-slate-300 uppercase mt-0.5 flex items-center gap-1.5 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EA2227] animate-pulse" />
                  <span>Accessories • {currentWindow.shortTitle}</span>
                </span>
              </div>
            </Link>

            {/* Top Actions */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Link
                to="/accessories"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-mono uppercase tracking-wider transition-all cursor-pointer border border-slate-700 hover:border-slate-500 shadow-sm"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Accessories</span>
              </Link>
              <button
                onClick={() => {
                  setInquiryProductTitle('Fitness Apparel Series');
                  setIsInquiryModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#EA2227] to-[#C91A1E] hover:from-[#f52d32] hover:to-[#EA2227] text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md shadow-[#EA2227]/30 hover:shadow-[#EA2227]/50 active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Wholesale Inquiry</span>
              </button>
            </div>
          </div>

          {/* Quick Category Bar */}
          <nav aria-label="Apparel Categories" className="bg-[#05090F] border-t border-slate-800/80 px-4 sm:px-8 py-1.5 overflow-x-auto scrollbar-none">
            <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-xs">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mr-1 hidden sm:inline">
                Accessories Windows:
              </span>
              {ACCESSORIES_WINDOWS.map((win) => {
                const isActive = win.slug === currentWindow.slug;
                return (
                  <Link
                    key={win.id}
                    to={win.routePath}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#EA2227] text-white font-bold shadow-sm shadow-[#EA2227]/30'
                        : 'text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{win.shortTitle}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                  </Link>
                );
              })}
            </div>
          </nav>
        </header>

        {/* =====================================================================
            FULL HEADER BANNER (WHITE STUDIO SHOWCASE & 3D AUTO-SLIDING CAROUSEL)
            ===================================================================== */}
        <section className="relative w-full h-[340px] sm:h-[400px] lg:h-[450px] bg-white border-b border-slate-200 overflow-hidden flex items-center justify-center select-none">
          
          {/* Subtle Dynamic Light Grid Ambience */}
          <div className="absolute inset-0 bg-[radial-gradient(#EA2227_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.05] pointer-events-none" />
          
          {/* Safety Line Brand Logo Badge on the Side */}
          <div className="absolute top-3.5 left-3.5 sm:top-5 sm:left-6 z-30 flex items-center space-x-2.5 bg-white/95 backdrop-blur-md px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl border border-slate-200/90 shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="relative shrink-0 flex items-center justify-center p-1 rounded-lg bg-slate-50 border border-slate-100">
              <img
                src={brandLogo}
                alt="Safety Line"
                className="h-7 sm:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-xs sm:text-sm tracking-[0.15em] uppercase leading-none">
                <span className="text-[#EA2227]">SAFETY</span> <span className="text-slate-900">LINE</span>
              </span>
              <span className="text-[9px] font-mono tracking-wider text-slate-500 uppercase mt-0.5 font-bold">
                Fitness Apparel Series
              </span>
            </div>
          </div>

          {/* Subtle Safety Line Crest Watermark */}
          <div className="hidden lg:block absolute left-8 xl:left-12 top-1/2 -translate-y-1/2 w-64 xl:w-72 aspect-square opacity-[0.035] pointer-events-none">
            <img
              src={brandLogo}
              alt=""
              className="w-full h-full object-contain filter contrast-125"
            />
          </div>

          {/* Studio Ambient Backlight behind Center Cutout */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[380px] rounded-full bg-gradient-to-tr from-[#EA2227]/8 via-slate-100 to-cyan-400/8 blur-[100px] pointer-events-none" />

          {/* Studio Center Floor Shadow & Crimson Accent Pedestal */}
          <div className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 w-[70%] max-w-xl h-10 bg-slate-900/10 rounded-[100%] blur-lg pointer-events-none" />
          <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 w-[40%] max-w-sm h-[2px] bg-gradient-to-r from-transparent via-[#EA2227]/50 to-transparent pointer-events-none" />

          {/* Full Header Carousel Stage */}
          <div className="relative w-full max-w-7xl h-full flex items-center justify-center px-4 sm:px-12">
            
            {/* Left Adjacent Preview */}
            <div
              onClick={goToPrevSlide}
              className="hidden md:flex absolute left-4 lg:left-12 xl:left-16 z-10 w-44 sm:w-52 lg:w-64 aspect-square items-center justify-center opacity-30 hover:opacity-65 transition-all duration-300 cursor-pointer transform -translate-x-6 sm:-translate-x-10 scale-85 hover:scale-90"
              title="Previous Model"
            >
              <img
                src={prevModel.slideImage}
                alt={`${prevModel.name} preview`}
                className="w-full h-full object-contain filter drop-shadow-[0_10px_20px_rgba(15,23,42,0.12)]"
              />
            </div>

            {/* Center Active Floating Cutout */}
            <div className="relative z-20 w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[390px] aspect-square flex items-center justify-center">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.55, 0.3]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="absolute inset-4 sm:inset-6 rounded-full bg-gradient-to-tr from-[#EA2227]/10 via-slate-200/35 to-cyan-400/10 blur-2xl pointer-events-none"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={`hero-fitness-${activeSlideIdx}`}
                  initial={{
                    opacity: 0,
                    x: slideDirection === 'next' ? 60 : -60,
                    scale: 0.92
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    y: [0, -10, 0]
                  }}
                  exit={{
                    opacity: 0,
                    x: slideDirection === 'next' ? -60 : 60,
                    scale: 0.92
                  }}
                  transition={{
                    opacity: { duration: 0.35 },
                    x: { duration: 0.4 },
                    scale: { duration: 0.4 },
                    y: {
                      duration: 3.5,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }
                  }}
                  onClick={() => setInspectItem(activeModel)}
                  className="relative z-10 w-full h-full flex items-center justify-center p-2 cursor-pointer"
                >
                  <img
                    src={activeModel.slideImage}
                    alt={activeModel.name}
                    fetchPriority="high"
                    className="w-full h-full object-contain filter drop-shadow-[0_18px_30px_rgba(15,23,42,0.16)] drop-shadow-[0_5px_10px_rgba(15,23,42,0.08)] transition-transform duration-500 hover:scale-[1.04]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Adjacent Preview */}
            <div
              onClick={goToNextSlide}
              className="hidden md:flex absolute right-4 lg:right-12 xl:right-16 z-10 w-44 sm:w-52 lg:w-64 aspect-square items-center justify-center opacity-30 hover:opacity-65 transition-all duration-300 cursor-pointer transform translate-x-6 sm:translate-x-10 scale-85 hover:scale-90"
              title="Next Model"
            >
              <img
                src={nextModel.slideImage}
                alt={`${nextModel.name} preview`}
                className="w-full h-full object-contain filter drop-shadow-[0_10px_20px_rgba(15,23,42,0.12)]"
              />
            </div>

            {/* Left Chevron Arrow */}
            <button
              onClick={goToPrevSlide}
              className="absolute left-2.5 sm:left-6 lg:left-10 z-30 p-2.5 sm:p-3 rounded-xl bg-white/90 hover:bg-[#EA2227] text-slate-700 hover:text-white transition-all duration-300 backdrop-blur-md border border-slate-200/90 hover:border-[#EA2227] shadow-sm hover:shadow-md active:scale-90 cursor-pointer"
              title="Previous Model"
            >
              <ChevronLeft className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
            </button>

            {/* Right Chevron Arrow */}
            <button
              onClick={goToNextSlide}
              className="absolute right-2.5 sm:right-6 lg:right-10 z-30 p-2.5 sm:p-3 rounded-xl bg-white/90 hover:bg-[#EA2227] text-slate-700 hover:text-white transition-all duration-300 backdrop-blur-md border border-slate-200/90 hover:border-[#EA2227] shadow-sm hover:shadow-md active:scale-90 cursor-pointer"
              title="Next Model"
            >
              <ChevronRight className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
            </button>

            {/* Carousel Slide Indicators */}
            <div className="absolute bottom-3.5 sm:bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center space-x-2 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200 shadow-sm">
              {FITNESS_APPAREL_MODELS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSlideDirection(idx > activeSlideIdx ? 'next' : 'prev');
                    setActiveSlideIdx(idx);
                  }}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    activeSlideIdx === idx
                      ? 'w-6 sm:w-8 h-1.5 sm:h-2 bg-[#EA2227] shadow-[0_0_8px_rgba(234,34,39,0.4)]'
                      : 'w-1.5 sm:w-2 h-1.5 sm:h-2 bg-slate-200 hover:bg-slate-300'
                  }`}
                  title={`Slide ${idx + 1}`}
                />
              ))}
            </div>

          </div>
        </section>

        {/* =====================================================================
            PRODUCT CATALOGUE & FILTERS (EXACT GEARWEAR THEME)
            ===================================================================== */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-8">
          
          {/* Breadcrumb Trail */}
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-500">
            <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/accessories" className="hover:text-slate-900 transition-colors">Accessories</Link>
            <span>/</span>
            <span className="text-slate-900 font-bold">{currentWindow.title}</span>
          </div>

          {/* Filter, View Switcher & Search Bar */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <h1 className="font-display font-black text-lg text-slate-900">
                Official Safety Line Fitness Apparel
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#EA2227]/10 text-[#EA2227] border border-[#EA2227]/20">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'Model' : 'Models'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Grid vs Detailed List Switcher */}
              <div className="inline-flex rounded-xl p-1 bg-slate-100 border border-slate-200 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                  title="Detailed List View"
                >
                  <List className="w-3.5 h-3.5" />
                  <span>Detailed List</span>
                </button>
              </div>

              {/* Search Input */}
              <div className="relative flex-grow sm:w-64">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search Fitness Apparel..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl py-1.5 pl-8 pr-3 text-xs bg-slate-50 border border-slate-200 focus:border-[#EA2227] focus:bg-white text-slate-900 placeholder:text-slate-400 outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Size Filter Dropdown */}
              {availableSizes.length > 1 && (
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600">
                  <span className="hidden lg:inline text-slate-400">Size:</span>
                  <select
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                    className="rounded-xl py-1.5 px-2.5 text-xs bg-slate-50 border border-slate-200 focus:border-[#EA2227] text-slate-800 outline-none cursor-pointer"
                  >
                    {availableSizes.map(s => (
                      <option key={s} value={s}>{s === 'All' ? 'All Sizes' : `Size ${s}`}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* VIEW MODE 1: GRID VIEW */}
          {viewMode === 'grid' && (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, idx) => {
                  const matchingSpec = FITNESS_APPAREL_MODELS.find(m => m.code === product.productCode);

                  return (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                      className="group bg-white rounded-2xl border border-slate-200 hover:border-[#EA2227]/80 hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
                    >
                      <div>
                        {/* Product Image Frame */}
                        <Link
                          to={`/product/${product.slug}`}
                          className="aspect-[4/3] bg-white relative overflow-hidden flex items-center justify-center p-4 border-b border-slate-100 cursor-pointer"
                          onClick={(e) => {
                            if (matchingSpec) {
                              e.preventDefault();
                              setInspectItem(matchingSpec);
                            }
                          }}
                        >
                          <SmoothImage
                            src={product.coverImage}
                            alt={product.name}
                            priority={idx < 4}
                            fallbackText={product.productCode}
                            containerClassName="w-full h-full flex items-center justify-center"
                            className="w-full h-full object-contain filter drop-shadow-[0_12px_20px_rgba(0,0,0,0.18)] transition-transform duration-500 ease-out group-hover:scale-108"
                          />

                          {/* Product Code Badge */}
                          <div className="absolute top-3 left-3 bg-[#EA2227] text-white px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase shadow-sm">
                            {product.productCode}
                          </div>

                          {/* Category Style Badge */}
                          <div className="absolute top-3 right-3 bg-[#0B3D3B]/90 backdrop-blur-xs text-white border border-[#0B3D3B] px-2 py-0.5 rounded text-[9px] font-mono font-semibold uppercase">
                            {matchingSpec?.badge || 'Activewear'}
                          </div>

                          {/* Quick View Button on Hover */}
                          <div className="absolute bottom-3 right-3 bg-slate-900/85 text-white px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold flex items-center gap-1 shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                            <Eye className="w-3 h-3 text-[#EA2227]" />
                            <span>Quick View</span>
                          </div>
                        </Link>

                        {/* Card Content */}
                        <div className="p-5 space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[#EA2227] font-bold truncate">
                              {product.material ? product.material.split(',')[0] : currentWindow.title}
                            </span>
                            {product.sizes && product.sizes.length > 0 && (
                              <span className="text-[10px] font-mono text-slate-400 shrink-0">
                                {product.sizes.length} Sizes Available
                              </span>
                            )}
                          </div>

                          <h3 className="font-display font-bold text-base text-slate-900 group-hover:text-[#EA2227] transition-colors leading-snug line-clamp-1" title={product.name}>
                            <Link
                              to={`/product/${product.slug}`}
                              onClick={(e) => {
                                if (matchingSpec) {
                                  e.preventDefault();
                                  setInspectItem(matchingSpec);
                                }
                              }}
                              className="block cursor-pointer"
                            >
                              {product.name}
                            </Link>
                          </h3>

                          <p className="text-xs text-slate-600 font-normal leading-relaxed line-clamp-2">
                            {product.shortDescription}
                          </p>

                          {/* Features Snippet */}
                          {product.features && product.features.length > 0 && (
                            <div className="pt-2 border-t border-slate-100 space-y-1">
                              {product.features.slice(0, 2).map((feat, fIdx) => (
                                <div key={fIdx} className="flex items-start gap-1.5 text-xs text-slate-600">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                  <span className="leading-tight truncate">{feat}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Card Action Footer */}
                      <div className="p-5 pt-0 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <Link
                            to={`/product/${product.slug}`}
                            onClick={(e) => {
                              if (matchingSpec) {
                                e.preventDefault();
                                setInspectItem(matchingSpec);
                              }
                            }}
                            className="py-2 px-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-slate-600" />
                            <span>Specs</span>
                          </Link>

                          <button
                            onClick={() => {
                              setInquiryProductTitle(`${product.productCode} - ${product.name}`);
                              setIsInquiryModalOpen(true);
                            }}
                            className="py-2 px-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1 bg-[#EA2227] hover:bg-[#d0171c] text-white shadow-xs transition-colors cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Quote</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )}

          {/* VIEW MODE 2: DETAILED LIST VIEW */}
          {viewMode === 'list' && (
            <div className="space-y-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product, idx) => {
                  const matchingSpec = FITNESS_APPAREL_MODELS.find(m => m.code === product.productCode);

                  return (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                      className="bg-white rounded-2xl border border-slate-200 hover:border-[#EA2227]/80 hover:shadow-xl transition-all duration-300 overflow-hidden"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6">
                        
                        {/* Left: Product Image */}
                        <div className="lg:col-span-4 flex flex-col justify-between space-y-3">
                          <Link
                            to={`/product/${product.slug}`}
                            className="aspect-[4/3] rounded-xl bg-white relative overflow-hidden flex items-center justify-center p-3 border border-slate-100 cursor-pointer group"
                            onClick={(e) => {
                              if (matchingSpec) {
                                e.preventDefault();
                                setInspectItem(matchingSpec);
                              }
                            }}
                          >
                            <SmoothImage
                              src={product.coverImage}
                              alt={product.name}
                              priority={idx < 4}
                              fallbackText={product.productCode}
                              containerClassName="w-full h-full flex items-center justify-center"
                              className="w-full h-full object-contain filter drop-shadow-[0_12px_20px_rgba(0,0,0,0.18)] transition-transform duration-500 ease-out group-hover:scale-108"
                            />

                            <div className="absolute top-2.5 left-2.5 bg-[#EA2227] text-white px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase shadow-sm">
                              {product.productCode}
                            </div>

                            <div className="absolute top-2.5 right-2.5 bg-[#0B3D3B]/90 text-white border border-[#0B3D3B] px-2 py-0.5 rounded text-[9px] font-mono font-semibold uppercase">
                              {matchingSpec?.badge || 'Activewear'}
                            </div>
                          </Link>

                          {product.colors && product.colors.length > 0 && (
                            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500">
                              <span className="font-semibold text-slate-700">Colorway:</span>
                              <div className="flex flex-wrap gap-1">
                                {product.colors.map(c => (
                                  <span
                                    key={c}
                                    className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-700 border border-slate-200"
                                  >
                                    {c}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Middle: Title, Description, Technical Highlights */}
                        <div className="lg:col-span-5 space-y-3 flex flex-col justify-between">
                          <div className="space-y-2">
                            <span className="text-[11px] font-mono uppercase tracking-wider text-[#EA2227] font-bold block">
                              {product.material ? product.material.split(',')[0] : currentWindow.title}
                            </span>

                            <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 hover:text-[#EA2227] transition-colors leading-snug">
                              <Link
                                to={`/product/${product.slug}`}
                                onClick={(e) => {
                                  if (matchingSpec) {
                                    e.preventDefault();
                                    setInspectItem(matchingSpec);
                                  }
                                }}
                                className="cursor-pointer block"
                              >
                                {product.name}
                              </Link>
                            </h3>

                            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                              {product.shortDescription}
                            </p>

                            {/* Technical Highlights Grid */}
                            <div className="pt-2 grid grid-cols-2 gap-2 text-xs">
                              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                                <span className="text-[10px] font-mono text-slate-400 uppercase block">Material Core</span>
                                <span className="font-semibold text-[11px] text-slate-900 truncate block" title={product.material}>
                                  {product.material}
                                </span>
                              </div>
                              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                                <span className="text-[10px] font-mono text-slate-400 uppercase block">Category Line</span>
                                <span className="font-semibold text-[#EA2227] text-[11px] truncate block">
                                  {matchingSpec?.badge || 'Performance Activewear'}
                                </span>
                              </div>
                            </div>

                            {/* Available sizes */}
                            {product.sizes && product.sizes.length > 0 && (
                              <div className="pt-1 flex items-center gap-1.5 flex-wrap">
                                <span className="text-[10px] font-mono text-slate-400 uppercase">Available Sizes:</span>
                                {product.sizes.map(s => (
                                  <span
                                    key={s}
                                    className="px-1.5 h-6 rounded border border-slate-200 bg-slate-50 text-slate-800 font-mono text-[10px] font-bold flex items-center justify-center"
                                  >
                                    {s}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Key Features */}
                          {product.features && product.features.length > 0 && (
                            <div className="pt-2 border-t border-slate-100 space-y-1">
                              {product.features.slice(0, 3).map((feat, fIdx) => (
                                <div key={fIdx} className="flex items-start gap-1.5 text-xs text-slate-600">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                  <span className="leading-tight">{feat}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Right: Actions & OEM Box */}
                        <div className="lg:col-span-3 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 lg:pl-6 space-y-3">
                          <div className="rounded-xl p-3 bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                            <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-slate-700 block">
                              OEM Manufacturing
                            </span>
                            <ul className="text-[11px] text-slate-600 space-y-1">
                              <li>• Custom Colorways &amp; Sublimation</li>
                              <li>• Private-Label Logos &amp; Tags</li>
                              <li>• Export-Ready Retail Packaging</li>
                            </ul>
                          </div>

                          <div className="space-y-2 pt-2">
                            <button
                              onClick={() => {
                                setInquiryProductTitle(`${product.productCode} - ${product.name}`);
                                setIsInquiryModalOpen(true);
                              }}
                              className="w-full py-2.5 px-4 rounded-xl font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-all bg-[#EA2227] hover:bg-[#d0171c] text-white shadow-xs cursor-pointer"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Request OEM Quote</span>
                            </button>

                            <Link
                              to={`/product/${product.slug}`}
                              onClick={(e) => {
                                if (matchingSpec) {
                                  e.preventDefault();
                                  setInspectItem(matchingSpec);
                                }
                              }}
                              className="w-full py-2 px-3 rounded-xl font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-all bg-slate-100 hover:bg-slate-200 text-slate-800 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Full Data Sheet</span>
                            </Link>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center space-y-3 shadow-sm">
              <Filter className="w-8 h-8 text-slate-400 mx-auto" />
              <h3 className="font-display font-bold text-base text-slate-900">
                No products found matching your filter
              </h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Try adjusting your search terms or clearing active filters.
              </p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedSize('All'); }}
                className="mt-2 bg-[#EA2227] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer shadow-xs"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Other Accessories Categories Switcher (Gearwear Theme Style) */}
          <section className="pt-12 border-t border-slate-200/90 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg text-slate-900">
                Explore Other Accessories Collections
              </h2>
              <Link
                to="/accessories"
                className="text-xs font-mono font-bold text-[#EA2227] hover:underline uppercase inline-flex items-center gap-1"
              >
                <span>View All {ACCESSORIES_WINDOWS.length} Categories</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherWindows.map((win) => (
                <Link
                  key={win.id}
                  to={win.routePath}
                  className="group cursor-pointer p-4 rounded-xl border border-slate-200 bg-white hover:border-[#EA2227] transition-all hover:shadow-md flex items-center space-x-3.5"
                >
                  <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-slate-100">
                    <img
                      src={win.image}
                      alt={win.title}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h3 className="font-display font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#EA2227] transition-colors truncate">
                      {win.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 truncate font-normal">
                      {win.minorDetail}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#EA2227] group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              ))}
            </div>
          </section>

        </main>

        {/* =====================================================================
            QUICK INSPECTION MODAL (MATCHES GEARWEAR CATEGORIES THEME)
            ===================================================================== */}
        <AnimatePresence>
          {inspectItem && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl relative text-slate-900"
              >
                {/* Modal Header */}
                <div className="sticky top-0 z-10 bg-[#0B151E] text-white p-5 flex items-center justify-between border-b border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded bg-[#EA2227] text-white text-[10px] font-mono font-bold">
                      {inspectItem.code}
                    </span>
                    <span className="text-xs font-mono text-slate-300">
                      Fitness Apparel Specification Sheet
                    </span>
                  </div>
                  <button
                    onClick={() => setInspectItem(null)}
                    className="p-1 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                    <div className="aspect-square bg-slate-50 rounded-2xl flex items-center justify-center p-4 border border-slate-200 overflow-hidden">
                      <img
                        src={inspectItem.image}
                        alt={inspectItem.name}
                        className="w-full h-full object-contain filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.18)]"
                      />
                    </div>

                    <div className="space-y-3">
                      <span className="text-xs font-mono font-bold text-[#EA2227] uppercase">
                        Colorway / Style: {inspectItem.colorway}
                      </span>
                      <h4 className="font-display font-black text-xl text-slate-900 leading-tight">
                        {inspectItem.name}
                      </h4>
                      <p className="text-slate-600 text-xs leading-relaxed">
                        {inspectItem.summary}
                      </p>
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                        <div className="flex justify-between gap-3">
                          <span className="text-slate-500 shrink-0">Fabric Core:</span>
                          <span className="font-mono font-bold text-[#EA2227] text-right">{inspectItem.fabricSpec}</span>
                        </div>
                        <div className="flex justify-between gap-3">
                          <span className="text-slate-500 shrink-0">Construction:</span>
                          <span className="font-semibold text-slate-800 text-right">{inspectItem.construction}</span>
                        </div>
                        <div className="flex justify-between gap-3">
                          <span className="text-slate-500 shrink-0">Fit &amp; Finish:</span>
                          <span className="font-semibold text-slate-800 text-right">{inspectItem.fitProfile}</span>
                        </div>
                        <div className="flex justify-between gap-3">
                          <span className="text-slate-500 shrink-0">Primary Discipline:</span>
                          <span className="font-semibold text-slate-800 text-right">{inspectItem.targetDiscipline}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Modal Footer Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-slate-200">
                    <button
                      onClick={() => {
                        setInquiryProductTitle(`${inspectItem.code} - ${inspectItem.name}`);
                        setInspectItem(null);
                        setIsInquiryModalOpen(true);
                      }}
                      className="flex-1 py-3 px-4 rounded-xl font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 bg-[#EA2227] hover:bg-[#d0171c] text-white shadow-md shadow-[#EA2227]/25 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Request Quotation &amp; OEM Customization</span>
                    </button>

                    <Link
                      to={`/product/${inspectItem.slug}`}
                      onClick={() => setInspectItem(null)}
                      className="py-3 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-[#0B3D3B] hover:bg-[#072725] text-white cursor-pointer inline-flex items-center justify-center"
                    >
                      Full Product Page
                    </Link>

                    <button
                      onClick={() => setInspectItem(null)}
                      className="py-3 px-5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Interactive Multi-Stage Animated Spec & OEM Loading Form Modal */}
        <InquiryLoadingModal
          isOpen={isInquiryModalOpen}
          onClose={() => setIsInquiryModalOpen(false)}
          settings={settings}
          defaultCategory={`Accessories: ${currentWindow.title}`}
          defaultProductTitle={inquiryProductTitle}
        />
      </motion.div>
    );
  }

  // =========================================================================
  // STANDARD ACCESSORIES CATEGORIES VIEW (PRESERVED FOR EXISTING WINDOWS)
  // =========================================================================
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      id="accessories-category-page" 
      className="min-h-screen bg-[#FAFCFB] text-[#1A1A1A] font-sans pb-24"
    >
      <SEO
        title={activeSeo.title}
        description={activeSeo.description}
        keywords={activeSeo.keywords}
        image={currentWindow.image}
        schema={accessoriesSchemas}
      />

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#0B3D3B] text-white border-b border-white/10 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo & Category Identification */}
          <Link to="/" className="flex items-center space-x-3 cursor-pointer group">
            <img
              src={brandLogo}
              alt="Safety Line"
              className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-display font-black text-sm sm:text-base tracking-[0.16em] uppercase leading-none">
                <span className="text-[#EA2227]">SAFETY</span> <span className="text-white">LINE</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-[#D9F0EC] uppercase">
                Accessories • {currentWindow.shortTitle}
              </span>
            </div>
          </Link>

          {/* Navigation links */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link
              to="/accessories"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Categories</span>
            </Link>
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF5A36] hover:bg-[#e44e2b] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <span>Wholesale Inquiry</span>
            </Link>
          </div>

        </div>

        {/* Quick Category Navigation Bar */}
        <nav aria-label="Apparel Categories" className="bg-[#072725] border-t border-white/10 px-4 sm:px-8 py-2 overflow-x-auto">
          <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mr-2 hidden sm:inline">
              Categories:
            </span>
            {ACCESSORIES_WINDOWS.map((win) => {
              const isActive = win.slug === currentWindow.slug;
              return (
                <Link
                  key={win.id}
                  to={win.routePath}
                  className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#FF5A36] text-white font-bold shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {win.title}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Category Hero Banner */}
      <section className="bg-gradient-to-b from-[#0B3D3B] to-[#082D2B] text-white py-10 sm:py-12 border-b border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          
          {/* Breadcrumb Trail */}
          <div className="flex items-center space-x-2 text-xs font-mono text-[#D9F0EC]">
            <Link to="/" className="hover:text-white transition-colors">Portal</Link>
            <span>/</span>
            <Link to="/accessories" className="hover:text-white transition-colors">Accessories</Link>
            <span>/</span>
            <span className="text-white font-bold">{currentWindow.title}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Left Content */}
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[#D9F0EC] text-[11px] font-mono font-semibold uppercase tracking-wider">
                <span>{currentWindow.badge}</span>
                <span>•</span>
                <span>{currentWindow.codePrefix} Series</span>
              </div>

              <h1 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">
                {currentWindow.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed">
                {currentWindow.minorDetail}
              </p>

              <div className="pt-2">
                <button
                  onClick={() => setIsInquiryModalOpen(true)}
                  className="btn-glow-shine inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0E4D48] to-[#146B64] text-emerald-100 text-xs font-mono font-bold uppercase tracking-wider shadow-md shadow-black/40 active:scale-95 transition-all cursor-pointer border border-[#2DD4BF]/40"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#5EEAD4]" />
                  <span>Request OEM Quote &amp; Samples</span>
                </button>
              </div>
            </div>

            {/* Right Thumbnail Visual */}
            <div className="shrink-0 w-36 sm:w-44 aspect-[4/3] rounded-2xl overflow-hidden border-2 border-white/20 shadow-xl bg-slate-800">
              <SmoothImage
                src={currentWindow.image}
                alt={currentWindow.title}
                priority={true}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>

          </div>

        </div>
      </section>

      {/* Product Listing Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-8">
        
        {/* Filter and Search Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Item count & active label */}
          <div className="flex items-center space-x-2">
            <h2 className="font-display font-extrabold text-lg text-[#0B3D3B]">
              Products
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#D9F0EC] text-[#0B3D3B] text-xs font-mono font-bold">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Item' : 'Items'}
            </span>
          </div>

          {/* Search & Size Filters */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Search Input */}
            <div className="relative flex-grow sm:w-60">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder={`Search in ${currentWindow.shortTitle}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FAFCFB] border border-slate-200 focus:border-[#0B3D3B] rounded-xl py-1.5 pl-8 pr-3 text-xs text-[#1A1A1A] placeholder:text-slate-400 outline-none transition-colors"
              />
            </div>

            {/* Size Filter Dropdown */}
            {availableSizes.length > 2 && (
              <div className="flex items-center space-x-1.5">
                <span className="text-[11px] font-mono text-slate-400 uppercase">Size:</span>
                <select
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="bg-[#FAFCFB] border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-mono text-[#0B3D3B] outline-none cursor-pointer"
                >
                  {availableSizes.map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            )}

            {(searchQuery || selectedSize !== 'All') && (
              <button
                onClick={() => { setSearchQuery(''); setSelectedSize('All'); }}
                className="text-[11px] font-mono text-[#FF5A36] hover:underline uppercase font-bold cursor-pointer"
              >
                Reset ×
              </button>
            )}

          </div>

        </div>

        {/* Product Listing Grid with Transitions */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group cursor-pointer bg-white rounded-2xl border border-slate-200 hover:border-[#FF5A36] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <Link to={`/product/${product.slug}`} className="flex flex-col justify-between h-full">
                  <div>
                    {/* Product Image Frame */}
                    <div className="aspect-[4/3] bg-slate-50 relative overflow-hidden flex items-center justify-center p-3 border-b border-slate-100">
                      <SmoothImage
                        src={product.coverImage}
                        alt={product.name}
                        priority={idx < 3}
                        fallbackText={product.productCode}
                        containerClassName="w-full h-full flex items-center justify-center"
                        className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-106"
                      />

                      {/* Product Code Badge */}
                      <div className="absolute top-3 left-3 bg-[#0B3D3B] text-white px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase shadow-xs">
                        {product.productCode}
                      </div>

                      {/* Sizing Indicator */}
                      {product.sizes && product.sizes.length > 0 && (
                        <div className="absolute bottom-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-[#0B3D3B] px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase shadow-xs">
                          {product.sizes.length} Sizes
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#FF5A36] font-bold block">
                        {product.material ? product.material.split(',')[0] : currentWindow.title}
                      </span>

                      <h3 className="font-display font-bold text-base text-[#0B3D3B] group-hover:text-[#FF5A36] transition-colors leading-snug">
                        {product.name}
                      </h3>

                      <p className="text-slate-600 text-xs font-normal leading-relaxed line-clamp-2">
                        {product.shortDescription}
                      </p>

                      {/* Features snippet */}
                      {product.features && product.features.length > 0 && (
                        <div className="pt-2 border-t border-slate-100">
                          <span className="text-[11px] text-slate-500 flex items-center gap-1.5 truncate">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span className="truncate">{product.features[0]}</span>
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="p-5 pt-0">
                    <div className="w-full py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider inline-flex items-center justify-between transition-all bg-[#D9F0EC] group-hover:bg-[#0B3D3B] text-[#0B3D3B] group-hover:text-white">
                      <span>View Specifications</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state if search yields no results */}
        {filteredProducts.length === 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <Filter className="w-8 h-8 text-slate-300 mx-auto" />
            <h3 className="font-display font-bold text-base text-[#0B3D3B]">
              No products found matching your filter
            </h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Try adjusting your search terms or clearing active filters.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedSize('All'); }}
              className="mt-2 bg-[#0B3D3B] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer shadow-xs"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Switch Category Strip */}
        <section className="pt-12 border-t border-slate-200/80 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-[#0B3D3B]">
              Explore Other Categories
            </h2>
            <Link
              to="/accessories"
              className="text-xs font-mono font-bold text-[#FF5A36] hover:underline uppercase inline-flex items-center gap-1"
            >
              <span>View All {ACCESSORIES_WINDOWS.length} Categories</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {otherWindows.map((win) => (
              <Link
                key={win.id}
                to={win.routePath}
                className="group cursor-pointer bg-white p-4 rounded-xl border border-slate-200 hover:border-[#FF5A36] transition-all hover:shadow-md flex items-center space-x-3.5"
              >
                <div className={`w-14 h-14 rounded-lg overflow-hidden shrink-0 ${win.slug === 'fitness-apparel' ? 'bg-slate-50 p-1 flex items-center justify-center' : 'bg-slate-100'}`}>
                  <img
                    src={win.image}
                    alt={win.title}
                    className={`w-full h-full transition-transform group-hover:scale-110 duration-300 ${win.slug === 'fitness-apparel' ? 'object-contain' : 'object-cover'}`}
                    loading="lazy"
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <h3 className="font-display font-bold text-xs sm:text-sm text-[#0B3D3B] group-hover:text-[#FF5A36] transition-colors truncate">
                    {win.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 truncate font-normal">
                    {win.minorDetail}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#FF5A36] group-hover:translate-x-0.5 transition-all shrink-0" />
              </Link>
            ))}
          </div>
        </section>

      </main>

      {/* Interactive Multi-Stage Animated Spec & OEM Loading Form Modal */}
      <InquiryLoadingModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        settings={settings}
        defaultCategory={`Accessories: ${currentWindow.title}`}
        defaultProductTitle={inquiryProductTitle}
      />

    </motion.div>
  );
};

export default AccessoriesWindowPage;
