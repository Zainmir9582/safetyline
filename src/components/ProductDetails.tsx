import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CornerDownLeft,
  ShieldCheck,
  AlertTriangle,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RotateCcw,
  X,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
} from 'lucide-react';
import { Link } from '../lib/router';
import { Product } from '../types';
import { settings } from '../data';
import { CANONICAL_ORIGIN, getBreadcrumbSchema, getOrganizationSchema, toAbsoluteUrl } from '../lib/seoSchemas';
import SEO from './SEO';
import SmoothImage from './SmoothImage';
import InquiryLoadingModal from './InquiryLoadingModal';

interface ProductDetailsProps {
  slug: string;
  products: Product[];
  onUpdateProduct?: (product: Product) => void;
}

export default function ProductDetails({ slug, products }: ProductDetailsProps) {
  const product = useMemo(() => {
    return products.find((p) => p.slug === slug);
  }, [products, slug]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && p.status === 'Active' && p.categoryId === product.categoryId)
      .slice(0, 4);
  }, [product, products]);

  // Gallery slider & smooth zoom states
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isFullscreenZoom, setIsFullscreenZoom] = useState(false);
  const [fullscreenScale, setFullscreenScale] = useState<number>(2);
  const [fullscreenZoomPos, setFullscreenZoomPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Initialize selected size when product loads
  useEffect(() => {
    if (product) {
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      setActiveIndex(0);
      setIsZoomed(false);
      setZoomPos({ x: 50, y: 50 });
    }
  }, [product]);

  // Handle ESC key to close fullscreen viewer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreenZoom) {
        setIsFullscreenZoom(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreenZoom]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      setZoomPos({ x, y });
    }
  };

  const handleStageTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const x = Math.max(0, Math.min(100, ((touch.clientX - rect.left) / rect.width) * 100));
        const y = Math.max(0, Math.min(100, ((touch.clientY - rect.top) / rect.height) * 100));
        setZoomPos({ x, y });
      }
    }
  };

  const handleFullscreenMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      setFullscreenZoomPos({ x, y });
    }
  };

  const handleFullscreenTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const x = Math.max(0, Math.min(100, ((touch.clientX - rect.left) / rect.width) * 100));
        const y = Math.max(0, Math.min(100, ((touch.clientY - rect.top) / rect.height) * 100));
        setFullscreenZoomPos({ x, y });
      }
    }
  };

  // All gallery images
  const images = useMemo(() => {
    if (!product) return [];
    const list = [...(product.galleryImages || [])];
    if (list.length === 0 || !list.includes(product.coverImage)) {
      list.unshift(product.coverImage);
    }
    return Array.from(new Set(list));
  }, [product]);

  // Gentle autoplay when multiple images exist
  useEffect(() => {
    if (!isAutoPlaying || images.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, images]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleThumbnailClick = (idx: number) => {
    setIsAutoPlaying(false);
    setActiveIndex(idx);
  };

  const productSchemas = useMemo(() => {
    if (!product) return undefined;
    const isGearwearProduct = product.categoryId === 'cat-gearwear';
    const parentSlug = isGearwearProduct ? 'gearwear' : 'accessories';
    const parentLabel = isGearwearProduct ? 'Gearwear' : 'Accessories';
    const productUrl = `${CANONICAL_ORIGIN}/product/${product.slug}`;

    const breadcrumbs = [
      { name: 'Home', path: '/' },
      { name: parentLabel, path: `/${parentSlug}` },
      ...(product.subcategory
        ? [
            {
              name: product.subcategory
                .replace(/-/g, ' ')
                .replace(/\b\w/g, (c) => c.toUpperCase()),
              path: `/${parentSlug}/${product.subcategory}`,
            },
          ]
        : []),
      { name: product.name, path: `/product/${product.slug}` },
    ];

    const productSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: images.map((img) => toAbsoluteUrl(img)),
      description: product.longDescription || product.shortDescription,
      sku: product.productCode,
      mpn: product.productCode,
      material: product.material,
      category: product.categoryName,
      url: productUrl,
      brand: {
        '@type': 'Brand',
        name: 'Safety Line',
      },
      manufacturer: {
        '@id': `${CANONICAL_ORIGIN}/#organization`,
      },
    };

    return [getOrganizationSchema(), getBreadcrumbSchema(breadcrumbs), productSchema];
  }, [product, images]);

  if (!product) {
    return (
      <div id="product-not-found" className="min-h-screen flex flex-col items-center justify-center bg-[#FAFCFB] text-center px-4 pt-32">
        <SEO
          title="Product Not Found"
          description="The requested Safety Line product page could not be located in our manufacturing catalogue."
          noindex={true}
        />
        <AlertTriangle className="w-14 h-14 text-[#FF5A36] mb-5" />
        <h1 className="font-display text-2xl font-bold text-[#0B3D3B]">Product Not Found</h1>
        <p className="text-slate-500 font-normal text-sm max-w-sm mt-2">
          The requested product could not be found in our catalogue.
        </p>
        <Link
          to="/"
          className="mt-6 bg-[#0B3D3B] hover:bg-[#072725] text-white px-6 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors duration-200 cursor-pointer"
        >
          Return Home
        </Link>
      </div>
    );
  }

  const whatsappInquiryUrl = `https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Hello Safety Line, I am interested in ${product.name} (Code: ${product.productCode}). Please share material details, minimum order quantity, and sample availability.`
  )}`;

  const isGearwear = product.categoryId === 'cat-gearwear';
  const parentCategorySlug = isGearwear ? 'gearwear' : 'accessories';
  const parentCategoryLabel = isGearwear ? 'Gearwear' : 'Accessories';

  return (
    <div id="product-details-root" className="bg-[#FAFCFB] min-h-screen pt-20 pb-24 font-sans text-[#1A1A1A]">
      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B3D3B] text-white py-3.5 px-4 sm:px-8 border-b border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center cursor-pointer">
            <span className="font-serif font-black text-sm uppercase tracking-wider">
              <span className="text-[#EA2227]">SAFETY</span> <span className="text-white">LINE</span>
            </span>
          </Link>

          <nav aria-label="Product navigation" className="flex items-center space-x-2 sm:space-x-3">
            <Link
              to="/"
              className="px-2.5 sm:px-3 py-1.5 rounded-lg hover:bg-white/10 text-white/90 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors duration-200 cursor-pointer"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="hidden sm:inline-block px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-white/90 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors duration-200 cursor-pointer"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="hidden sm:inline-block px-2.5 py-1.5 rounded-lg hover:bg-white/10 text-white/90 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors duration-200 cursor-pointer"
            >
              Contact
            </Link>
            <Link
              to={product.subcategory ? `/${parentCategorySlug}/${product.subcategory}` : `/${parentCategorySlug}`}
              className={`px-3 sm:px-3.5 py-1.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors duration-200 cursor-pointer inline-flex items-center gap-1.5 ${
                isGearwear ? 'bg-[#FF5A36] text-white hover:bg-[#e44e2b]' : 'bg-[#D9F0EC] text-[#0B3D3B] hover:bg-white'
              }`}
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
              <span>{parentCategoryLabel}</span>
            </Link>
          </nav>
        </div>
      </header>

      <SEO
        title={product.seoTitle || product.name}
        description={product.seoDescription || product.shortDescription}
        keywords={`${product.name}, ${product.productCode}, Safety Line, ${product.categoryName}, ${product.material}`}
        image={product.coverImage}
        type="product"
        schema={productSchemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 pt-8">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs font-mono text-slate-500">
            <Link to="/" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">
              Home
            </Link>
            <span>/</span>
            <Link to={`/${parentCategorySlug}`} className="hover:text-[#0B3D3B] transition-colors cursor-pointer font-semibold">
              {parentCategoryLabel}
            </Link>
            {product.subcategory && (
              <>
                <span>/</span>
                <Link
                  to={`/${parentCategorySlug}/${product.subcategory}`}
                  className="hover:text-[#0B3D3B] transition-colors cursor-pointer font-semibold capitalize"
                >
                  {product.subcategory.replace(/-/g, ' ')}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-[#0B3D3B] font-bold truncate max-w-xs">{product.name}</span>
          </nav>

          <Link
            id="back-to-products-btn"
            to={product.subcategory ? `/${parentCategorySlug}/${product.subcategory}` : `/${parentCategorySlug}`}
            className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-[#0B3D3B] transition-colors cursor-pointer"
          >
            <CornerDownLeft className="w-3.5 h-3.5 text-[#FF5A36]" />
            <span>Back to {product.subcategory ? product.subcategory.replace(/-/g, ' ') : parentCategoryLabel}</span>
          </Link>
        </div>

        {/* 2-Column Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-xs">
          {/* LEFT: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div
              ref={stageRef}
              className={`relative w-full aspect-[4/5] sm:aspect-square bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 flex items-center justify-center p-4 sm:p-6 select-none ${
                isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              onMouseEnter={() => {
                setIsAutoPlaying(false);
                setIsHovering(true);
              }}
              onMouseLeave={() => {
                setIsHovering(false);
                if (!isZoomed) {
                  setZoomPos({ x: 50, y: 50 });
                }
              }}
              onMouseMove={handleStageMouseMove}
              onTouchMove={handleStageTouchMove}
              onClick={() => setIsZoomed((prev) => !prev)}
            >
              <img
                src={images[activeIndex]}
                alt={product.name}
                className="w-full h-full object-contain pointer-events-none will-change-transform"
                style={{
                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                  transform: isZoomed ? 'scale(2.2)' : isHovering ? 'scale(1.35)' : 'scale(1)',
                  transition:
                    isHovering || isZoomed
                      ? 'transform 0.15s ease-out, transform-origin 0.04s linear'
                      : 'transform 0.3s ease-out, transform-origin 0.3s ease-out',
                }}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />

              {/* Prev / Next Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrev();
                    }}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/95 text-[#0B3D3B] hover:bg-[#0B3D3B] hover:text-white p-2 rounded-full border border-slate-200 shadow-sm transition-colors duration-200 z-20 cursor-pointer"
                    aria-label="Previous Image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNext();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/95 text-[#0B3D3B] hover:bg-[#0B3D3B] hover:text-white p-2 rounded-full border border-slate-200 shadow-sm transition-colors duration-200 z-20 cursor-pointer"
                    aria-label="Next Image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Fullscreen Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsFullscreenZoom(true);
                }}
                title="Full Screen View"
                aria-label="Open full screen image viewer"
                className="absolute top-3 right-3 z-20 bg-white/95 hover:bg-[#0B3D3B] hover:text-white text-slate-700 p-2 rounded-lg shadow-xs border border-slate-200 transition-colors duration-200 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-2.5">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleThumbnailClick(idx)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer bg-slate-50 flex items-center justify-center p-1.5 ${
                      idx === activeIndex
                        ? 'border-[#FF5A36]'
                        : 'border-slate-200 opacity-75 hover:opacity-100 hover:border-slate-400'
                    }`}
                  >
                    <SmoothImage
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      containerClassName="w-full h-full flex items-center justify-center"
                      className="w-full h-full object-contain"
                      priority={idx < 2}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Specifications & Inquiries */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {/* Heading & Code */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-wider">
                  <span className="text-[#FF5A36] font-bold">{product.productCode}</span>
                  <span>·</span>
                  <span>{product.categoryName}</span>
                </div>

                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B3D3B] tracking-tight leading-tight">
                  {product.name}
                </h1>

                <p className="text-xs font-mono text-slate-500">
                  {product.material.split(',')[0]}
                </p>
              </div>

              <hr className="border-slate-100" />

              {/* Description */}
              <div className="space-y-2">
                <h2 className="font-display font-bold text-[#0B3D3B] text-xs uppercase tracking-wider">
                  Overview
                </h2>
                <p className="text-slate-600 font-normal leading-relaxed text-sm">
                  {product.longDescription || product.shortDescription}
                </p>
              </div>

              {/* Material & Origin Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#FAFCFB] p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block font-bold">
                    Material Composition
                  </span>
                  <span className="text-[#0B3D3B] text-xs font-semibold leading-snug block">
                    {product.material}
                  </span>
                </div>
                <div className="bg-[#FAFCFB] p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block font-bold">
                    Manufacturing
                  </span>
                  <span className="text-[#0B3D3B] text-xs font-semibold inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#FF5A36] shrink-0" />
                    Direct OEM · Sialkot, Pakistan
                  </span>
                </div>
              </div>

              {/* Available Sizes */}
              {!isGearwear && product.sizes && product.sizes.length > 0 && (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h2 className="font-display font-bold text-[#0B3D3B] text-xs uppercase tracking-wider">
                      Available Sizes
                    </h2>
                    <span className="text-[11px] text-slate-500 font-mono">Selected: {selectedSize}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`text-xs font-mono font-bold px-3.5 py-1.5 rounded-lg border transition-colors duration-200 cursor-pointer ${
                          selectedSize === s
                            ? 'bg-[#0B3D3B] text-white border-[#0B3D3B]'
                            : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Features */}
              {product.features && product.features.length > 0 && (
                <div className="space-y-2">
                  <h2 className="font-display font-bold text-[#0B3D3B] text-xs uppercase tracking-wider">
                    Key Features
                  </h2>
                  <ul className="space-y-1.5">
                    {product.features.map((f, i) => (
                      <li key={i} className="flex items-start text-xs text-slate-600 font-normal">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A36] mr-2 mt-0.5 shrink-0" />
                        <span className="leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Wholesale Note */}
              <div className="p-4 bg-[#FAFCFB] border border-slate-200 rounded-xl space-y-1">
                <span className="font-display font-bold text-[#0B3D3B] text-xs uppercase tracking-wider block">
                  Wholesale &amp; Custom Orders
                </span>
                <p className="text-slate-600 text-xs font-normal leading-relaxed">
                  Custom sizing, private-label branding, packaging, and bulk export orders are available directly from our factory.
                </p>
              </div>
            </div>

            {/* Clean Primary & Secondary Actions */}
            <div className="pt-6 border-t border-slate-100 space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex-1 bg-[#FF5A36] hover:bg-[#e44e2b] text-white font-bold text-xs tracking-wider uppercase py-3.5 px-6 rounded-xl inline-flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Inquire on WhatsApp</span>
                </a>

                <button
                  onClick={() => setIsInquiryModalOpen(true)}
                  className="flex-1 bg-[#0B3D3B] hover:bg-[#072725] text-white font-bold text-xs tracking-wider uppercase py-3.5 px-6 rounded-xl inline-flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  Request Quote
                </button>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <a
                  href={`mailto:${settings.contactEmail}?subject=${encodeURIComponent(`Product Inquiry: ${product.name} (${product.productCode})`)}&body=${encodeURIComponent(`Hello Safety Line,\n\nI would like to request specifications and sample details for ${product.name} (Code: ${product.productCode}).\n\nThank you.`)}`}
                  className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#0B3D3B] font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email {settings.contactEmail}</span>
                </a>
                <span className="font-mono text-[11px] text-slate-400">Code: {product.productCode}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6 pt-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-extrabold text-[#0B3D3B] tracking-tight">
                Related Products
              </h2>
              <Link
                to={`/${parentCategorySlug}`}
                className="text-xs font-bold text-[#0B3D3B] hover:text-[#FF5A36] uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/product/${rel.slug}`}
                  className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#0B3D3B]/40 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col"
                >
                  <div className="aspect-[4/3] bg-slate-50 p-4 overflow-hidden relative flex items-center justify-center border-b border-slate-100">
                    <img
                      src={rel.coverImage}
                      alt={rel.name}
                      className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-[#0B3D3B] text-white px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase">
                      {rel.productCode}
                    </div>
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="text-[10px] text-slate-400 font-mono uppercase font-semibold">
                      {rel.material.split(',')[0]}
                    </p>
                    <h3 className="font-display font-bold text-[#0B3D3B] text-sm group-hover:text-[#FF5A36] transition-colors line-clamp-1">
                      {rel.name}
                    </h3>
                    <span className="text-[11px] font-semibold text-slate-600 group-hover:text-[#FF5A36] inline-flex items-center gap-1 pt-1 transition-colors">
                      <span>View Details</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-200 bg-white py-8 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#FF5A36]" />
            <span>Safety Line · {parentCategoryLabel}</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 uppercase font-bold">
            <Link to="/" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">Home</Link>
            <Link to={`/${parentCategorySlug}`} className="hover:text-[#FF5A36] transition-colors cursor-pointer">{parentCategoryLabel}</Link>
            <Link to="/blog" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">Guides</Link>
            <Link to="/about" className="hover:text-[#0B3D3B] transition-colors cursor-pointer">About Us</Link>
            <Link to="/contact" className="hover:text-[#FF5A36] transition-colors cursor-pointer">Contact</Link>
          </div>
        </div>
      </footer>

      {/* Clean Fullscreen Image Viewer */}
      {isFullscreenZoom && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/95 backdrop-blur-sm flex flex-col select-none"
          onClick={() => setIsFullscreenZoom(false)}
        >
          <div
            className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-900/90 text-white z-30"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center space-x-3">
              <span className="text-[#FF5A36] font-mono font-bold text-xs uppercase tracking-wider">
                {product.productCode}
              </span>
              <span className="text-neutral-600">·</span>
              <h3 className="text-sm font-bold font-display text-white truncate max-w-xs sm:max-w-md">
                {product.name}
              </h3>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setFullscreenScale((prev) => Math.max(1, prev - 0.5))}
                title="Zoom Out"
                aria-label="Zoom out"
                className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => setFullscreenScale((prev) => Math.min(4, prev + 0.5))}
                title="Zoom In"
                aria-label="Zoom in"
                className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setFullscreenScale(1.5);
                  setFullscreenZoomPos({ x: 50, y: 50 });
                }}
                title="Reset Zoom"
                aria-label="Reset zoom"
                className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsFullscreenZoom(false)}
                title="Close"
                aria-label="Close fullscreen view"
                className="p-2 rounded-lg bg-[#FF5A36] hover:bg-[#e44e2b] text-white transition-colors cursor-pointer ml-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 relative overflow-hidden flex items-center justify-center p-6 cursor-move"
            onClick={(e) => e.stopPropagation()}
            onMouseMove={handleFullscreenMouseMove}
            onTouchMove={handleFullscreenTouchMove}
          >
            <img
              src={images[activeIndex]}
              alt={product.name}
              className="max-w-full max-h-full object-contain pointer-events-none will-change-transform"
              style={{
                transformOrigin: `${fullscreenZoomPos.x}% ${fullscreenZoomPos.y}%`,
                transform: `scale(${fullscreenScale})`,
                transition: 'transform 0.15s ease-out, transform-origin 0.04s linear',
              }}
            />

            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className="absolute left-6 top-1/2 -translate-y-1/2 bg-neutral-900/80 hover:bg-[#FF5A36] text-white p-3 rounded-full transition-colors cursor-pointer z-30"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className="absolute right-6 top-1/2 -translate-y-1/2 bg-neutral-900/80 hover:bg-[#FF5A36] text-white p-3 rounded-full transition-colors cursor-pointer z-30"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div
              className="px-6 py-3 border-t border-neutral-800 bg-neutral-900/80 flex items-center justify-center space-x-3 z-30 overflow-x-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all cursor-pointer bg-neutral-800 p-1 flex items-center justify-center shrink-0 ${
                    idx === activeIndex
                      ? 'border-[#FF5A36]'
                      : 'border-neutral-700 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Quote Request Modal */}
      {product && (
        <InquiryLoadingModal
          isOpen={isInquiryModalOpen}
          onClose={() => setIsInquiryModalOpen(false)}
          settings={settings}
          defaultCategory={product.categoryName}
          defaultProductTitle={`${product.name} (${product.productCode})`}
        />
      )}
    </div>
  );
}
