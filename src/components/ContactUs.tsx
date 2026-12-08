import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Clock,
  Sparkles,
  CheckCircle2,
  Building2,
  Instagram,
  Facebook,
  ExternalLink,
  FileCheck,
  ArrowRight,
} from 'lucide-react';
import { navigate } from '../lib/router';
import { Settings } from '../types';
import SEO from './SEO';
import InquiryLoadingModal from './InquiryLoadingModal';

interface ContactUsProps {
  settings: Settings;
}

export default function ContactUs({ settings }: ContactUsProps) {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const whatsappDirect = `https://wa.me/${settings.whatsappNumber.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    'Hello Safety Line Advisory Desk, I am inquiring regarding wholesale orders and technical specifications.'
  )}`;

  const personalEmail =
    settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com';

  return (
    <div id="contact-us-container" className="bg-[#FAFCFB] min-h-screen pt-20 pb-24 font-sans text-[#1A1A1A]">
      {/* Dedicated Header Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B3D3B] text-white py-3.5 px-4 sm:px-8 border-b border-white/10 shadow-lg shadow-[#0B3D3B]/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div onClick={() => navigate('/')} className="flex items-center cursor-pointer group">
            <div className="flex items-baseline space-x-1.5">
              <span className="font-serif font-black text-sm uppercase tracking-wider transition-colors">
                <span className="text-[#EA2227]">SAFETY</span>{' '}
                <span className="text-white font-black tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]">
                  LINE
                </span>
              </span>
              <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-white/10 text-[#FF5A36] font-bold ml-1">
                Advisory Desk
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4 text-xs font-mono uppercase tracking-wider">
            <button
              onClick={() => navigate('/')}
              className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              Portal
            </button>
            <button
              onClick={() => navigate('/gearwear')}
              className="hover:text-[#FF5A36] text-white/90 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              Gearwear
            </button>
            <button
              onClick={() => navigate('/accessories')}
              className="hover:text-[#D9F0EC] text-white/90 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              Accessories
            </button>
            <button
              onClick={() => navigate('/about')}
              className="hover:text-[#D9F0EC] text-white/90 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              About Us
            </button>
          </div>
        </div>
      </header>

      <SEO
        title="Contact Us & Corporate Advisory Desk | Safety Line"
        description="Get in touch with Safety Line corporate offices and advisory desk for wholesale inquiries, custom team kits, and performance catalogue distribution."
        keywords="Safety Line contact, athletic gearwear inquiry, custom sportswear order, wholesale accessories distribution, performance textiles"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 pt-6">
        <div className="flex items-center space-x-2 text-xs font-mono text-slate-500">
          <button onClick={() => navigate('/')} className="hover:text-[#0B3D3B] transition-colors cursor-pointer">
            Portal
          </button>
          <span>/</span>
          <span className="text-[#0B3D3B] font-bold">Contact &amp; Advisory Desk</span>
        </div>

        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#D9F0EC] text-[#0B3D3B] text-xs font-mono font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#FF5A36]" />
            <span>Corporate Headquarters &amp; Advisory Desk</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B3D3B] tracking-tight">
            Connect With Our Specialists
          </h1>
          <p className="text-slate-600 font-normal text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Direct channels for wholesale stockists, team kit specifications, custom OEM/ODM manufacturing, and product sample requests.
          </p>

          <div className="pt-2">
            <div className="p-5 rounded-2xl bg-gradient-to-r from-[#0B3D3B] via-[#0E4D48] to-[#0B3D3B] text-white border border-[#5EEAD4]/30 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#5EEAD4] uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-[#FF5A36] animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Instant Technical Dispatch System</span>
                </div>
                <h3 className="font-display font-extrabold text-base sm:text-lg text-white">
                  Official OEM &amp; Sample Specification Request Desk
                </h3>
                <p className="text-xs text-white/80 max-w-xl">
                  Launch our digital spec configurator to generate certified laboratory tolerances, CAD patterns, and sample swatch dispatch records in real time.
                </p>
              </div>
              <button
                onClick={() => setIsInquiryOpen(true)}
                className="btn-glow-shine shrink-0 bg-gradient-to-r from-[#FF5A36] to-[#FF7A59] hover:from-[#e44e2b] hover:to-[#FF5A36] text-white font-bold text-xs uppercase tracking-widest py-3.5 px-6 rounded-xl inline-flex items-center gap-2 shadow-lg shadow-[#FF5A36]/30 active:scale-95 transition-all cursor-pointer border border-[#FF7A59]/40"
              >
                <span>Launch Interactive Spec Desk</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#0B3D3B] text-white p-8 rounded-2xl space-y-6 relative overflow-hidden shadow-md">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[#D9F0EC] font-mono text-xs uppercase tracking-wider block font-bold">
                    Executive Headquarters &amp; Plant
                  </span>
                  <span className="text-[10px] font-mono text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Live Advisory
                  </span>
                </div>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-white">
                  Safety Line Industries
                </h2>
                <p className="text-white/80 font-normal text-xs leading-relaxed">
                  Our materials laboratory, manufacturing plant, and executive showroom welcome sports organizations, international stockists, and corporate partners.
                </p>
              </div>

              <div className="space-y-3.5 text-xs font-normal border-t border-white/10 pt-5 font-mono">
                <div className="flex items-start space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <MapPin className="w-4 h-4 text-[#FF5A36] mt-0.5 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/60 uppercase">Factory &amp; Showroom</span>
                    <span className="leading-relaxed text-white/95 font-medium">
                      {settings.officeAddress}
                    </span>
                    {settings.googleMapsUrl && (
                      <a
                        href={settings.googleMapsUrl}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="inline-flex items-center gap-1 text-[11px] text-[#D9F0EC] hover:text-white font-mono mt-1 underline underline-offset-2 transition-colors font-bold"
                      >
                        <span>Open on Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <Phone className="w-4 h-4 text-[#FF5A36] shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/60 uppercase">
                      Direct Phone / WhatsApp
                    </span>
                    <a
                      href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
                      className="text-white hover:text-[#D9F0EC] font-semibold transition-colors"
                    >
                      {settings.contactPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <Mail className="w-4 h-4 text-[#FF5A36] shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/60 uppercase">General Inquiries</span>
                    <a
                      href={`mailto:${settings.contactEmail}`}
                      className="text-white hover:text-[#D9F0EC] transition-colors font-medium"
                    >
                      {settings.contactEmail}
                    </a>
                  </div>
                </div>

                {settings.salesEmail && (
                  <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <Mail className="w-4 h-4 text-[#D9F0EC] shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-[10px] text-white/60 uppercase">
                        Sales &amp; Wholesale Desk
                      </span>
                      <a
                        href={`mailto:${settings.salesEmail}`}
                        className="text-white hover:text-[#D9F0EC] transition-colors font-medium"
                      >
                        {settings.salesEmail}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10 hover:border-amber-400/40 transition-colors">
                  <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] text-white/60 uppercase font-semibold flex items-center gap-1.5">
                      <span>Company Personal Mail</span>
                      <span className="px-1.5 py-0.2 rounded text-[8px] font-mono bg-amber-400/20 text-amber-300 font-bold">
                        Executive
                      </span>
                    </span>
                    <a
                      href={`mailto:${personalEmail}`}
                      className="text-white hover:text-amber-200 transition-colors font-medium break-all"
                    >
                      {personalEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <Clock className="w-4 h-4 text-[#FF5A36] shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/60 uppercase">Operating Hours</span>
                    <span className="text-white/90">{settings.businessHours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-3">
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow-shine w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-wider uppercase py-3.5 px-4 rounded-xl inline-flex items-center justify-center space-x-2 transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Direct WhatsApp Advisory Desk</span>
                </a>

                <div className="pt-2">
                  <span className="block text-[10px] font-mono text-white/70 uppercase tracking-wider mb-2 font-bold">
                    Official Social Profiles
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {settings.instagramGearwear && (
                      <a
                        href={settings.instagramGearwear}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="flex items-center space-x-2 bg-white/10 hover:bg-[#E1306C] p-2 rounded-lg transition-colors text-white"
                      >
                        <Instagram className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[11px] truncate">IG: Gearwear</span>
                      </a>
                    )}
                    {settings.instagramHosiery && (
                      <a
                        href={settings.instagramHosiery}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="flex items-center space-x-2 bg-white/10 hover:bg-[#833AB4] p-2 rounded-lg transition-colors text-white"
                      >
                        <Instagram className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[11px] truncate">IG: Accessories Division</span>
                      </a>
                    )}
                    {settings.facebookUrl && (
                      <a
                        href={settings.facebookUrl}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="col-span-full flex items-center space-x-2 bg-white/10 hover:bg-[#1877F2] p-2 rounded-lg transition-colors text-white"
                      >
                        <Facebook className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[11px] truncate">Facebook: Safety Line Official</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-display text-sm font-bold text-[#0B3D3B] uppercase tracking-wider flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#FF5A36]" />
                <span>Advisory &amp; Production Commitments</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                <div className="flex items-start space-x-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#0B3D3B] shrink-0 mt-0.5" />
                  <span>
                    <strong>12-Hour SLA:</strong> All sample orders and catalogue pricing sheets dispatched within one business day.
                  </span>
                </div>
                <div className="flex items-start space-x-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#0B3D3B] shrink-0 mt-0.5" />
                  <span>
                    <strong>Lab Certificates:</strong> OEKO-TEX Standard 100 &amp; tensile stress test sheets provided with fabric swatches.
                  </span>
                </div>
                <div className="flex items-start space-x-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#0B3D3B] shrink-0 mt-0.5" />
                  <span>
                    <strong>Bespoke Customization:</strong> Sublimation printing, jacquard weaving, and silicone band branding available.
                  </span>
                </div>
                <div className="flex items-start space-x-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#0B3D3B] shrink-0 mt-0.5" />
                  <span>
                    <strong>Global Freight:</strong> DDP/FOB export shipping arrangements to Europe, North America, Middle East, and Asia.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[#0B3D3B] uppercase tracking-wider flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#FF5A36]" />
                  <span>Department Directory</span>
                </h2>
                <span className="text-[11px] font-mono text-slate-400">Direct Routing</span>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-[#0B3D3B]/30 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#0B3D3B]">
                      Wholesale &amp; Global Distribution
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                      B2B Sales
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Bulk distributor orders, minimum order quantities (MOQs), and regional distribution agreements.
                  </p>
                  <div className="flex items-center gap-4 text-xs font-mono pt-1">
                    <a
                      href={`mailto:${settings.salesEmail || settings.contactEmail}`}
                      className="text-[#0B3D3B] hover:text-[#FF5A36] font-semibold transition-colors flex items-center gap-1"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{settings.salesEmail || settings.contactEmail}</span>
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-[#0B3D3B]/30 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#0B3D3B]">
                      Custom OEM/ODM &amp; Team Kits
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">
                      Design Lab
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Technical CAD files, team colorway matching, custom siliconized grips, and bespoke athletic sizing.
                  </p>
                  <div className="flex items-center gap-4 text-xs font-mono pt-1">
                    <a
                      href={`mailto:${settings.contactEmail}`}
                      className="text-[#0B3D3B] hover:text-[#FF5A36] font-semibold transition-colors flex items-center gap-1"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{settings.contactEmail}</span>
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-[#0B3D3B]/30 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#0B3D3B]">
                      Material Swatches &amp; Physical Samples
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">
                      Sample Desk
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Physical fabric swatches, compression test certificates, and sample garment dispatches.
                  </p>
                  <div className="flex items-center gap-4 text-xs font-mono pt-1">
                    <a
                      href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
                      className="text-[#0B3D3B] hover:text-[#FF5A36] font-semibold transition-colors flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{settings.contactPhone}</span>
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 hover:border-amber-400/80 transition-all space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-[#0B3D3B]">
                      Company Personal Mail
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-200/80 text-amber-900 font-bold">
                      Executive Office
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Confidential business communications, official corporate correspondence, executive partnerships, and direct management inquiries.
                  </p>
                  <div className="flex items-center gap-4 text-xs font-mono pt-1">
                    <a
                      href={`mailto:${personalEmail}`}
                      className="text-[#0B3D3B] hover:text-[#FF5A36] font-semibold transition-colors flex items-center gap-1.5 break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>{personalEmail}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-[#FF5A36]" />
                  <div>
                    <span className="block text-xs font-mono text-[#0B3D3B] font-bold uppercase tracking-wider">
                      Factory Location &amp; Showroom
                    </span>
                    <span className="block text-[10px] font-mono text-slate-500">
                      Safetylineindustriesofficial • Sialkot, Pakistan
                    </span>
                  </div>
                </div>
                {settings.googleMapsUrl && (
                  <a
                    href={settings.googleMapsUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[#0B3D3B] hover:text-[#FF5A36] font-bold uppercase transition-colors px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <div className="w-full h-80 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-inner">
                <iframe
                  title="Safety Line Headquarters Map Location"
                  src={settings.googleMapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 border-t border-slate-200 bg-white py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#FF5A36]" />
            <span>Safety Line Textile Engineering &amp; Advisory Desk</span>
          </div>
          <div className="flex items-center space-x-4 uppercase font-bold">
            <button onClick={() => navigate('/')} className="hover:text-[#0B3D3B] transition-colors cursor-pointer">
              Portal
            </button>
            <button
              onClick={() => navigate('/gearwear')}
              className="hover:text-[#FF5A36] transition-colors cursor-pointer"
            >
              Gearwear
            </button>
            <button
              onClick={() => navigate('/accessories')}
              className="hover:text-[#0B3D3B] transition-colors cursor-pointer"
            >
              Accessories
            </button>
            <button
              onClick={() => navigate('/about')}
              className="hover:text-[#0B3D3B] transition-colors cursor-pointer"
            >
              About Us
            </button>
          </div>
        </div>
      </footer>

      <InquiryLoadingModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        settings={settings}
      />
    </div>
  );
}
