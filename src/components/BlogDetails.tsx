import React, { useMemo } from 'react';
import { Clock, Calendar, Share2, ArrowLeft, ArrowRight, Check, Twitter, Linkedin, MessageCircle, Link2, BookOpen } from 'lucide-react';
import { Link } from '../lib/router';
import { articles } from '../data/articles';
import { CANONICAL_ORIGIN, getBreadcrumbSchema, getOrganizationSchema, toAbsoluteUrl } from '../lib/seoSchemas';
import SEO from './SEO';

interface BlogDetailsProps {
  slug: string;
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0B3D3B]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (href.startsWith('/')) {
        return (
          <Link
            key={idx}
            to={href}
            className="text-[#FF5A36] hover:text-[#0B3D3B] font-semibold underline underline-offset-2 transition-colors"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FF5A36] hover:text-[#0B3D3B] font-semibold underline underline-offset-2 transition-colors"
        >
          {label}
        </a>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function renderArticleBlocks(content: string): React.ReactNode {
  const blocks = content.trim().split(/\n\s*\n/);

  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed === '---') {
      return <hr key={idx} className="my-6 border-slate-200" />;
    }

    if (trimmed.startsWith('## ')) {
      return (
        <h2
          key={idx}
          className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B3D3B] pt-5 pb-1.5 border-b border-slate-100"
        >
          {trimmed.slice(3)}
        </h2>
      );
    }

    if (trimmed.startsWith('### ')) {
      return (
        <h3
          key={idx}
          className="font-display text-lg sm:text-xl font-bold text-[#0B3D3B] pt-3 pb-1"
        >
          {trimmed.slice(4)}
        </h3>
      );
    }

    if (trimmed.startsWith('```')) {
      const code = trimmed.replace(/^```[a-zA-Z0-9]*\n?/, '').replace(/```$/, '').trim();
      return (
        <pre key={idx} className="bg-[#0B3D3B] text-[#D9F0EC] font-mono text-xs p-4 rounded-xl overflow-x-auto">
          {code}
        </pre>
      );
    }

    const lines = trimmed.split('\n').map(l => l.trim());
    if (lines.length >= 2 && lines[0].startsWith('|') && lines[1].startsWith('|') && /^\|[\s:|-]+\|?$/.test(lines[1])) {
      const parseCells = (row: string) =>
        row
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map(cell => cell.trim());

      const headers = parseCells(lines[0]);
      const rows = lines.slice(2).filter(l => l.startsWith('|')).map(parseCells);

      return (
        <div key={idx} className="overflow-x-auto rounded-xl border border-slate-200 my-4">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0B3D3B] text-white">
                {headers.map((header, hIdx) => (
                  <th key={hIdx} className="py-2.5 px-3.5 font-mono font-bold uppercase tracking-wider text-[11px]">
                    {renderInlineMarkdown(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {rows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#FAFCFB]' : 'bg-white'}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="py-2.5 px-3.5 text-slate-700 align-top">
                      {renderInlineMarkdown(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    if (lines.every(l => l.startsWith('* ') || l.startsWith('- '))) {
      return (
        <ul key={idx} className="space-y-2 list-disc pl-5 text-slate-600">
          {lines.map((l, i) => (
            <li key={i}>{renderInlineMarkdown(l.replace(/^[-*]\s+/, ''))}</li>
          ))}
        </ul>
      );
    }

    if (lines.every(l => /^\d+\.\s+/.test(l))) {
      return (
        <ol key={idx} className="space-y-2 list-decimal pl-5 text-slate-600">
          {lines.map((l, i) => (
            <li key={i}>{renderInlineMarkdown(l.replace(/^\d+\.\s+/, ''))}</li>
          ))}
        </ol>
      );
    }

    return <p key={idx}>{renderInlineMarkdown(trimmed)}</p>;
  });
}

export default function BlogDetails({ slug }: BlogDetailsProps) {
  const [copied, setCopied] = React.useState(false);

  const article = useMemo(() => {
    return articles.find(a => a.slug === slug);
  }, [slug]);

  const isAccessoriesGuide = useMemo(() => {
    if (!article) return false;
    return (
      article.slug.includes('gymwear') ||
      article.slug.includes('apparel') ||
      article.slug.includes('t-shirt') ||
      article.slug.includes('hoodie') ||
      article.slug.includes('tracksuit') ||
      article.tags.some(t =>
        ['gymwear', 'fitness clothing', 't-shirts', 'hoodies', 'tracksuits', 'apparel materials'].some(k =>
          t.toLowerCase().includes(k)
        )
      )
    );
  }, [article]);

  const categoryHubPath = isAccessoriesGuide ? '/accessories' : '/gearwear';
  const categoryHubLabel = isAccessoriesGuide ? 'Accessories' : 'Gearwear';

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const sameCategory = articles.filter(a => a.id !== article.id && a.category === article.category);
    const otherArticles = articles.filter(a => a.id !== article.id && a.category !== article.category);
    return [...sameCategory, ...otherArticles].slice(0, 2);
  }, [article]);

  if (!article) {
    return (
      <div className="min-h-screen bg-[#FAFCFB] flex flex-col items-center justify-center pt-28 px-4 text-center">
        <SEO
          title="Article Not Found | Safety Line"
          description="The requested Safety Line buyer guide or manufacturing article could not be located."
          noindex={true}
        />
        <h1 className="font-display text-2xl font-bold text-[#0B3D3B]">Article Not Found</h1>
        <p className="text-slate-500 font-normal text-sm max-w-sm mt-2">
          The requested buyer guide or manufacturing publication could not be located.
        </p>
        <Link
          to="/blog"
          className="mt-6 bg-[#0B3D3B] hover:bg-[#072725] text-white px-6 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Browse All Guides</span>
        </Link>
      </div>
    );
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const articleUrl = `${CANONICAL_ORIGIN}/blog/${article.slug}`;
  const articleSchemas = [
    getOrganizationSchema(),
    getBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Guides & Insights', path: '/blog' },
      { name: article.title, path: `/blog/${article.slug}` },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.metaDescription || article.excerpt,
      image: [toAbsoluteUrl(article.coverImage)],
      datePublished: `${article.publishedIso}T08:00:00+05:00`,
      dateModified: `${article.publishedIso}T08:00:00+05:00`,
      inLanguage: 'en',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
      author: {
        '@type': 'Organization',
        name: article.author.name,
        url: CANONICAL_ORIGIN,
      },
      publisher: {
        '@id': `${CANONICAL_ORIGIN}/#organization`,
      },
    },
  ];

  const shareUrl = typeof window !== 'undefined' ? window.location.href : articleUrl;

  return (
    <div id="blog-details-page" className="bg-[#FAFCFB] min-h-screen pt-20 pb-24 font-sans text-[#1A1A1A]">
      {/* Category-Specific Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B3D3B] text-white py-3.5 px-4 sm:px-8 border-b border-white/10 shadow-lg shadow-[#0B3D3B]/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center space-x-3 group">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center font-display font-black text-sm ${
                !isAccessoriesGuide ? 'bg-[#FF5A36] text-white' : 'bg-[#D9F0EC] text-[#0B3D3B]'
              }`}
            >
              {!isAccessoriesGuide ? 'G' : 'A'}
            </div>
            <div>
              <div className="flex items-baseline space-x-1.5">
                <span className="font-display font-extrabold text-sm uppercase">
                  <span className="text-[#EA2227]">SAFETY</span> <span className="text-white">LINE</span>
                </span>
                <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-white/10 text-white font-bold">
                  {categoryHubLabel}
                </span>
              </div>
            </div>
          </Link>

          <nav aria-label="Article navigation" className="flex items-center space-x-2 sm:space-x-3">
            <Link
              to="/"
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase tracking-wider transition-colors"
            >
              Portal
            </Link>
            <Link
              to="/blog"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>All Guides</span>
            </Link>
            <Link
              to={categoryHubPath}
              className={`px-3.5 py-1.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 ${
                !isAccessoriesGuide
                  ? 'bg-[#FF5A36] text-white hover:bg-[#e44e2b]'
                  : 'bg-[#D9F0EC] text-[#0B3D3B] hover:bg-white'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{categoryHubLabel} Hub</span>
            </Link>
          </nav>
        </div>
      </header>

      <SEO
        title={article.metaTitle || `${article.title} | Safety Line`}
        description={article.metaDescription || article.excerpt}
        image={article.coverImage}
        type="article"
        keywords={article.tags.join(', ')}
        schema={articleSchemas}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-8">
        {/* Navigation Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
          <Link to="/" className="hover:text-[#0B3D3B] transition-colors">
            Portal
          </Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-[#0B3D3B] transition-colors">
            Guides &amp; Insights
          </Link>
          <span>/</span>
          <Link to={categoryHubPath} className="hover:text-[#0B3D3B] transition-colors">
            {categoryHubLabel}
          </Link>
          <span>/</span>
          <span className="text-[#0B3D3B] font-bold truncate max-w-xs">{article.category}</span>
        </nav>

        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center space-x-2 text-xs font-mono font-bold tracking-wider text-slate-500 hover:text-[#0B3D3B] uppercase transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Manufacturing Guides</span>
        </Link>

        {/* Article Header */}
        <header className="space-y-5">
          <div className="inline-block px-3 py-1 rounded-md bg-[#D9F0EC] text-[#0B3D3B] text-xs font-mono font-bold tracking-wider uppercase">
            {article.category}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B3D3B] tracking-tight leading-tight">
            {article.title}
          </h1>

          {/* Author Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-200">
            <div className="flex items-center space-x-3">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                loading="lazy"
                decoding="async"
                className="w-10 h-10 rounded-full object-contain bg-[#0B3D3B] p-1 border border-slate-200"
              />
              <div>
                <span className="block text-sm font-bold text-[#0B3D3B]">{article.author.name}</span>
                <span className="block text-xs text-slate-500 font-normal">{article.author.role}</span>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-xs text-slate-500 font-mono">
              <div className="flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <time dateTime={article.publishedIso}>{article.publishedAt}</time>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{article.readTime}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-xs border border-slate-200 bg-slate-100">
          <img
            src={article.coverImage}
            alt={article.title}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body */}
        <article className="bg-white p-7 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-7">
          <p className="text-base sm:text-lg font-normal text-slate-800 leading-relaxed italic border-l-4 border-[#FF5A36] pl-4 bg-[#FAFCFB] py-3 rounded-r-lg">
            {article.excerpt}
          </p>

          <div className="prose prose-slate max-w-none space-y-5 text-slate-700 font-normal text-sm sm:text-base leading-relaxed">
            {renderArticleBlocks(article.content)}
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-slate-100 space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block font-semibold">
              Topics &amp; Product Keywords
            </span>
            <div className="flex flex-wrap gap-2">
              {article.tags.map(tag => (
                <span
                  key={tag}
                  className="bg-[#D9F0EC] text-[#0B3D3B] text-xs px-2.5 py-1 rounded-md font-mono font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Social Share Bar */}
          <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-bold text-[#0B3D3B] uppercase tracking-wider flex items-center gap-2">
              <Share2 className="w-4 h-4 text-[#FF5A36]" />
              Share Guide
            </span>

            <div className="flex items-center space-x-2">
              {/* WhatsApp Share */}
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${article.title} - ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="p-2 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-colors"
                title="Share on WhatsApp"
                aria-label="Share on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              {/* Twitter / X Share */}
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-[#0B3D3B] hover:text-white transition-colors"
                title="Share on X"
                aria-label="Share on X"
              >
                <Twitter className="w-4 h-4" />
              </a>

              {/* LinkedIn Share */}
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-700 hover:text-white transition-colors"
                title="Share on LinkedIn"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              {/* Copy URL */}
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0B3D3B] text-xs font-mono font-semibold transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Link2 className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        </article>

        {/* Related Articles Section */}
        {relatedArticles.length > 0 && (
          <section className="space-y-4 pt-4">
            <h2 className="font-display text-xl font-bold text-[#0B3D3B]">
              Related Buyer &amp; Material Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedArticles.map(rel => (
                <Link
                  key={rel.id}
                  to={`/blog/${rel.slug}`}
                  className="group bg-white p-5 rounded-2xl border border-slate-200 hover:border-[#FF5A36] shadow-xs hover:shadow-sm transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase font-bold text-[#FF5A36] block">
                      {rel.category}
                    </span>
                    <h3 className="font-display font-bold text-sm text-[#0B3D3B] group-hover:text-[#FF5A36] transition-colors leading-snug">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-normal line-clamp-2">
                      {rel.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-2 border-t border-slate-100">
                    <span>{rel.readTime}</span>
                    <span className="text-[#0B3D3B] font-bold uppercase tracking-wider group-hover:text-[#FF5A36] inline-flex items-center gap-1">
                      Read <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
