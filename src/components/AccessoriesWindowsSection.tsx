import React from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from '../lib/router';
import { ACCESSORIES_WINDOWS } from '../data/accessoriesWindows';
import { Product } from '../types';
import SmoothImage from './SmoothImage';

interface AccessoriesWindowsSectionProps {
  products: Product[];
}

export const AccessoriesWindowsSection: React.FC<AccessoriesWindowsSectionProps> = ({
  products
}) => {
  const getWindowProductCount = (slug: string) => {
    return products.filter(p => {
      const matchCat = p.categoryId === 'cat-hosiery' || p.categoryId === 'cat-accessories';
      const matchSub = p.subcategory === slug;
      return matchCat && matchSub;
    }).length;
  };

  return (
    <section id="accessories-windows-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200/80 pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Apparel &amp; Activewear · {ACCESSORIES_WINDOWS.length} Categories
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B3D3B] tracking-tight">
            Accessories
          </h2>
          <p className="text-slate-500 font-normal text-xs sm:text-sm">
            Select a category below to browse available styles, fabric specifications, and OEM options.
          </p>
        </div>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-5">
        {ACCESSORIES_WINDOWS.map((window, idx) => {
          const productCount = getWindowProductCount(window.slug);

          return (
            <motion.div
              key={window.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="group cursor-pointer bg-white rounded-2xl border border-slate-200 hover:border-[#FF5A36]/70 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden"
            >
              <Link to={window.routePath} className="flex flex-col justify-between h-full">
                <div>
                  {/* Category Showcase Image */}
                  <div className={`aspect-[4/3] relative overflow-hidden border-b border-slate-100 ${window.slug === 'fitness-apparel' ? 'bg-slate-50 p-3 flex items-center justify-center' : 'bg-slate-100'}`}>
                    <SmoothImage
                      src={window.image}
                      alt={window.title}
                      priority={idx < 3}
                      containerClassName="w-full h-full flex items-center justify-center"
                      className={
                        window.slug === 'fitness-apparel'
                          ? 'w-full h-full object-contain filter drop-shadow-[0_10px_18px_rgba(15,23,42,0.16)] transition-transform duration-300 ease-out group-hover:scale-105'
                          : 'w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105'
                      }
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-3.5 sm:p-4 space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 font-mono">
                      <span className="truncate">{window.badge}</span>
                      <span className="shrink-0">{productCount} {productCount === 1 ? 'item' : 'items'}</span>
                    </div>

                    <h3 className="font-display font-bold text-sm sm:text-base text-[#0B3D3B] group-hover:text-[#FF5A36] transition-colors leading-snug truncate">
                      {window.title}
                    </h3>

                    <p className="text-slate-600 text-xs font-normal leading-relaxed line-clamp-2">
                      {window.minorDetail}
                    </p>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-3.5 pb-3.5 pt-1">
                  <div className="w-full py-2 px-3 rounded-xl font-semibold text-xs inline-flex items-center justify-between transition-colors duration-200 bg-slate-100 group-hover:bg-[#0B3D3B] text-[#0B3D3B] group-hover:text-white">
                    <span>View {window.shortTitle}</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

    </section>
  );
};

export default AccessoriesWindowsSection;
