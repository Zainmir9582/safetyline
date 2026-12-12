import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Instagram,
  Facebook,
  ExternalLink,
  Building2,
  FileCheck,
  ArrowRight,
} from 'lucide-react';
import { Settings } from '../types';
import { Link } from '../lib/router';
import { CANONICAL_ORIGIN, getBreadcrumbSchema, getOrganizationSchema } from '../lib/seoSchemas';
import SEO from './SEO';
import InquiryLoadingModal from './InquiryLoadingModal';

interface ContactUsProps {
  settings: Settings;
}

export default function ContactUs({ settings }: ContactUsProps) {
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hello Safety Line, I am inquiring regarding wholesale orders and product specifications.'
  )}`;

  return (
    <div id="contact-us-container" className="bg-[#FAFCFB] min-h-screen pt-18 pb-12 font-sans text-[#1A1A1A]">
      {/* Sticky Top Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B3D3B] text-white py-3.5 px-4 sm:px-8 border-b border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center cursor-pointer">
            <span className="inline-flex items-center gap-1.5 bg-white/95 px-2.5 py-1 rounded-lg shadow-xs border border-white/80 font-display font-black text-sm uppercase tracking-wider leading-none">
              <span className="text-[#EA2227]">SAFETY</span> <span className="text-black">LINE</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="flex items-center space-x-2 sm:space-x-3 text-xs font-mono uppercase tracking-wider">
            <Link
              to="/"
              className="px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-white/90 hover:text-white transition-colors duration-200 cursor-pointer"
            >
              Home
            </Link>
            <Link
              to="/gearwear"
              className="hover:text-[#FF5A36] text-white/90 px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer"
            >
              Gearwear
            </Link>
            <Link
              to="/accessories"
              className="hover:text-[#D9F0EC] text-white/90 px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer"
            >
              Accessories
            </Link>
            <Link
              to="/about"
              className="hover:text-[#D9F0EC] text-white/90 px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer"
            >
              About Us
            </Link>
          </nav>
        </div>
      </header>

      <SEO
        title="Contact & OEM Wholesale Desk | Safety Line"
        description="Contact Safety Line in Sialkot for OEM workwear, protective work gloves, sports gloves, gymwear, hoodies, and tracksuits serving USA, UK, Germany, France, Netherlands, and Italy."
        keywords="Safety Line contact, OEM glove manufacturer inquiry, industrial workwear wholesale, sportswear factory Sialkot, custom private label apparel"
        schema={[
          getOrganizationSchema(),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact Us', path: '/contact' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact Safety Line',
            url: `${CANONICAL_ORIGIN}/contact`,
            inLanguage: 'en',
          },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-4">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs font-mono text-slate-500">
          <Link to="/" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#0B3D3B] font-bold">Contact Us</span>
        </nav>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF5A36] font-bold">
            Sialkot, Pakistan · Direct Factory Contact
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#0B3D3B] tracking-tight">
            Get in Touch
          </h1>
          <p className="text-slate-600 font-normal text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Reach our team directly for wholesale orders, custom OEM manufacturing, private labeling, and product samples.
          </p>

          {/* Inquiry Banner */}
          <div className="pt-3">
            <div className="p-6 rounded-2xl bg-[#0B3D3B] text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
              <div className="space-y-1">
                <p className="text-[11px] font-mono font-bold text-[#D9F0EC] uppercase tracking-wider">
                  Wholesale &amp; Sample Requests
                </p>
                <h2 className="font-display font-extrabold text-base sm:text-lg text-white">
                  Request Specifications, Samples &amp; Custom Quotes
                </h2>
                <p className="text-xs text-white/80 max-w-xl">
                  Submit your product requirements, custom branding details, or sample request directly to our sales team.
                </p>
              </div>

              <button
                onClick={() => setIsInquiryModalOpen(true)}
                className="shrink-0 bg-[#FF5A36] hover:bg-[#e44e2b] text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl inline-flex items-center gap-2 transition-colors duration-200 cursor-pointer"
              >
                <span>Open Inquiry Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Direct Contacts */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#0B3D3B] text-white p-6 sm:p-7 rounded-2xl space-y-5 shadow-sm">
              <div className="space-y-1.5">
                <span className="text-[#D9F0EC] font-mono text-xs uppercase tracking-wider block font-bold">
                  Headquarters &amp; Factory
                </span>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-white flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 bg-white/95 px-2.5 py-0.5 rounded-lg">
                    <span className="text-[#EA2227]">Safety</span> <span className="text-black">Line</span>
                  </span>
                  <span>Industries</span>
                </h2>
                <p className="text-white/80 font-normal text-xs leading-relaxed">
                  Our manufacturing plant and showroom in Sialkot welcome international buyers, brands, and wholesale partners.
                </p>
              </div>

              <div className="space-y-3 text-xs font-normal border-t border-white/10 pt-5 font-mono">
                {/* Address */}
                <div className="flex items-start space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <MapPin className="w-4 h-4 text-[#FF5A36] mt-0.5 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/60 uppercase">Factory &amp; Showroom</span>
                    <span className="leading-relaxed text-white/95 font-medium">{settings.officeAddress}</span>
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

                {/* Phone */}
                <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <Phone className="w-4 h-4 text-[#FF5A36] shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/60 uppercase">Phone / WhatsApp</span>
                    <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`} className="text-white hover:text-[#D9F0EC] font-semibold transition-colors">
                      {settings.contactPhone}
                    </a>
                  </div>
                </div>

                {/* General Inquiry Email */}
                <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <Mail className="w-4 h-4 text-[#FF5A36] shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/60 uppercase">General Inquiries</span>
                    <a href={`mailto:${settings.contactEmail}`} className="text-white hover:text-[#D9F0EC] transition-colors font-medium">
                      {settings.contactEmail}
                    </a>
                  </div>
                </div>

                {/* Sales Email */}
                {settings.salesEmail && (
                  <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                    <Mail className="w-4 h-4 text-[#D9F0EC] shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-[10px] text-white/60 uppercase">Sales &amp; Wholesale</span>
                      <a href={`mailto:${settings.salesEmail}`} className="text-white hover:text-[#D9F0EC] transition-colors font-medium">
                        {settings.salesEmail}
                      </a>
                    </div>
                  </div>
                )}

                {/* Direct Management Email */}
                <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <Mail className="w-4 h-4 text-amber-300 shrink-0" />
                  <div className="flex flex-col min-w-0">
                    <span className="text-[10px] text-white/60 uppercase">Management Email</span>
                    <a
                      href={`mailto:${settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com'}`}
                      className="text-white hover:text-amber-200 transition-colors font-medium break-all"
                    >
                      {settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com'}
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-center space-x-3 bg-white/5 p-3.5 rounded-xl border border-white/10">
                  <Clock className="w-4 h-4 text-[#FF5A36] shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/60 uppercase">Business Hours</span>
                    <span className="text-white/90">{settings.businessHours}</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="pt-2 border-t border-white/10 space-y-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs tracking-wider uppercase py-3.5 px-4 rounded-xl inline-flex items-center justify-center space-x-2 transition-colors duration-200 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Message on WhatsApp</span>
                </a>

                {/* Social Links */}
                <div>
                  <span className="block text-[10px] font-mono text-white/70 uppercase tracking-wider mb-2 font-bold">
                    Social Profiles
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {settings.instagramGearwear && (
                      <a
                        href={settings.instagramGearwear}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 p-2.5 rounded-lg transition-colors duration-200 text-white"
                      >
                        <Instagram className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[11px] truncate">Instagram: Gearwear</span>
                      </a>
                    )}
                    {settings.instagramHosiery && (
                      <a
                        href={settings.instagramHosiery}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 p-2.5 rounded-lg transition-colors duration-200 text-white"
                      >
                        <Instagram className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[11px] truncate">Instagram: Accessories</span>
                      </a>
                    )}
                    {settings.facebookUrl && (
                      <a
                        href={settings.facebookUrl}
                        target="_blank"
                        referrerPolicy="no-referrer"
                        className="col-span-full flex items-center space-x-2 bg-white/10 hover:bg-white/20 p-2.5 rounded-lg transition-colors duration-200 text-white"
                      >
                        <Facebook className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[11px] truncate flex items-center gap-1.5">
                          <span>Facebook:</span>
                          <span className="inline-flex items-center gap-1 bg-white/95 px-1.5 py-0.5 rounded font-bold">
                            <span className="text-[#EA2227]">Safety</span> <span className="text-black">Line</span>
                          </span>
                          <span>Official</span>
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Export Support */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-display text-sm font-bold text-[#0B3D3B] uppercase tracking-wider flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#FF5A36]" />
                <span>Manufacturing &amp; Export Support</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                <div className="flex items-start space-x-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#0B3D3B] shrink-0 mt-0.5" />
                  <span><strong>Direct Inquiries:</strong> Prompt responses on quotes, MOQs, and production lead times.</span>
                </div>
                <div className="flex items-start space-x-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#0B3D3B] shrink-0 mt-0.5" />
                  <span><strong>Sample Evaluation:</strong> Product samples and material options prepared before bulk orders.</span>
                </div>
                <div className="flex items-start space-x-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#0B3D3B] shrink-0 mt-0.5" />
                  <span><strong>Private Labeling:</strong> Custom logos, embroidery, printing, blister packing, and hangtags.</span>
                </div>
                <div className="flex items-start space-x-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#0B3D3B] shrink-0 mt-0.5" />
                  <span><strong>Worldwide Exports:</strong> Reliable international shipping and packaging tailored to your requirements.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Departments & Map */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="font-display text-base font-bold text-[#0B3D3B] uppercase tracking-wider flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#FF5A36]" />
                <span>Departments</span>
              </h2>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <span className="font-bold text-xs text-[#0B3D3B] block">Wholesale &amp; Distribution</span>
                  <p className="text-xs text-slate-600">Bulk distributor orders, minimum order quantities, and export shipments.</p>
                  <a
                    href={`mailto:${settings.salesEmail || settings.contactEmail}`}
                    className="text-xs font-mono text-[#0B3D3B] hover:text-[#FF5A36] font-semibold transition-colors inline-flex items-center gap-1.5 pt-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{settings.salesEmail || settings.contactEmail}</span>
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <span className="font-bold text-xs text-[#0B3D3B] block">Custom OEM &amp; Private Label</span>
                  <p className="text-xs text-slate-600">Custom brand logos, embroidery, printing, blister packing, header cards, and hangtags.</p>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="text-xs font-mono text-[#0B3D3B] hover:text-[#FF5A36] font-semibold transition-colors inline-flex items-center gap-1.5 pt-1"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{settings.contactEmail}</span>
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <span className="font-bold text-xs text-[#0B3D3B] block">Samples &amp; Material Swatches</span>
                  <p className="text-xs text-slate-600">Material swatches and sample products dispatched for buyer evaluation and sizing approval.</p>
                  <a
                    href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
                    className="text-xs font-mono text-[#0B3D3B] hover:text-[#FF5A36] font-semibold transition-colors inline-flex items-center gap-1.5 pt-1"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{settings.contactPhone}</span>
                  </a>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <span className="font-bold text-xs text-[#0B3D3B] block">Management &amp; Partnerships</span>
                  <p className="text-xs text-slate-600">Direct management correspondence and long-term partnership inquiries.</p>
                  <a
                    href={`mailto:${settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com'}`}
                    className="text-xs font-mono text-[#0B3D3B] hover:text-[#FF5A36] font-semibold transition-colors inline-flex items-center gap-1.5 pt-1 break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>{settings.companyPersonalEmail || 'safetylineindustriesofficial@gmail.com'}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Factory Location Map */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-[#FF5A36]" />
                  <div>
                    <span className="block text-xs font-mono text-[#0B3D3B] font-bold uppercase tracking-wider">
                      Factory Location
                    </span>
                    <span className="block text-[11px] font-mono text-slate-500">
                      Sialkot, Punjab, Pakistan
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
              <div className="w-full h-80 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <iframe
                  title="Safety Line Factory Location"
                  src={settings.googleMapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-200 bg-white py-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm font-mono text-slate-600">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#FF5A36]" />
            <span><span className="text-[#EA2227] font-bold">Safety</span> <span className="text-black font-bold">Line</span> · Sialkot, Pakistan</span>
          </div>
          <div className="flex items-center space-x-5 uppercase font-bold">
            <Link to="/" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">Home</Link>
            <Link to="/gearwear" className="hover:text-[#FF5A36] transition-colors cursor-pointer">Gearwear</Link>
            <Link to="/accessories" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">Accessories</Link>
            <Link to="/blog" className="hover:text-[#FF5A36] transition-colors cursor-pointer">Guides</Link>
            <Link to="/about" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">About Us</Link>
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
