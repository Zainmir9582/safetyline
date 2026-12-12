import { useState, useMemo } from 'react';
import { Search, ArrowRight, Layers, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { navigate } from '../lib/router';
import { Product, Category } from '../types';
import SEO from './SEO';
import ProductCard from './ProductCard';

interface ProductListProps {
  categorySlug: 'gearwear' | 'hosiery';
  products: Product[];
  categories: Category[];
}

export default function ProductList({ categorySlug, products, categories }: ProductListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const currentCategory = useMemo(() => {
    return categories.find(c => c.slug === categorySlug);
  }, [categories, categorySlug]);

  // Filter products by category and search
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (p.status !== 'Active') return false;
      if (currentCategory && p.categoryId !== currentCategory.id) return false;

      const s = searchQuery.toLowerCase().trim();
      const matchesSearch = s === '' || 
        p.name.toLowerCase().includes(s) ||
        p.shortDescription.toLowerCase().includes(s) ||
        p.productCode.toLowerCase().includes(s) ||
        p.material.toLowerCase().includes(s);

      return matchesSearch;
    });
  }, [products, currentCategory, searchQuery]);

  const itemListSchema = useMemo(() => {
    if (!currentCategory) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      'name': `${currentCategory.name} Collection`,
      'description': currentCategory.description,
      'url': window.location.href,
      'numberOfItems': filteredProducts.length,
      'itemListElement': filteredProducts.map((p, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'item': {
          '@type': 'Product',
          'name': p.name,
          'image': p.coverImage,
          'description': p.shortDescription,
          'sku': p.productCode,
          'url': `${window.location.origin}/product/${p.slug}`
        }
      }))
    };
  }, [currentCategory, filteredProducts]);

  return (
    <div id="product-list-container" className="bg-[#FAFCFB] min-h-screen pt-22 pb-12 font-sans text-[#1A1A1A]">
      <SEO 
        title={`${currentCategory?.name || (categorySlug === 'gearwear' ? 'Gearwear' : 'Accessories')} Collection | Safety Line`}
        description={currentCategory?.description || 'Browse Safety Line protective gloves, motorsport handwear, and performance athletic apparel.'}
        keywords={`Safety Line ${currentCategory?.name || categorySlug}, protective gloves, athletic sportswear, Sialkot manufacturing`}
        schema={itemListSchema}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Navigation Breadcrumbs */}
        <div className="flex items-center space-x-2 text-xs font-mono text-slate-500">
          <button onClick={() => navigate('/')} className="hover:text-[#0B3D3B] transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-[#0B3D3B] font-bold">{currentCategory?.name || (categorySlug === 'gearwear' ? 'Gearwear' : 'Hosiery')}</span>
        </div>

        {/* Category Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#D9F0EC] text-[#0B3D3B] text-xs font-mono font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#FF5A36]" />
            <span><span className="text-[#EA2227]">Safety</span> <span className="text-black">Line</span> Product Catalogue</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#0B3D3B] tracking-tight">
            {currentCategory?.name || (categorySlug === 'gearwear' ? 'Gearwear' : 'Accessories')}
          </h1>
          <p className="text-slate-600 font-normal text-base sm:text-lg leading-relaxed">
            {currentCategory?.description || 'Browse Safety Line protective gloves, motorsport handwear, and performance athletic apparel.'}
          </p>
        </div>

        {/* Dynamic Filters Bar */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 md:space-y-0 md:flex md:items-center md:justify-between gap-6">
          
          {/* Search input */}
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
            <input
              id="product-search-input"
              type="text"
              placeholder="Search products, materials, codes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAFCFB] border border-slate-200 focus:border-[#0B3D3B] rounded-xl py-2.5 pl-10 pr-4 text-sm text-[#1A1A1A] placeholder:text-slate-400 outline-none transition-colors"
            />
          </div>

          {/* Clear Search Button */}
          {searchQuery !== '' && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                id="clear-filters-btn"
                onClick={() => setSearchQuery('')}
                className="text-xs text-[#FF5A36] hover:text-[#e44e2b] font-bold tracking-wider uppercase transition-colors inline-flex items-center gap-1 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Products Grid (4 per row desktop, 2 per row tablet, 1 on mobile) */}
        {filteredProducts.length > 0 ? (
          <motion.div layout id="product-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((p, idx) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  priority={idx < 4}
                  onClick={() => navigate(`/product/${p.slug}`)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div id="no-products-found" className="text-center py-20 bg-white rounded-2xl border border-slate-200 space-y-4">
            <Layers className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="font-display text-lg font-bold text-[#0B3D3B]">
              No matching products found
            </h3>
            <p className="text-slate-500 font-normal text-sm max-w-sm mx-auto">
              Try clearing your search terms to view all products in this collection.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="bg-[#0B3D3B] hover:bg-[#072725] text-white px-5 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
            >
              Reset Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
