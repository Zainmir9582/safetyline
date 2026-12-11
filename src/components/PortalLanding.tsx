import React, { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Phone,
  Mail,
  Instagram,
  Facebook,
  MessageCircle,
  MapPin,
  Shield,
  Activity,
  Award,
  Globe2,
  ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from '../lib/router';
import { settings } from '../data';
import SEO from './SEO';
import { getOrganizationSchema, getWebSiteSchema } from '../lib/seoSchemas';
import InquiryLoadingModal from './InquiryLoadingModal';

import safetylineLandingLogo from '../assets/images/safetyline_landing.png';
import factoryBg from '../assets/images/factory.jpeg';
import tacticalGlovesImg from '../assets/images/blank_tactical_glove_1792247540904.jpg';
import jacketsCatImg from '../assets/images/blank_tech_jacket_1792247565413.jpg';

export default function PortalLanding() {
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

  const portalSchemas = [getOrganizationSchema(), getWebSiteSchema()];

  return (
    <div id="portal-landing-root" className="min-h-screen bg-[#041615] text-white flex flex-col justify-between font-sans relative selection:bg-[#FF5A36] selection:text-white overflow-x-hidden">
      {/* Factory Background with Clean Scrim */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={factoryBg}
          alt="Safety Line Manufacturing Facility in Sialkot"
          className="w-full h-full object-cover object-[center_25%] opacity-55 filter contrast-105 brightness-90"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#041615]/85 via-[#041615]/60 to-[#041615]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_110%_85%_at_50%_30%,transparent_20%,rgba(4,22,21,0.65)_60%,rgba(4,22,21,0.95)_100%)]" />
      </div>

      <SEO
        title="Safety Line | Industrial Workwear & Sports Gloves Manufacturer"
        description="Direct OEM industrial workwear, protective work gloves, sports gloves, cycling gloves, golf gloves, gymwear, hoodies, and tracksuit manufacturer exporting to USA, UK, and Europe."
        keywords="industrial workwear manufacturer, protective work gloves, sports gloves manufacturer, cycling gloves manufacturer, golf gloves manufacturer, gymwear manufacturer, Safety Line"
        schema={portalSchemas}
      />

      {/* Top Header Section */}
      <header className="relative z-10 pt-8 sm:pt-12 pb-6 px-4 sm:px-6 lg:px-8 text-center max-w-4xl mx-auto space-y-5">
        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A7F3D0]/90">
          Direct Manufacturing &middot; Sialkot, Pakistan &middot; Est. 2008
        </p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center space-y-4"
        >
          <div className="relative p-2">
            <div className="absolute inset-0 bg-white/15 rounded-full blur-2xl pointer-events-none" />
            <img
              src={safetylineLandingLogo}
              alt="Safety Line Logo"
              className="relative h-28 sm:h-36 md:h-40 w-auto object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>

          <div className="space-y-2.5 text-center max-w-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-[0.16em] uppercase leading-tight flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span className="text-[#FF5A36]">SAFETY</span>
              <span className="text-white">LINE</span>
              <span className="text-slate-300 text-xl sm:text-2xl font-bold tracking-[0.14em]">IND</span>
            </h1>

            <p className="text-xs sm:text-sm font-mono tracking-[0.18em] text-[#5EEAD4] uppercase font-semibold">
              Protective Gloves, Sportswear &amp; Apparel Manufacturers
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto pt-1">
              Family-owned OEM manufacturer supplying custom protective gloves, technical sportswear, and private-label apparel to buyers across the USA, UK, and Europe.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            onClick={() => setIsInquiryModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5A36] hover:bg-[#e44e2b] text-white text-xs font-semibold uppercase tracking-wider shadow-md transition-colors duration-200 cursor-pointer"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold uppercase tracking-wider border border-white/15 transition-colors duration-200 cursor-pointer"
          >
            <span>About Us</span>
          </Link>
        </div>
      </header>

      {/* Main Two-Division Showcase */}
      <main className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex-grow flex flex-col justify-center space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 w-full">
          {/* Gearwear Division */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="group relative bg-gradient-to-b from-[#0B2E2B]/90 to-[#061F1D]/95 backdrop-blur-md rounded-3xl overflow-hidden border border-white/15 hover:border-[#FF5A36]/80 transition-colors duration-200 shadow-2xl flex flex-col justify-between min-h-[430px]"
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img
                src={tacticalGlovesImg}
                alt="Safety Line Gearwear Collection"
                className="w-full h-full object-cover object-center opacity-25 group-hover:opacity-35 group-hover:scale-[1.03] transition-all duration-500 ease-out"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061F1D] via-[#061F1D]/80 to-transparent" />
            </div>

            <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#FF7A59] font-bold">
                9 Categories
              </span>
              <span className="text-[11px] font-mono text-slate-300 uppercase tracking-wider">
                Gloves &amp; Protective Gear
              </span>
            </div>

            <div className="relative z-10 p-6 sm:p-8 pt-2 space-y-5">
              <div className="space-y-2">
                <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight">
                  Gearwear
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
                  Industrial work gloves, tactical and police handwear, motorsport and cycling gloves, golf gloves, fishing apparel, and weightlifting gear.
                </p>
              </div>

              <p className="text-xs text-slate-300/90 leading-relaxed">
                {[
                  'Golf Gloves',
                  'Fishing Apparel',
                  'Work Gloves',
                  'Mechanics Gloves',
                  'Tactical & Police',
                  'Motorcars',
                  'Cycling Gloves',
                  'Road & Cycling',
                  'Weight Lifting'
                ].join(' · ')}
              </p>

              <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/10 text-slate-300 text-[11px] font-mono">
                <div>
                  <span className="block text-white font-bold">Cabretta Leather</span>
                  <span className="text-[10px] text-slate-400">Golf &amp; Driving</span>
                </div>
                <div>
                  <span className="block text-white font-bold">Kevlar® Lining</span>
                  <span className="text-[10px] text-slate-400">Cut Protection</span>
                </div>
                <div>
                  <span className="block text-white font-bold">TPR Protection</span>
                  <span className="text-[10px] text-slate-400">Impact Guards</span>
                </div>
              </div>

              <Link
                id="enter-gearwear-btn"
                to="/gearwear"
                className="w-full bg-[#FF5A36] hover:bg-[#e44e2b] text-white font-bold text-xs sm:text-sm tracking-wider uppercase py-3.5 px-6 rounded-xl inline-flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-[#FF5A36]/20 cursor-pointer"
              >
                <span>Explore Gearwear</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Accessories Division */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="group relative bg-gradient-to-b from-[#0B2E2B]/90 to-[#061F1D]/95 backdrop-blur-md rounded-3xl overflow-hidden border border-white/15 hover:border-[#2DD4BF]/80 transition-colors duration-200 shadow-2xl flex flex-col justify-between min-h-[430px]"
          >
            <div className="absolute inset-0 z-0 overflow-hidden">
              <img
                src={jacketsCatImg}
                alt="Safety Line Accessories Collection"
                className="w-full h-full object-cover object-center opacity-25 group-hover:opacity-35 group-hover:scale-[1.03] transition-all duration-500 ease-out"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061F1D] via-[#061F1D]/80 to-transparent" />
            </div>

            <div className="relative z-10 p-6 sm:p-8 flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#5EEAD4] font-bold">
                6 Categories
              </span>
              <span className="text-[11px] font-mono text-slate-300 uppercase tracking-wider">
                Activewear &amp; Apparel
              </span>
            </div>

            <div className="relative z-10 p-6 sm:p-8 pt-2 space-y-5">
              <div className="space-y-2">
                <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight">
                  Accessories
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
                  Custom-stitched gymwear, fitness apparel, athletic t-shirts, weather-resistant jackets, fleece hoodies, and summer or winter tracksuits.
                </p>
              </div>

              <p className="text-xs text-slate-300/90 leading-relaxed">
                {[
                  'GymWear',
                  'Fitness Apparel',
                  'T-Shirts',
                  'Jackets',
                  'Hoodies',
                  'Tracksuits'
                ].join(' · ')}
              </p>

              <div className="grid grid-cols-3 gap-3 pt-3 border-t border-white/10 text-slate-300 text-[11px] font-mono">
                <div>
                  <span className="block text-white font-bold">4-Way Stretch</span>
                  <span className="text-[10px] text-slate-400">Breathable Knits</span>
                </div>
                <div>
                  <span className="block text-white font-bold">Brushed Fleece</span>
                  <span className="text-[10px] text-slate-400">Hoodies &amp; Warm-Ups</span>
                </div>
                <div>
                  <span className="block text-white font-bold">Moisture-Wicking</span>
                  <span className="text-[10px] text-slate-400">Quick-Dry Fabrics</span>
                </div>
              </div>

              <Link
                id="enter-accessories-btn"
                to="/accessories"
                className="w-full bg-[#115E58] hover:bg-[#15726b] text-white font-bold text-xs sm:text-sm tracking-wider uppercase py-3.5 px-6 rounded-xl inline-flex items-center justify-center space-x-2 transition-colors border border-[#2DD4BF]/40 cursor-pointer"
              >
                <span>Explore Accessories</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 text-[#5EEAD4]" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Factory Highlights Strip */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-[#FF5A36] mb-1">
              <Globe2 className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Global Export</span>
            </div>
            <div className="text-2xl font-display font-black text-white">Since 2008</div>
            <div className="text-[11px] text-slate-400 mt-1">Exporting gloves &amp; garments worldwide</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-emerald-400 mb-1">
              <Shield className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Production Unit</span>
            </div>
            <div className="text-2xl font-display font-black text-white">90 Craftsmen</div>
            <div className="text-[11px] text-slate-400 mt-1">70 stitching machines &amp; press-cutting facility</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-[#FF5A36] mb-1">
              <Activity className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Product Lines</span>
            </div>
            <div className="text-2xl font-display font-black text-white">15 Categories</div>
            <div className="text-[11px] text-slate-400 mt-1">9 Gearwear &amp; 6 Apparel categories</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-emerald-400 mb-1">
              <Award className="w-4 h-4" />
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Custom OEM</span>
            </div>
            <div className="text-2xl font-display font-black text-white">Private Label</div>
            <div className="text-[11px] text-slate-400 mt-1">Custom logos, embroidery &amp; retail packing</div>
          </div>
        </section>
      </main>

      {/* Bottom Footer */}
      <footer className="relative z-10 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="bg-[#061F1D]/90 backdrop-blur-md border border-white/15 rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5 pb-5 border-b border-white/10 text-xs font-mono">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-5 text-slate-300">
              <a
                href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 hover:text-[#FF5A36] font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FF5A36]" />
                <span>{settings.contactPhone}</span>
              </a>
              <span className="text-white/20 hidden sm:inline">&middot;</span>
              <a
                href={`mailto:${settings.contactEmail}`}
                className="inline-flex items-center gap-2 hover:text-[#FF5A36] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FF5A36]" />
                <span>{settings.contactEmail}</span>
              </a>
              {settings.salesEmail && (
                <>
                  <span className="text-white/20 hidden sm:inline">&middot;</span>
                  <a
                    href={`mailto:${settings.salesEmail}`}
                    className="inline-flex items-center gap-2 hover:text-emerald-400 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-emerald-400" />
                    <span>{settings.salesEmail}</span>
                  </a>
                </>
              )}
              <span className="text-white/20 hidden sm:inline">&middot;</span>
              <a
                href={`mailto:${settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com'}`}
                className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors"
                title="Direct Email"
              >
                <Mail className="w-4 h-4 text-amber-400" />
                <span>{settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com'}</span>
              </a>
              {settings.googleMapsUrl && (
                <>
                  <span className="text-white/20 hidden sm:inline">&middot;</span>
                  <a
                    href={settings.googleMapsUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-[#FF5A36] font-semibold transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#FF5A36]" />
                    <span>Sialkot Factory Map</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              {settings.instagramGearwear && (
                <a
                  href={settings.instagramGearwear}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  title="Instagram: Gearwear"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#E1306C] hover:text-white text-slate-300 flex items-center justify-center transition-colors border border-white/10"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.instagramHosiery && (
                <a
                  href={settings.instagramHosiery}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  title="Instagram: Accessories"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#833AB4] hover:text-white text-slate-300 flex items-center justify-center transition-colors border border-white/10"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  title="Facebook: Safety Line"
                  className="w-9 h-9 rounded-xl bg-white/5 hover:bg-[#1877F2] hover:text-white text-slate-300 flex items-center justify-center transition-colors border border-white/10"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              <a
                href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                referrerPolicy="no-referrer"
                title="WhatsApp"
                className="w-9 h-9 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
              </a>
              <Link
                to="/contact"
                className="ml-1 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl bg-[#FF5A36] hover:bg-[#e44e2b] text-white transition-colors cursor-pointer"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#FF5A36]" />
              <span>Safety Line &middot; Sialkot, Pakistan &middot; Est. 2008</span>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs text-[#A7F3D0]">
              <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
              <Link to="/blog" className="hover:text-white transition-colors">Buyer Guides</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>
      </footer>

      <InquiryLoadingModal
        isOpen={isInquiryModalOpen}
        onClose={() => setIsInquiryModalOpen(false)}
        settings={settings}
      />
    </div>
  );
}
