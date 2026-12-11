import React, { useState, useMemo } from 'react';
import {
  ShieldCheck, Activity, Layers, Award, FileCheck2,
  ChevronRight, ArrowUpRight, Menu, X,
  Instagram, ExternalLink, MapPin, PhoneCall, Mail, Scissors
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from '../lib/router';
import { Product, Settings } from '../types';
import { certifications } from '../data';
import { CANONICAL_ORIGIN, getBreadcrumbSchema, getOrganizationSchema } from '../lib/seoSchemas';
import SEO from './SEO';
import SmoothImage from './SmoothImage';
import brandLogo from '../assets/images/safetyline_landing.png';
import gearwearHeroBg from '../assets/images/blank_tactical_glove_1792247540904.jpg';
import hosieryHeroImg from '../assets/images/blank_tech_jacket_1792247565413.jpg';
import GearwearWindowsSection from './GearwearWindowsSection';
import AccessoriesWindowsSection from './AccessoriesWindowsSection';

interface CategoryHubProps {
  categorySlug: 'gearwear' | 'accessories' | 'hosiery';
  products: Product[];
  settings: Settings;
  onUpdateProduct?: (product: Product) => void;
  onAddProduct?: (product: Product) => void;
  onDeleteProduct?: (productId: string) => void;
}

export default function CategoryHub({
  categorySlug,
  products,
  settings
}: CategoryHubProps) {
  const isGearwear = categorySlug === 'gearwear';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const windowsSectionId = isGearwear ? 'gearwear-windows-section' : 'accessories-windows-section';

  const categoryFeatures = useMemo(() => {
    if (isGearwear) {
      return [
        {
          icon: <Scissors className="w-6 h-6 text-[#FF5A36]" />,
          title: 'Press-Cut Pattern Accuracy',
          tag: 'Consistent Fit',
          description: 'Die-cut leather and synthetic panels deliver consistent ergonomic sizing across golf, tactical, racing, and cycling gloves.'
        },
        {
          icon: <ShieldCheck className="w-6 h-6 text-[#FF5A36]" />,
          title: 'Reinforced Double Stitching',
          tag: 'Heavy-Duty Seams',
          description: '70 stitching machines operated by experienced leatherworkers reinforce high-wear palm and knuckle stress points.'
        },
        {
          icon: <Activity className="w-6 h-6 text-[#FF5A36]" />,
          title: 'Discipline-Specific Materials',
          tag: 'Purpose Built',
          description: 'Selected Cabretta leather, cowhide, Kevlar® linings, aramid fabrics, and shock-absorbing palm padding tailored to each application.'
        },
        {
          icon: <Layers className="w-6 h-6 text-[#FF5A36]" />,
          title: 'Custom OEM & Private Label',
          tag: 'Buyer Specs',
          description: 'Full customization with buyer brand names, logos, embroidery, printing, blister packing, header cards, and hangtags.'
        }
      ];
    }
    return [
      {
        icon: <Layers className="w-6 h-6 text-[#FF5A36]" />,
        title: 'Performance Active Knits',
        tag: 'GymWear & Tees',
        description: 'Combed cotton, stretch microfiber, and breathable performance blends cut and stitched for comfortable movement and shape retention.'
      },
      {
        icon: <Award className="w-6 h-6 text-[#FF5A36]" />,
        title: 'Brushed Thermal Fleece',
        tag: 'Hoodies & Winter Sets',
        description: 'Pre-shrunk cotton-poly fleece and twin-needle coverseam construction built for dependable warmth and repeated washing.'
      },
      {
        icon: <Activity className="w-6 h-6 text-[#FF5A36]" />,
        title: 'Weather-Resistant Shells',
        tag: 'Jackets & Tracksuits',
        description: 'Lightweight ripstop windbreakers and summer or winter tracksuits built with dependable zippers and clean seam finishing.'
      },
      {
        icon: <ShieldCheck className="w-6 h-6 text-[#FF5A36]" />,
        title: 'Private Label Customization',
        tag: 'OEM Ready',
        description: 'Custom screen printing, embroidery, woven labels, hangtags, and retail packaging manufactured to your brand requirements.'
      }
    ];
  }, [isGearwear]);

  const navScroll = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -84;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const pageTitle = isGearwear
    ? 'Sports & Protective Work Gloves Manufacturer | Safety Line'
    : 'Gymwear, Hoodies, T-Shirts & Tracksuits | Safety Line';
  const pageDescription = isGearwear
    ? 'Direct sports gloves, industrial work gloves, protective work gloves, cycling gloves, and golf gloves manufacturer exporting OEM handwear to USA, UK, and Europe.'
    : 'OEM gymwear manufacturer, fitness clothing manufacturer, athletic t-shirt manufacturer, hoodie manufacturer, jacket, and tracksuit supplier serving USA, UK, and Europe.';

  const hubPath = isGearwear ? '/gearwear' : '/accessories';
  const hubSchemas = [
    getOrganizationSchema(),
    getBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: isGearwear ? 'Gearwear' : 'Accessories', path: hubPath },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: pageTitle.replace(' | Safety Line', ''),
      description: pageDescription,
      url: `${CANONICAL_ORIGIN}${hubPath}`,
      inLanguage: 'en',
      isPartOf: { '@id': `${CANONICAL_ORIGIN}/#website` },
    },
  ];

  return (
    <div id={`${categorySlug}-hub-page`} className="bg-[#FAFCFB] min-h-screen text-[#1A1A1A] font-sans antialiased">
      <SEO
        title={pageTitle}
        description={pageDescription}
        keywords={
          isGearwear
            ? 'sports gloves manufacturer, industrial work gloves, protective work gloves, cycling gloves manufacturer, road cycling gloves, golf gloves manufacturer, tactical gloves, motorsport racing gloves, Safety Line'
            : 'gymwear manufacturer, fitness clothing manufacturer, athletic t-shirt manufacturer, hoodie manufacturer, tracksuit manufacturer, industrial workwear manufacturer, Safety Line'
        }
        schema={hubSchemas}
      />

      {/* Sticky Top Navbar */}
      <nav
        id={`${categorySlug}-navbar`}
        className="fixed top-0 left-0 right-0 z-50 bg-[#0B3D3B] text-white py-3.5 px-4 sm:px-8 border-b border-white/10 shadow-md"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3 cursor-pointer group shrink-0">
            <img
              src={brandLogo}
              alt="Safety Line Logo"
              className="h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-display font-black text-sm uppercase tracking-wider leading-none whitespace-nowrap">
              <span className="text-[#EA2227]">SAFETY</span> <span className="text-white">LINE</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center space-x-6 text-xs font-semibold uppercase tracking-wider">
            <Link to="/" className="text-white/80 hover:text-white transition-colors py-1">
              Home
            </Link>
            <button
              onClick={() => navScroll(windowsSectionId)}
              className="text-white/80 hover:text-white transition-colors cursor-pointer py-1"
            >
              Categories
            </button>
            <button
              onClick={() => navScroll('features-section')}
              className="text-white/80 hover:text-white transition-colors cursor-pointer py-1"
            >
              Quality
            </button>
            <Link
              to={isGearwear ? '/accessories' : '/gearwear'}
              className="text-white/80 hover:text-white transition-colors py-1"
            >
              {isGearwear ? 'Accessories' : 'Gearwear'}
            </Link>
            <Link to="/about" className="text-white/80 hover:text-white transition-colors py-1">
              About Us
            </Link>
            <Link to="/blog" className="text-white/80 hover:text-white transition-colors py-1">
              Guides
            </Link>
          </div>

          <div className="hidden sm:flex items-center">
            <Link
              to="/contact"
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                isGearwear
                  ? 'bg-[#FF5A36] hover:bg-[#e44e2b] text-white'
                  : 'bg-[#D9F0EC] hover:bg-white text-[#0B3D3B]'
              }`}
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex lg:hidden items-center">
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
          <div className="lg:hidden mt-3 pt-3 border-t border-white/10 space-y-1.5 text-xs font-semibold uppercase tracking-wider">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 px-3 rounded hover:bg-white/10 text-white"
            >
              Home
            </Link>
            <button
              onClick={() => navScroll(windowsSectionId)}
              className="block w-full text-left py-2 px-3 rounded hover:bg-white/10 text-white cursor-pointer"
            >
              Categories
            </button>
            <button
              onClick={() => navScroll('features-section')}
              className="block w-full text-left py-2 px-3 rounded hover:bg-white/10 text-white cursor-pointer"
            >
              Quality Standards
            </button>
            <Link
              to={isGearwear ? '/accessories' : '/gearwear'}
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 px-3 rounded hover:bg-white/10 text-white"
            >
              {isGearwear ? 'Accessories' : 'Gearwear'}
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 px-3 rounded hover:bg-white/10 text-[#D9F0EC]"
            >
              About Us
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left py-2 px-3 rounded hover:bg-white/10 text-white"
            >
              Buyer Guides
            </Link>
            <div className="pt-2 border-t border-white/10">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full py-2.5 text-center rounded-lg text-xs font-bold uppercase ${
                  isGearwear ? 'bg-[#FF5A36] text-white' : 'bg-[#D9F0EC] text-[#0B3D3B]'
                }`}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="hero-section"
        className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-[#0B3D3B] text-white overflow-hidden"
      >
        <div className="absolute inset-0 athletic-grid-pattern-dark opacity-25 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono font-bold tracking-[0.18em] uppercase text-[#D9F0EC]">
              {isGearwear ? 'Safety Line · Gearwear' : 'Safety Line · Accessories'}
            </p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08]"
            >
              {isGearwear ? (
                <>
                  Protective Gloves &amp; <span className="text-[#FF5A36]">Gearwear</span>
                </>
              ) : (
                <>
                  Athletic Apparel &amp; <span className="text-[#D9F0EC]">Accessories</span>
                </>
              )}
            </motion.h1>

            <p className="text-slate-200 font-normal text-base sm:text-lg leading-relaxed max-w-2xl">
              {isGearwear
                ? 'Manufactured in Sialkot with press-cut leatherwork and reinforced stitching across golf, fishing, work, mechanics, tactical, motorsport, cycling, and weightlifting categories.'
                : 'Manufactured in Sialkot for international brands and athletic clubs, covering gymwear, fitness apparel, combed cotton t-shirts, weather-resistant jackets, fleece hoodies, and summer or winter tracksuits.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => navScroll(windowsSectionId)}
                className={`px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm tracking-wider uppercase inline-flex items-center space-x-2 transition-colors cursor-pointer ${
                  isGearwear
                    ? 'bg-[#FF5A36] hover:bg-[#e44e2b] text-white'
                    : 'bg-[#D9F0EC] hover:bg-white text-[#0B3D3B]'
                }`}
              >
                <span>Browse Categories</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <Link
                to="/contact"
                className="px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm tracking-wider uppercase inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors cursor-pointer"
              >
                <span>Request Quote</span>
                <ArrowUpRight className="w-4 h-4 text-[#D9F0EC]" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-xl">
              <div>
                <span className="block font-display font-black text-2xl text-white">Since 2008</span>
                <span className="text-[10px] font-mono text-[#D9F0EC] uppercase">Family-Owned Export</span>
              </div>
              <div>
                <span className="block font-display font-black text-2xl text-white">90+</span>
                <span className="text-[10px] font-mono text-[#D9F0EC] uppercase">Skilled Craftsmen</span>
              </div>
              <div>
                <span className="block font-display font-black text-2xl text-white">OEM Ready</span>
                <span className="text-[10px] font-mono text-[#D9F0EC] uppercase">Private Label</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/15 bg-slate-900"
            >
              <SmoothImage
                src={isGearwear ? gearwearHeroBg : hosieryHeroImg}
                alt={isGearwear ? 'Safety Line Gearwear Collection' : 'Safety Line Accessories Collection'}
                priority={true}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Categories Grid */}
      {isGearwear ? (
        <GearwearWindowsSection products={products} />
      ) : (
        <AccessoriesWindowsSection products={products} />
      )}

      {/* Manufacturing Standards Section */}
      <section id="features-section" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#FF5A36]">
            Manufacturing Quality
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B3D3B] tracking-tight">
            {isGearwear ? 'Built for Field, Track & Workshop' : 'Apparel Built for Training & Everyday Wear'}
          </h2>
          <p className="text-slate-600 text-sm">
            {isGearwear
              ? 'Every pattern cut, leather grade, and reinforced stitch line is produced for reliable grip, protection, and long service life.'
              : 'Every fabric weight, seam finish, and custom trim is manufactured for comfort, durability, and consistent private-label sizing.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryFeatures.map((f, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="bg-[#D9F0EC] p-3 rounded-xl inline-block">
                  {f.icon}
                </div>
                <h3 className="font-display font-bold text-base text-[#0B3D3B]">
                  {f.title}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0B3D3B] text-white p-8 sm:p-10 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div className="space-y-1 md:col-span-1">
            <span className="text-[#D9F0EC] font-mono text-xs font-bold uppercase tracking-wider block">Production Standards</span>
            <h3 className="font-display font-extrabold text-2xl text-white">Sialkot Manufacturing Quality</h3>
          </div>
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.slice(0, 2).map((c, i) => (
              <div key={i} className="bg-white/10 p-4 rounded-xl border border-white/15 space-y-1">
                <div className="flex items-center space-x-2 text-[#FF5A36]">
                  <FileCheck2 className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold uppercase text-white">{c.name}</span>
                </div>
                <p className="text-[11px] text-slate-200">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 text-slate-600 font-sans text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div className="space-y-4">
              <div className="flex items-baseline space-x-1">
                <span className="font-serif font-black text-xs uppercase tracking-wider">
                  <span className="text-[#EA2227]">SAFETY</span> <span className="text-black">LINE</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-[#FF5A36] uppercase ml-1">
                  &middot; {isGearwear ? 'GEARWEAR' : 'ACCESSORIES'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {isGearwear
                  ? 'Protective gloves, tactical, motorsport, golf, cycling handwear, fishing apparel, and weightlifting gear manufactured in Sialkot.'
                  : 'Gymwear, fitness apparel, combed cotton t-shirts, jackets, hoodies, and summer or winter tracksuits manufactured in Sialkot.'}
              </p>

              <div className="pt-1">
                <a
                  href={isGearwear ? settings.instagramGearwear : settings.instagramHosiery}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-white font-mono text-[11px] font-bold transition-opacity hover:opacity-90 ${
                    isGearwear
                      ? 'bg-gradient-to-r from-[#E1306C] to-[#FF5A36]'
                      : 'bg-gradient-to-r from-[#833AB4] to-[#E1306C]'
                  }`}
                >
                  <Instagram className="w-3.5 h-3.5 shrink-0" />
                  <span>{isGearwear ? '@safetyline_industries_official' : '@safetylineindustries__official'}</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold text-xs text-[#0B3D3B] uppercase tracking-wider mb-3">
                {isGearwear ? 'Gearwear' : 'Accessories'}
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li><button onClick={() => navScroll(windowsSectionId)} className="hover:text-[#0B3D3B] cursor-pointer">Browse Categories</button></li>
                <li><button onClick={() => navScroll('features-section')} className="hover:text-[#0B3D3B] cursor-pointer">Quality Standards</button></li>
                <li><Link to="/about" className="hover:text-[#0B3D3B] cursor-pointer">Factory Capabilities</Link></li>
                <li><Link to="/contact" className="hover:text-[#0B3D3B] cursor-pointer">Request Samples</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-xs text-[#0B3D3B] uppercase tracking-wider mb-3">
                Company
              </h4>
              <ul className="space-y-2 text-slate-600">
                <li><Link to="/" className="hover:text-[#0B3D3B] font-semibold">Home</Link></li>
                <li>
                  <Link to={isGearwear ? '/accessories' : '/gearwear'} className="hover:text-[#0B3D3B]">
                    {isGearwear ? 'Accessories Division' : 'Gearwear Division'}
                  </Link>
                </li>
                <li><Link to="/blog" className="hover:text-[#0B3D3B]">Buyer Guides</Link></li>
                <li><Link to="/about" className="hover:text-[#0B3D3B]">About Safety Line</Link></li>
                <li><Link to="/contact" className="hover:text-[#0B3D3B]">Contact Us</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-display font-bold text-xs text-[#0B3D3B] uppercase tracking-wider mb-3">
                Contact
              </h4>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-[#FF5A36] shrink-0" />
                  <a href={`mailto:${settings.contactEmail}`} className="text-slate-700 hover:text-[#0B3D3B] font-mono font-medium transition-colors">
                    {settings.contactEmail}
                  </a>
                </li>
                {settings.salesEmail && (
                  <li className="flex items-center space-x-2">
                    <Mail className="w-3.5 h-3.5 text-[#0B3D3B] shrink-0" />
                    <a href={`mailto:${settings.salesEmail}`} className="text-slate-700 hover:text-[#0B3D3B] font-mono font-medium transition-colors">
                      {settings.salesEmail}
                    </a>
                  </li>
                )}
                <li className="flex items-center space-x-2">
                  <Mail className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <a
                    href={`mailto:${settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com'}`}
                    className="text-slate-700 hover:text-amber-700 font-mono font-medium transition-colors break-all"
                  >
                    {settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com'}
                  </a>
                </li>
                <li className="flex items-center space-x-2">
                  <PhoneCall className="w-3.5 h-3.5 text-[#FF5A36] shrink-0" />
                  <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`} className="font-mono text-slate-700 hover:text-[#0B3D3B] transition-colors font-medium">
                    {settings.contactPhone}
                  </a>
                </li>
                <li className="flex items-start space-x-2 pt-1 text-[11px] text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                  <span>Sialkot, Pakistan</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400 font-mono">
            <span>&copy; {new Date().getFullYear()} <span className="text-[#EA2227] font-bold">SAFETY</span> <span className="text-black font-bold">LINE</span>. ALL RIGHTS RESERVED.</span>
            <div className="flex items-center gap-2">
              <Link to="/" className="text-[#0B3D3B] hover:text-[#FF5A36] font-semibold">Home</Link>
              <span>&middot;</span>
              <span>Sialkot, Pakistan</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
