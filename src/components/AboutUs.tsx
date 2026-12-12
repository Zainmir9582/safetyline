import {
  Building2,
  ShieldCheck,
  ArrowRight,
  PhoneCall,
  Mail,
  Truck,
  Scissors,
  Users,
  Settings as SettingsIcon,
  Tag,
} from 'lucide-react';
import { Settings } from '../types';
import { Link } from '../lib/router';
import { CANONICAL_ORIGIN, getBreadcrumbSchema, getOrganizationSchema } from '../lib/seoSchemas';
import SEO from './SEO';
import ownerImg from '../assets/images/mujassam_face.png';
import factoryImg from '../assets/images/factory.jpeg';

interface AboutUsProps {
  settings: Settings;
}

export default function AboutUs({ settings }: AboutUsProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const keyHighlights = [
    {
      icon: <Building2 className="w-5 h-5 text-[#FF5A36]" />,
      title: 'Family-Owned Since 2008',
      desc: 'Over 18 years of continuous manufacturing dedication and customer-first service.',
    },
    {
      icon: <Users className="w-5 h-5 text-[#FF5A36]" />,
      title: '90 Full-Time Craftsmen',
      desc: 'Experienced artisans specializing in precision leathercraft, cutting, and stitching.',
    },
    {
      icon: <SettingsIcon className="w-5 h-5 text-[#FF5A36]" />,
      title: '70 Stitching Machines',
      desc: 'Dedicated in-house production lines operating at our facility in Sialkot, Pakistan.',
    },
    {
      icon: <Scissors className="w-5 h-5 text-[#FF5A36]" />,
      title: 'Press-Cutting Precision',
      desc: 'Accurate press cutting systems for consistent sizing and ergonomic fit across every order.',
    },
    {
      icon: <Tag className="w-5 h-5 text-[#FF5A36]" />,
      title: 'Custom OEM & Private Labeling',
      desc: 'Custom logos, embroidery, printing, blister packing, header cards, and hangtags.',
    },
    {
      icon: <Truck className="w-5 h-5 text-[#FF5A36]" />,
      title: 'Timely Global Deliveries',
      desc: 'Competitive factory pricing, consistent workmanship, and reliable international shipping.',
    },
  ];

  return (
    <div id="about-us-container" className="bg-[#FAFCFB] min-h-screen pt-18 pb-12 font-sans text-[#1A1A1A]">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B3D3B] text-white py-3.5 px-4 sm:px-8 border-b border-white/10 shadow-sm print:hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center cursor-pointer">
            <span className="inline-flex items-center gap-1.5 font-display font-black text-sm uppercase tracking-wider leading-none">
              <span className="text-[#EA2227]">SAFETY</span> <span className="text-black [text-shadow:0_0_1px_rgba(255,255,255,0.45)]">LINE</span>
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
              className="hover:text-[#FF5A36] text-white/90 px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer hidden sm:inline"
            >
              Gearwear
            </Link>
            <Link
              to="/accessories"
              className="hover:text-[#D9F0EC] text-white/90 px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer hidden sm:inline"
            >
              Accessories
            </Link>
            <Link
              to="/blog"
              className="hover:text-[#D9F0EC] text-white/90 px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors duration-200 cursor-pointer hidden md:inline"
            >
              Guides
            </Link>
            <Link
              to="/contact"
              className="bg-[#FF5A36] hover:bg-[#e44e2b] text-white px-3.5 py-1.5 rounded-lg font-bold transition-colors duration-200 cursor-pointer"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <SEO
        title="About Safety Line | Workwear & Sports Gloves Manufacturer"
        description="Family-owned since 2008 in Sialkot, Safety Line employs 90 craftsmen and 70 stitching machines manufacturing industrial workwear, protective gloves, and sportswear for USA, UK, and Europe."
        keywords="industrial workwear manufacturer, protective work gloves, sports gloves manufacturer, Sialkot leathercraft OEM, Safety Line company profile"
        schema={[
          getOrganizationSchema(),
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About Safety Line',
            url: `${CANONICAL_ORIGIN}/about`,
            inLanguage: 'en',
          },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 pt-4">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs font-mono text-slate-500 print:hidden">
          <Link to="/" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#0B3D3B] font-bold">About Us</span>
        </nav>

        {/* Hero Title Section */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF5A36] font-bold">
            Manufacturing &amp; Exporting Since 2008
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0B3D3B] tracking-tight">
            Company Profile
          </h1>
          <p className="text-slate-600 font-normal text-base sm:text-lg leading-relaxed">
            International manufacturers and exporters of protective safety gloves, sports gearwear, and custom garments from Sialkot, Pakistan.
          </p>
        </div>

        {/* Highlights Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center space-y-1">
            <span className="block text-3xl font-extrabold text-[#0B3D3B] font-display">2008</span>
            <span className="text-[11px] text-slate-500 font-mono uppercase font-bold tracking-wider">Established</span>
            <p className="text-[11px] text-slate-600 font-normal">Family-Owned Heritage</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center space-y-1">
            <span className="block text-3xl font-extrabold text-[#FF5A36] font-display">90</span>
            <span className="text-[11px] text-slate-500 font-mono uppercase font-bold tracking-wider">Craftsmen</span>
            <p className="text-[11px] text-slate-600 font-normal">Full-Time Specialists</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center space-y-1">
            <span className="block text-3xl font-extrabold text-[#0B3D3B] font-display">70</span>
            <span className="text-[11px] text-slate-500 font-mono uppercase font-bold tracking-wider">Machines</span>
            <p className="text-[11px] text-slate-600 font-normal">In-House Stitching Units</p>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-center space-y-1">
            <span className="block text-3xl font-extrabold text-[#0B3D3B] font-display">Press-Cut</span>
            <span className="text-[11px] text-slate-500 font-mono uppercase font-bold tracking-wider">Precision</span>
            <p className="text-[11px] text-slate-600 font-normal">Consistent Sizing &amp; Fit</p>
          </div>
        </div>

        {/* Complete Company Profile Document */}
        <main id="company-profile-main" className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden divide-y divide-slate-100">
          {/* Header Banner */}
          <div className="bg-[#0B3D3B] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#D9F0EC] font-bold flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 font-black tracking-wider">
                  <span className="text-[#EA2227]">SAFETY</span> <span className="text-black [text-shadow:0_0_1px_rgba(255,255,255,0.45)]">LINE</span>
                </span>
                <span>· Sialkot, Pakistan</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Direct Manufacturing &amp; Global Export
              </h2>
              <p className="text-[#D9F0EC]/90 text-xs sm:text-sm font-normal leading-relaxed">
                Dedicated production facilities in Pakistan serving international buyers, private-label brands, and wholesale distributors.
              </p>
            </div>

            <Link
              to="/contact"
              className="shrink-0 bg-[#FF5A36] hover:bg-[#e44e2b] text-white text-xs font-mono font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition-colors duration-200 cursor-pointer inline-flex items-center gap-2 print:hidden"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Section 1: Introduction */}
          <section className="p-5 sm:p-7 space-y-3">
            <div className="flex items-center space-x-3">
              <span className="w-8 h-8 rounded-lg bg-[#D9F0EC] text-[#0B3D3B] flex items-center justify-center font-mono font-bold text-xs">
                01
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B3D3B]">
                Introduction
              </h3>
            </div>
            <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-normal pl-0 sm:pl-11">
              We here at <span className="text-[#EA2227] font-semibold">Safety</span> <span className="text-black font-semibold">Line</span> are pleased to introduce ourselves as one of the leading international manufacturers and exporters of safety protective gloves of all types and garments. As a family-owned business since 2008, we have been committed to providing dependable workmanship to our customers, employing experienced craftsmen who excel in leathercraft and technical stitching.
            </p>
          </section>

          {/* Section 2: Meeting Our Challenge */}
          <section className="p-5 sm:p-7 space-y-3 bg-slate-50/60">
            <div className="flex items-center space-x-3">
              <span className="w-8 h-8 rounded-lg bg-[#D9F0EC] text-[#0B3D3B] flex items-center justify-center font-mono font-bold text-xs">
                02
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B3D3B]">
                Meeting Our Challenge
              </h3>
            </div>
            <div className="space-y-3 text-slate-700 text-base sm:text-lg leading-relaxed font-normal pl-0 sm:pl-11">
              <p>
                Quality products, reliable service, and customer satisfaction are our first priority. Our commitment to quality enables us to ship orders and make deliveries on schedule. Our products are constructed from carefully selected materials and assembled by experienced leather workers to meet demands for performance, comfort, and value across a wide variety of styles and colors.
              </p>
              <p>
                We customize products in our manufacturing facilities for specific market requirements. Private labeling, custom logo printing, and embroidery are available at competitive factory pricing.
              </p>
            </div>
          </section>

          {/* Section 3: Your Own Designs & Brand Name */}
          <section className="p-5 sm:p-7 space-y-3">
            <div className="flex items-center space-x-3">
              <span className="w-8 h-8 rounded-lg bg-[#D9F0EC] text-[#0B3D3B] flex items-center justify-center font-mono font-bold text-xs">
                03
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B3D3B]">
                Your Own Designs &amp; Brand Name
              </h3>
            </div>
            <div className="space-y-3 text-slate-700 text-base sm:text-lg leading-relaxed font-normal pl-0 sm:pl-11">
              <p>
                We serve an international client base with full private-label support, including custom logo printing and embroidery, because we understand that brands rely on their own trademarked artwork and product identity.
              </p>
              <p>
                We manufacture to your specifications across <strong className="text-[#0B3D3B] font-bold">brand names, logos, blister packing, header cards, and hangtags.</strong>
              </p>
            </div>
          </section>

          {/* Section 4: Our Production Unit */}
          <section className="p-5 sm:p-7 space-y-3 bg-slate-50/60">
            <div className="flex items-center space-x-3">
              <span className="w-8 h-8 rounded-lg bg-[#D9F0EC] text-[#0B3D3B] flex items-center justify-center font-mono font-bold text-xs">
                04
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B3D3B]">
                Our Production Unit
              </h3>
            </div>
            <div className="space-y-3 text-slate-700 text-base sm:text-lg leading-relaxed font-normal pl-0 sm:pl-11">
              <p>
                In our facility in Pakistan, our company employs <strong className="text-[#0B3D3B] font-bold">ninety (90) experienced craftsmen</strong> working full-time. We operate <strong className="text-[#0B3D3B] font-bold">70 stitching machines</strong> alongside a broad inventory of protective fabrics and leather materials, supported by a modern press-cutting system for consistent fit across every unit.
              </p>
              <p>
                We also maintain partner facilities for larger custom production runs. For buyers who do not require private labeling, we offer a full range of standard in-house designs ready for evaluation and approval.
              </p>
            </div>
          </section>

          {/* Section 5: Closing Note */}
          <section className="p-5 sm:p-7 bg-white">
            <div className="p-6 rounded-2xl bg-[#FAFCFB] border border-slate-200 space-y-4">
              <p className="text-slate-700 text-base leading-relaxed font-normal">
                Thank you for reviewing our company profile. We welcome your inquiries for samples, custom production, or bulk wholesale orders and look forward to supporting your buying needs.
              </p>
              <div className="pt-3 flex items-center justify-between flex-wrap gap-4 border-t border-slate-200">
                <div className="space-y-0.5">
                  <span className="font-display font-bold text-base text-[#0B3D3B] block">
                    Muhammad Mujassam Maqsood
                  </span>
                  <span className="text-xs text-slate-500 font-mono block">
                    Owner &amp; Managing Director · <span className="text-[#EA2227] font-bold">Safety</span> <span className="text-black font-bold">Line</span>
                  </span>
                </div>
                <button
                  onClick={() => scrollToSection('owner-leadership')}
                  className="text-xs font-mono font-bold text-[#FF5A36] hover:text-[#0B3D3B] transition-colors cursor-pointer"
                >
                  Leadership Contact &rarr;
                </button>
              </div>
            </div>
          </section>
        </main>

        {/* Owner & Leadership Card */}
        <section id="owner-leadership" className="max-w-3xl mx-auto w-full">
          <div className="rounded-3xl bg-[#0B3D3B] text-white p-8 sm:p-10 border border-white/10 text-center flex flex-col items-center space-y-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#D9F0EC] font-bold">
              Leadership · Est. 2008
            </p>

            <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden bg-[#072422] border-2 border-white/25 shadow-lg">
              <img
                src={ownerImg}
                alt="Muhammad Mujassam Maqsood — Owner of Safety Line"
                className="w-full h-full object-cover object-center"
                loading="eager"
                decoding="async"
              />
            </div>

            <div className="space-y-1.5 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Muhammad Mujassam Maqsood
              </h2>
              <p className="text-xs sm:text-sm font-mono text-[#FF5A36] font-bold uppercase tracking-wider">
                Owner &amp; Managing Director
              </p>
              <p className="text-xs font-mono text-[#D9F0EC]/80">
                <span className="inline-flex items-center gap-1 font-bold mr-1">
                  <span className="text-[#EA2227]">Safety</span> <span className="text-black [text-shadow:0_0_1px_rgba(255,255,255,0.45)]">Line</span>
                </span>
                Industries · Sialkot, Punjab, Pakistan
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hello%20Mr.%20Muhammad%20Mujassam%20Maqsood,%20I%20am%20reaching%20out%20regarding%20Safety%20Line%20manufacturing%20and%20orders.`}
                target="_blank"
                referrerPolicy="no-referrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-mono font-bold transition-colors duration-200 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>WhatsApp ({settings.contactPhone})</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-bold transition-colors duration-200 border border-white/15 cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5 text-[#D9F0EC]" />
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Core Capabilities Grid */}
        <section className="space-y-6">
          <div className="text-center space-y-1">
            <span className="text-[11px] font-mono uppercase text-[#FF5A36] font-bold tracking-wider">
              Manufacturing Focus
            </span>
            <h3 className="font-display text-2xl font-extrabold text-[#0B3D3B]">
              Infrastructure &amp; Capabilities
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keyHighlights.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
                <div className="p-2.5 bg-[#D9F0EC] rounded-xl inline-block">
                  {item.icon}
                </div>
                <h4 className="font-display font-bold text-base text-[#0B3D3B]">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Factory Photo Card */}
        <div className="rounded-3xl overflow-hidden shadow-md relative border border-slate-200 bg-slate-900 group">
          <div className="aspect-[21/9] sm:aspect-[24/9] w-full">
            <img
              src={factoryImg}
              alt="Safety Line Manufacturing Facility and Showroom, Sialkot, Pakistan"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#D9F0EC] block font-bold">
              Manufacturing Facility
            </span>
            <span className="text-sm sm:text-base font-semibold">
              <span className="inline-flex items-center gap-1 font-bold text-xs sm:text-sm mr-1">
                <span className="text-[#EA2227]">Safety</span> <span className="text-black [text-shadow:0_0_1px_rgba(255,255,255,0.45)]">Line</span>
              </span>
              Industrial Complex, Sialkot, Pakistan
            </span>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-[#0B3D3B] text-white p-6 sm:p-9 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 print:hidden">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#D9F0EC] font-bold">
              Wholesale &amp; OEM Inquiries
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Ready to Discuss Your Order?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Share your specifications, sample requests, or private labeling details with our team.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=Hello%20Safety%20Line,%20I%20would%20like%20to%20inquire%20about%20manufacturing%20and%20wholesale%20orders.`}
              target="_blank"
              referrerPolicy="no-referrer"
              className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-mono font-bold text-xs px-5 py-3.5 rounded-xl transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <Link
              to="/contact"
              className="bg-[#FF5A36] hover:bg-[#e44e2b] text-white font-mono font-bold text-xs px-5 py-3.5 rounded-xl transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Form</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-200 bg-white py-6 px-4 sm:px-8 print:hidden">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm font-mono text-slate-600">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#FF5A36]" />
            <span><span className="text-[#EA2227] font-bold">Safety</span> <span className="text-black font-bold">Line</span> · Sialkot, Pakistan</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 uppercase font-bold">
            <Link to="/" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">Home</Link>
            <Link to="/gearwear" className="hover:text-[#FF5A36] transition-colors cursor-pointer">Gearwear</Link>
            <Link to="/accessories" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">Accessories</Link>
            <Link to="/blog" className="hover:text-[#FF5A36] transition-colors cursor-pointer">Guides</Link>
            <Link to="/contact" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
