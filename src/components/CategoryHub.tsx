import { useState, useMemo } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  ShieldCheck,
  Cpu,
  Activity,
  Award,
  Layers,
  Star,
  Sparkles,
  FileCheck2,
  PhoneCall,
  Mail,
  MapPin,
  Instagram,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { navigate, Link, useRoute } from '../lib/router';
import { Product, Settings } from '../types';
import { testimonials as defaultTestimonials, certifications } from '../data';
import SEO from './SEO';
import SmoothImage from './SmoothImage';
import { RotatingText } from './TransitionText';
import ListingModal from './ListingModal';
import GearwearWindowsSection from './GearwearWindowsSection';
import AccessoriesWindowsSection from './AccessoriesWindowsSection';
import brandLogo from '../assets/images/safetyline_landing.png';
import gearwearHeroImg from '../assets/images/blank_tactical_glove_1792247540904.jpg';
import accessoriesHeroImg from '../assets/images/blank_tech_jacket_1792247565413.jpg';

interface CategoryHubProps {
  categorySlug: 'gearwear' | 'accessories';
  products: Product[];
  settings: Settings;
  onUpdateProduct?: (prod: Product) => void;
  onAddProduct?: (prod: Product) => void;
  onDeleteProduct?: (productId: string) => void;
}

export default function CategoryHub({
  categorySlug,
  products,
  settings,
  onUpdateProduct,
  onAddProduct,
  onDeleteProduct,
}: CategoryHubProps) {
  const isGearwear = categorySlug === 'gearwear';
  const { searchParams } = useRoute();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [defaultSubcategory] = useState<string>('tactical-gloves');

  const handleSaveProduct = (prod: Product) => {
    if (productToEdit) {
      onUpdateProduct?.(prod);
    } else {
      onAddProduct?.(prod);
    }
  };

  const [searchQuery] = useState(() => searchParams.get('q') || '');
  const [selectedSubcategory] = useState(() => searchParams.get('subcat') || 'All');
  const [selectedSize] = useState(() => searchParams.get('size') || 'All');

  const divisionProducts = useMemo(() => {
    return products.filter(
      (p) =>
        (isGearwear
          ? p.categoryId === 'cat-gearwear'
          : p.categoryId === 'cat-hosiery' || p.categoryId === 'cat-accessories') &&
        p.status === 'Active'
    );
  }, [products, isGearwear]);

  useMemo(() => {
    const sizes = new Set<string>();
    divisionProducts.forEach((p) => p.sizes?.forEach((s) => sizes.add(s)));
    return ['All', ...Array.from(sizes)];
  }, [divisionProducts]);

  useMemo(() => {
    return divisionProducts.filter((p) => {
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        q === '' ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.productCode.toLowerCase().includes(q);
      const matchSize = selectedSize === 'All' || (p.sizes && p.sizes.includes(selectedSize));
      return matchQuery && matchSize && selectedSubcategory !== '';
    });
  }, [divisionProducts, searchQuery, selectedSubcategory, selectedSize]);

  const features = useMemo(
    () =>
      isGearwear
        ? [
            {
              icon: <Cpu className="w-6 h-6 text-[#FF5A36]" />,
              title: 'AeroStrand™ Zoned Weave',
              tag: 'Dynamic Airflow',
              description:
                'Engineered capillary-action knit matrices that maximize convective cooling while stabilizing active muscle groups during high-velocity movement.',
            },
            {
              icon: <ShieldCheck className="w-6 h-6 text-[#FF5A36]" />,
              title: 'Zero-Friction Micro-Seams',
              tag: 'Flatlock Tech',
              description:
                'Ultra-flat anatomical seams and circular knit tubular geometries prevent chafing, pressure marks, and skin abrasion over marathon distances.',
            },
            {
              icon: <Activity className="w-6 h-6 text-[#FF5A36]" />,
              title: 'Vascular Muscle Stabilization',
              tag: 'Targeted Elasticity',
              description:
                'Multi-directional memory recoil dampens muscle micro-oscillations, reducing lactic accumulation and accelerating recovery windows.',
            },
            {
              icon: <Layers className="w-6 h-6 text-[#FF5A36]" />,
              title: 'OEKO-TEX Standard 100',
              tag: 'Certified Pure',
              description:
                'All raw polymers, dyes, and elastic anchor trims are laboratory tested and certified 100% free of harmful allergens and toxic substances.',
            },
          ]
        : [
            {
              icon: <Layers className="w-6 h-6 text-[#FF5A36]" />,
              title: '400-Needle Italian Looms',
              tag: 'High-Gauge Knit',
              description:
                'Operating high-cylinder Italian circular knitting looms that deliver flawless denier uniformity, zero laddering, and a second-skin feel.',
            },
            {
              icon: <Award className="w-6 h-6 text-[#FF5A36]" />,
              title: 'Grade-6A Mulberry Silk',
              tag: 'Organic Fiber',
              description:
                'Spun from long-fiber organic mulberry silk offering a pearlescent natural sheen, breathability, and weightless thermal comfort.',
            },
            {
              icon: <Activity className="w-6 h-6 text-[#FF5A36]" />,
              title: 'Graduated Hemodynamic Rating',
              tag: '15-25 mmHg Support',
              description:
                'Calibrated millimeter-mercury pressure gradient from ankle to calf to enhance venous return for active individuals and travel.',
            },
            {
              icon: <ShieldCheck className="w-6 h-6 text-[#FF5A36]" />,
              title: 'Hand-Linked Seamless Toes',
              tag: 'Artisan Precision',
              description:
                'Every toe closure and waistband anchor is linked under high-power optical magnification to guarantee zero pressure points.',
            },
          ],
    [isGearwear]
  );

  const testimonialsList = useMemo(
    () =>
      isGearwear
        ? defaultTestimonials.filter(
            (t) => t.id === 't-02' || t.author.includes('Coach') || t.author.includes('Athletics')
          )
        : defaultTestimonials.filter((t) => t.id !== 't-02'),
    [isGearwear]
  );

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const seoTitle = isGearwear
    ? 'Gearwear Athletic Performance Showcase | Safety Line'
    : 'Technical Accessories & Performance Legwear Showcase | Safety Line';
  const seoDesc = isGearwear
    ? "Explore Safety Line's high-compression athletic gearwear, seamless 3D knit tops, and weather stormshells engineered for professional athletes."
    : "Explore Safety Line's engineered technical accessories, graduated compression socks, protective sleeves, and high-performance essentials.";

  return (
    <div
      id={`${categorySlug}-hub-page`}
      className="bg-[#FAFCFB] min-h-screen text-[#1A1A1A] font-sans antialiased"
    >
      <SEO
        title={seoTitle}
        description={seoDesc}
        keywords={
          isGearwear
            ? 'Safety Line gearwear, compression wear, athletic activewear, 3D seamless sportswear'
            : 'Safety Line accessories, compression socks, technical sleeves, athletic accessories, cashmere socks'
        }
      />

      {/* Dedicated Division Header Navbar */}
      <nav
        id={`${categorySlug}-navbar`}
        className="fixed top-0 left-0 right-0 z-50 bg-[#0B3D3B] text-white py-3.5 px-4 sm:px-8 border-b border-white/10 shadow-lg shadow-[#0B3D3B]/20"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 cursor-pointer group">
            <img
              src={brandLogo}
              alt="Safety Line Logo"
              className="h-9 w-auto object-contain filter drop-shadow-sm transition-transform group-hover:scale-105"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-sm uppercase tracking-wider block leading-none">
                  <span className="text-[#EA2227]">SAFETY</span>{' '}
                  <span className="text-white">LINE</span>
                </span>
                <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-white/15 text-white tracking-wider">
                  {isGearwear ? 'GEARWEAR' : 'ACCESSORIES'}
                </span>
              </div>
              <span className="block text-[9px] text-[#D9F0EC]/80 font-mono tracking-[0.16em] uppercase font-semibold mt-1">
                {isGearwear ? 'Athletic Performance Division' : 'Technical Accessories Division'}
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center space-x-6 text-xs font-semibold uppercase tracking-wider">
            <button
              onClick={() => scrollToSection('items-section')}
              className="text-white/80 hover:text-white transition-colors cursor-pointer py-1"
            >
              Collection ({divisionProducts.length})
            </button>
            <button
              onClick={() => scrollToSection('features-section')}
              className="text-white/80 hover:text-white transition-colors cursor-pointer py-1"
            >
              Standards
            </button>
            <Link
              to="/about"
              className="text-[#D9F0EC] hover:text-white transition-colors cursor-pointer py-1 font-bold"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="text-white/80 hover:text-[#FF5A36] transition-colors cursor-pointer py-1 font-bold"
            >
              Contact Us
            </Link>
          </div>

          <div className="hidden sm:flex items-center space-x-3">
            <Link
              to="/"
              className="px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-1.5"
              title="Return to Division Selector"
            >
              <span>← Portal</span>
            </Link>
            <Link
              to="/contact"
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer inline-flex items-center gap-1.5 ${
                isGearwear
                  ? 'bg-[#FF5A36] hover:bg-[#e44e2b] text-white shadow-[#FF5A36]/30'
                  : 'bg-[#D9F0EC] hover:bg-white text-[#0B3D3B]'
              }`}
            >
              <span>Inquire</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-white/10 space-y-2 text-xs font-semibold uppercase tracking-wider animate-in slide-in-from-top">
            <button
              onClick={() => scrollToSection('items-section')}
              className="block w-full text-left py-2 px-3 rounded hover:bg-white/10 text-white cursor-pointer"
            >
              Collection ({divisionProducts.length} Items)
            </button>
            <button
              onClick={() => scrollToSection('features-section')}
              className="block w-full text-left py-2 px-3 rounded hover:bg-white/10 text-white cursor-pointer"
            >
              Standards &amp; Tech
            </button>
            <Link
              to="/about"
              className="block w-full text-left py-2 px-3 rounded hover:bg-white/10 text-[#D9F0EC] font-bold"
            >
              About Safety Line
            </Link>
            <Link
              to="/contact"
              className="block w-full text-left py-2 px-3 rounded hover:bg-white/10 text-[#FF5A36] font-bold"
            >
              Contact Us Desk
            </Link>
            <div className="pt-2 border-t border-white/10 flex gap-2">
              <Link
                to="/"
                className="w-1/2 py-2.5 text-center bg-white/10 text-white rounded-lg text-xs font-mono uppercase"
              >
                ← Main Portal
              </Link>
              <Link
                to="/contact"
                className={`w-1/2 py-2.5 text-center rounded-lg text-xs font-bold uppercase ${
                  isGearwear ? 'bg-[#FF5A36] text-white' : 'bg-[#D9F0EC] text-[#0B3D3B]'
                }`}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Division Hero Section */}
      <section
        id="hero-section"
        className="relative pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 bg-[#0B3D3B] text-white overflow-hidden"
      >
        <div className="absolute inset-0 athletic-grid-pattern-dark opacity-35 pointer-events-none" />
        <div
          className={`absolute top-1/4 -right-20 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none ${
            isGearwear ? 'bg-[#FF5A36]/15' : 'bg-[#D9F0EC]/15'
          }`}
        />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#D9F0EC]/15 text-[#D9F0EC] text-xs font-mono font-bold tracking-wider uppercase border border-[#D9F0EC]/20"
            >
              <Sparkles
                className={`w-3.5 h-3.5 ${isGearwear ? 'text-[#FF5A36]' : 'text-[#D9F0EC]'}`}
              />
              <span>
                {isGearwear ? 'Division: Athletic Gearwear' : 'Division: Technical Accessories'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08]"
            >
              {isGearwear ? (
                <>
                  High-Performance <span className="text-[#FF5A36]">Gearwear</span> &amp; Tactical Handwear
                </>
              ) : (
                <>
                  Precision Engineered <span className="text-[#D9F0EC]">Technical Accessories</span> &amp; Performance Wear
                </>
              )}
            </motion.h1>

            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono text-[#D9F0EC] bg-white/10 px-4 py-2 rounded-xl backdrop-blur-md border border-white/15 w-fit">
              <Sparkles className="w-4 h-4 text-[#FF5A36] shrink-0" />
              <RotatingText
                phrases={
                  isGearwear
                    ? [
                        'Cabretta Golf & Kevlar® Police Handwear Series',
                        'Mechanics TPR Knuckle Protection Lines',
                        'Motorcars & Road Cycling Technical Apparel',
                        'Direct Sialkot Industrial OEM Production',
                      ]
                    : [
                        'High-Gauge Activewear & Moisture-Wick Knits',
                        'All-Weather Technical Shell Jackets',
                        'Thermal Fleece Warm-Up Hoodies',
                        'Dual-Season Summer & Winter Tracksuit Sets',
                      ]
                }
                interval={3500}
                className="font-bold text-white"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-300 font-normal text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              {isGearwear
                ? 'Engineered with 3D seamless circular looms, graduated vascular compression, and moisture-wicking capillary matrices for elite endurance athletes and trainers.'
                : 'Engineered with high-gauge circular knitting, graduated athletic compression, moisture-wicking capillary matrices, and ergonomic seaming.'}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <button
                onClick={() => scrollToSection('items-section')}
                className={`btn-glow-shine px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm tracking-wider uppercase inline-flex items-center space-x-2 transition-all shadow-lg active:scale-95 cursor-pointer ${
                  isGearwear
                    ? 'bg-[#FF5A36] hover:bg-[#e44e2b] text-white shadow-[#FF5A36]/30 border border-[#FF7A59]/40'
                    : 'bg-[#D9F0EC] hover:bg-white text-[#0B3D3B] shadow-[#D9F0EC]/20 border border-white/40'
                }`}
              >
                <span>Browse {isGearwear ? 'Gearwear' : 'Accessories'} Items</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => navigate('/contact')}
                className="btn-glow-shine px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm tracking-wider uppercase inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all active:scale-95 cursor-pointer"
              >
                <span>Contact &amp; Wholesale Desk</span>
                <ArrowUpRight className="w-4 h-4 text-[#D9F0EC]" />
              </button>
            </motion.div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
              <div>
                <span className="block font-display font-black text-2xl text-white">
                  {isGearwear ? '100%' : 'Grade 6A'}
                </span>
                <span className="text-[10px] font-mono text-[#D9F0EC] uppercase">
                  {isGearwear ? 'Seamless 3D Knits' : 'Organic Mulberry Silk'}
                </span>
              </div>
              <div>
                <span className="block font-display font-black text-2xl text-white">15-25</span>
                <span className="text-[10px] font-mono text-[#D9F0EC] uppercase">
                  mmHg Graduated
                </span>
              </div>
              <div>
                <span className="block font-display font-black text-2xl text-white">ISO 9001</span>
                <span className="text-[10px] font-mono text-[#D9F0EC] uppercase">
                  Audited Facilities
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-slate-900"
            >
              <SmoothImage
                src={isGearwear ? gearwearHeroImg : accessoriesHeroImg}
                alt={isGearwear ? 'Athletic Gearwear' : 'Technical Accessories Collection'}
                priority
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specialized Production Windows */}
      <div id="items-section">
        {isGearwear && <GearwearWindowsSection products={products} />}
        {!isGearwear && <AccessoriesWindowsSection products={products} />}
      </div>

      {/* Technical Pillars */}
      <section id="features-section" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#D9F0EC] text-[#0B3D3B] text-xs font-mono font-bold uppercase tracking-wider">
            <span>Technical Pillars</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B3D3B] tracking-tight">
            {isGearwear ? 'Engineered For Athletic Supremacy' : 'Crafted For Weightless Elegance'}
          </h2>
          <p className="text-slate-600 font-normal text-sm">
            {isGearwear
              ? 'Every stitch count, elastomeric ratio, and moisture-wicking capillary channel is rigorously tested for high-velocity sports.'
              : 'Every yarn cone, lace border, and silicone anchor band undergoes dermatological and tensile auditing.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="bg-[#D9F0EC] p-3 rounded-xl inline-block">{feat.icon}</div>
                <span className="text-[10px] font-mono uppercase font-bold text-[#FF5A36] block">
                  {feat.tag}
                </span>
                <h3 className="font-display font-bold text-base text-[#0B3D3B]">{feat.title}</h3>
                <p className="text-slate-600 font-normal text-xs leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0B3D3B] text-white p-8 sm:p-12 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="space-y-1 md:col-span-1">
            <span className="text-[#D9F0EC] font-mono text-xs font-bold uppercase tracking-wider block">
              Audited Compliance
            </span>
            <h3 className="font-display font-extrabold text-2xl text-white">
              European Quality Benchmarks
            </h3>
          </div>

          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.slice(0, 2).map((cert, i) => (
              <div
                key={i}
                className="bg-white/10 p-4 rounded-xl border border-white/15 space-y-1"
              >
                <div className="flex items-center space-x-2 text-[#FF5A36]">
                  <FileCheck2 className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold uppercase text-white">
                    {cert.name}
                  </span>
                </div>
                <p className="text-[11px] text-slate-200 font-normal">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Endorsements */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase font-bold text-[#FF5A36]">
              Industry Endorsements
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B3D3B]">
              {isGearwear
                ? 'What Athletic Coaches & Teams Say'
                : 'What Boutique Buyers & Stockists Say'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonialsList.map((t) => (
              <div
                key={t.id}
                className="bg-[#FAFCFB] p-7 rounded-2xl border border-slate-200 space-y-4 shadow-xs"
              >
                <div className="flex items-center space-x-1 text-amber-500">
                  {[...Array(5)].map((_, sIdx) => (
                    <Star key={sIdx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 text-xs sm:text-sm italic leading-relaxed">
                  "{t.message}"
                </p>
                <div className="border-t border-slate-200 pt-3">
                  <span className="block font-bold text-xs text-[#0B3D3B]">{t.author}</span>
                  <span className="block text-[11px] text-slate-500 font-mono">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Division Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 text-slate-600 font-sans text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="flex items-baseline space-x-1">
                  <span className="font-serif font-black text-xs uppercase tracking-wider">
                    <span className="text-[#EA2227]">SAFETY</span>{' '}
                    <span className="text-black">LINE</span>
                  </span>
                  <span className="text-[9px] font-mono font-bold text-[#FF5A36] uppercase ml-1">
                    • {isGearwear ? 'GEARWEAR' : 'ACCESSORIES'}
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
                {isGearwear
                  ? 'High-compression aerodynamic sportswear and seamless active knits engineered for elite athletes.'
                  : 'Technical accessories, luxury legwear, pure mulberry silk stockings, and graduated compression gear.'}
              </p>

              <div className="pt-1">
                <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold mb-1.5">
                  {isGearwear ? 'Gearwear Instagram' : 'Accessories Instagram'}
                </span>
                <a
                  href={isGearwear ? settings.instagramGearwear : settings.instagramHosiery}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-white font-mono text-[11px] font-bold shadow-xs transition-all ${
                    isGearwear
                      ? 'bg-gradient-to-r from-[#E1306C] to-[#FF5A36] hover:brightness-110'
                      : 'bg-gradient-to-r from-[#833AB4] to-[#E1306C] hover:brightness-110'
                  }`}
                >
                  <Instagram className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isGearwear
                      ? '@safetyline_industries_official'
                      : '@safetylineindustries__official'}
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-70 ml-0.5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold text-xs text-[#0B3D3B] uppercase tracking-wider mb-3">
                {isGearwear ? 'Gearwear Sections' : 'Accessories Sections'}
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <button
                    onClick={() => scrollToSection('items-section')}
                    className="hover:text-[#0B3D3B] cursor-pointer"
                  >
                    Browse Catalogue Items
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection('features-section')}
                    className="hover:text-[#0B3D3B] cursor-pointer"
                  >
                    Technical Specifications
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/about')}
                    className="hover:text-[#0B3D3B] cursor-pointer font-medium"
                  >
                    Factory Standards &amp; Certs
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/contact')}
                    className="hover:text-[#0B3D3B] cursor-pointer"
                  >
                    Request Swatches &amp; Samples
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-xs text-[#0B3D3B] uppercase tracking-wider mb-3">
                Corporate &amp; Navigation
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li>
                  <button
                    onClick={() => navigate('/')}
                    className="hover:text-[#FF5A36] cursor-pointer font-bold inline-flex items-center gap-1"
                  >
                    <span>← Switch Division / Main Portal</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate(isGearwear ? '/accessories' : '/gearwear')}
                    className="hover:text-[#0B3D3B] cursor-pointer"
                  >
                    {isGearwear ? 'Visit Accessories Division' : 'Visit Gearwear Division'}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/about')}
                    className="hover:text-[#0B3D3B] cursor-pointer"
                  >
                    About Safety Line Heritage
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('/contact')}
                    className="hover:text-[#0B3D3B] cursor-pointer"
                  >
                    Wholesale &amp; OEM Desk
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-display font-bold text-xs text-[#0B3D3B] uppercase tracking-wider mb-3">
                Direct Contact Desk
              </h4>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-[#FF5A36] shrink-0" />
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="text-slate-700 hover:text-[#0B3D3B] font-mono font-medium transition-colors"
                  >
                    {settings.contactEmail}
                  </a>
                </li>
                {settings.salesEmail && (
                  <li className="flex items-center space-x-2">
                    <Mail className="w-3.5 h-3.5 text-[#0B3D3B] shrink-0" />
                    <a
                      href={`mailto:${settings.salesEmail}`}
                      className="text-slate-700 hover:text-[#0B3D3B] font-mono font-medium transition-colors"
                    >
                      {settings.salesEmail}
                    </a>
                  </li>
                )}
                <li className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <a
                    href={`mailto:${
                      settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com'
                    }`}
                    className="text-slate-700 hover:text-amber-700 font-mono font-medium transition-colors break-all"
                    title="Company Personal Mail"
                  >
                    {settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com'}
                  </a>
                </li>
                <li className="flex items-center space-x-2">
                  <PhoneCall className="w-3.5 h-3.5 text-[#FF5A36] shrink-0" />
                  <a
                    href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
                    className="font-mono text-slate-700 hover:text-[#0B3D3B] transition-colors font-medium"
                  >
                    {settings.contactPhone}
                  </a>
                </li>
                <li className="flex items-start space-x-2 pt-1 text-[11px] text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                  <span>Sialkot Manufacturing Complex, Pakistan</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400 font-mono">
            <span>
              © {new Date().getFullYear()} <span className="text-[#EA2227] font-bold">SAFETY</span>{' '}
              <span className="text-black font-bold">LINE</span> •{' '}
              {isGearwear ? 'GEARWEAR DIVISION' : 'ACCESSORIES DIVISION'}. ALL RIGHTS RESERVED.
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/')}
                className="text-[#FF5A36] hover:underline cursor-pointer font-bold"
              >
                Main Portal Home
              </button>
              <span>•</span>
              <span>Digital Showcase (No Checkout)</span>
            </div>
          </div>
        </div>
      </footer>

      <ListingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        productToEdit={productToEdit}
        defaultCategory={isGearwear ? 'gearwear' : 'accessories'}
        defaultSubcategory={defaultSubcategory}
        onSave={handleSaveProduct}
        onDelete={onDeleteProduct}
      />
    </div>
  );
}
