import { useState, useMemo } from 'react';
import { Search, BookOpen, Clock, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from '../lib/router';
import { articles } from '../data/articles';
import { CANONICAL_ORIGIN, getBreadcrumbSchema, getOrganizationSchema } from '../lib/seoSchemas';
import SEO from './SEO';
import brandLogo from '../assets/images/safetyline_landing.png';

export default function BlogList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const cats = new Set<string>();
    articles.forEach((a) => cats.add(a.category));
    return ['All', ...Array.from(cats)];
  }, []);

  const filteredArticles = useMemo(() => {
    return articles.filter((a) => {
      const matchCat = selectedCategory === 'All' || a.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        q === '' ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  const blogSchemas = [
    getOrganizationSchema(),
    getBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Product Guides & Manufacturing Blog', path: '/blog' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Safety Line Product Guides & Manufacturing Insights',
      description:
        'Buying guides and care notes covering industrial workwear, protective work gloves, cycling gloves, golf gloves, gymwear, apparel materials, and Sialkot manufacturing processes.',
      url: `${CANONICAL_ORIGIN}/blog`,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: articles.length,
        itemListElement: articles.map((art, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: art.title,
          url: `${CANONICAL_ORIGIN}/blog/${art.slug}`,
        })),
      },
    },
  ];

  return (
    <div id="blog-list-page" className="bg-[#FAFCFB] min-h-screen pt-20 pb-12 font-sans text-[#1A1A1A]">
      <SEO
        title="Buyer Guides & Manufacturing Insights | Safety Line"
        description="Read manufacturing and buyer guides covering industrial workwear, protective work gloves, cycling gloves, golf gloves, gymwear, apparel materials, and garment care."
        keywords="industrial workwear manufacturer, protective work gloves, cycling gloves manufacturer, golf gloves manufacturer, gymwear manufacturer, apparel materials, Safety Line"
        schema={blogSchemas}
      />

      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B3D3B] text-white py-3 px-4 sm:px-8 border-b border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="inline-flex items-center space-x-2.5 bg-white/95 px-2.5 py-1 rounded-xl shadow-xs border border-white/80 group transition-transform duration-200 hover:scale-105">
            <img
              src={brandLogo}
              alt="Safety Line"
              className="h-7 sm:h-8 w-auto object-contain"
            />
            <span className="font-display font-black text-sm tracking-[0.16em] uppercase leading-none whitespace-nowrap">
              <span className="text-[#EA2227]">SAFETY</span> <span className="text-black">LINE</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="flex items-center space-x-2 sm:space-x-3 text-xs font-mono uppercase tracking-wider">
            <Link to="/gearwear" className="px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-white/90 hover:text-white transition-colors duration-200">
              Gearwear
            </Link>
            <Link to="/accessories" className="px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-white/90 hover:text-white transition-colors duration-200">
              Accessories
            </Link>
            <Link to="/about" className="hidden sm:inline-block px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-white/90 hover:text-white transition-colors duration-200">
              About
            </Link>
            <Link to="/contact" className="px-3.5 py-1.5 rounded-lg bg-[#FF5A36] hover:bg-[#e44e2b] text-white font-bold transition-colors duration-200">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 pt-2">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#FF5A36] font-bold">
            Buyer Guides
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0B3D3B] tracking-tight">
            Material Guides &amp; Manufacturing Insights
          </h1>
          <p className="text-slate-600 font-normal text-base sm:text-lg leading-relaxed">
            Practical sourcing guides on industrial workwear, protective work gloves, cycling and golf gloves, gymwear fabrics, production processes, and product care.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
            <input
              id="article-search-input"
              type="text"
              placeholder="Search guides and topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAFCFB] border border-slate-200 focus:border-[#0B3D3B] rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#1A1A1A] placeholder:text-slate-400 outline-none transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wider transition-colors duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0B3D3B] text-white'
                    : 'bg-[#FAFCFB] text-slate-600 hover:bg-slate-100 hover:text-[#0B3D3B] border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Article */}
        {filteredArticles.length > 0 && selectedCategory === 'All' && searchQuery === '' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <Link
              to={`/blog/${filteredArticles[0].slug}`}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#0B3D3B]/40 shadow-xs hover:shadow-md transition-all duration-200 grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto relative overflow-hidden bg-slate-100">
                <img
                  src={filteredArticles[0].coverImage}
                  alt={filteredArticles[0].title}
                  fetchPriority="high"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                />
              </div>
              <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-xs text-slate-500 font-mono">
                    <span className="text-[#FF5A36] font-bold uppercase">{filteredArticles[0].category}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {filteredArticles[0].readTime}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B3D3B] group-hover:text-[#FF5A36] transition-colors leading-tight">
                    {filteredArticles[0].title}
                  </h2>
                  <p className="text-slate-600 font-normal text-sm leading-relaxed line-clamp-3">
                    {filteredArticles[0].excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={filteredArticles[0].author.avatar}
                      alt={filteredArticles[0].author.name}
                      className="w-8 h-8 rounded-full object-contain bg-white p-0.5 border border-slate-200"
                    />
                    <div>
                      <span className="block text-xs font-bold text-[#0B3D3B]">{filteredArticles[0].author.name}</span>
                      <span className="block text-[10px] text-slate-400 font-mono">{filteredArticles[0].publishedAt}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 text-xs font-bold text-[#FF5A36] uppercase tracking-wider group-hover:translate-x-0.5 transition-transform">
                    <span>Read Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((art, idx) => (
              <motion.article
                key={art.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.25 }}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#0B3D3B]/40 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <Link to={`/blog/${art.slug}`} className="flex flex-col justify-between h-full">
                  <div>
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img
                        src={art.coverImage}
                        alt={art.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                        loading="lazy"
                      />
                    </div>

                    <div className="p-6 space-y-2.5">
                      <div className="flex items-center space-x-2 text-[11px] text-slate-400 font-mono">
                        <span className="text-[#FF5A36] font-bold uppercase">{art.category}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {art.publishedAt}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {art.readTime}
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-[#0B3D3B] group-hover:text-[#FF5A36] transition-colors line-clamp-2 leading-snug">
                        {art.title}
                      </h3>

                      <p className="text-slate-600 font-normal text-xs leading-relaxed line-clamp-3">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-3 border-t border-slate-100 mt-2 flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <img
                        src={art.author.avatar}
                        alt={art.author.name}
                        className="w-7 h-7 rounded-full object-contain bg-white p-0.5 border border-slate-200"
                      />
                      <span className="text-xs text-slate-700 font-medium">{art.author.name}</span>
                    </div>

                    <span className="text-[11px] font-bold text-[#FF5A36] uppercase tracking-wider inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 space-y-4">
            <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="font-display text-lg font-bold text-[#0B3D3B]">No guides matched your search</h3>
            <p className="text-slate-500 font-normal text-sm max-w-sm mx-auto">
              Try searching with different terms or selecting another category.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="bg-[#0B3D3B] hover:bg-[#072725] text-white px-5 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Wholesale & OEM Inquiry CTA */}
        <div className="bg-[#0B3D3B] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left max-w-xl">
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#D9F0EC] font-bold">
              Direct Manufacturing
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Need Custom Samples or Specifications?
            </h2>
            <p className="text-white/80 font-normal text-xs sm:text-sm leading-relaxed">
              Reach out to our team in Sialkot for OEM production, private labeling, or material sample requests.
            </p>
          </div>

          <Link
            to="/contact"
            className="shrink-0 bg-[#FF5A36] hover:bg-[#e44e2b] text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl inline-flex items-center gap-2 transition-colors duration-200 cursor-pointer"
          >
            <span>Contact Our Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
