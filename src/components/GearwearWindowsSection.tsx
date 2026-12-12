import React, { useState } from 'react';
import { 
  ChevronRight,
  ShieldAlert,
  Car,
  Bike,
  Dumbbell,
  Wrench,
  Fish,
  Compass,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from '../lib/router';
import { GEARWEAR_WINDOWS, GearwearWindow, GearwearGroup } from '../data/gearwearWindows';
import { Product } from '../types';
import SmoothImage from './SmoothImage';

interface GearwearWindowsSectionProps {
  products: Product[];
}

export const GearwearWindowsSection: React.FC<GearwearWindowsSectionProps> = ({
  products
}) => {
  const [activeTab, setActiveTab] = useState<'all' | GearwearGroup>('all');

  const getWindowProductCount = (slug: string) => {
    return products.filter(p => {
      const matchCat = p.categoryId === 'cat-gearwear';
      const matchSub = p.subcategory === slug || (slug === 'fishing-apparel' && p.subcategory === 'fish-gloves');
      return matchCat && matchSub;
    }).length;
  };

  const tacticalWindows = GEARWEAR_WINDOWS.filter(w => w.group === 'tactical');
  const carWindows = GEARWEAR_WINDOWS.filter(w => w.group === 'car');
  const athleticWindows = GEARWEAR_WINDOWS.filter(w => w.group === 'athletic');

  const displayedWindows = activeTab === 'all' 
    ? GEARWEAR_WINDOWS 
    : GEARWEAR_WINDOWS.filter(w => w.group === activeTab);

  const renderWindowIcon = (name: string, className: string = 'w-4 h-4') => {
    switch (name) {
      case 'Compass': return <Compass className={className} />;
      case 'Fish': return <Fish className={className} />;
      case 'Wrench': return <Wrench className={className} />;
      case 'ShieldAlert': return <ShieldAlert className={className} />;
      case 'Car': return <Car className={className} />;
      case 'Bike': return <Bike className={className} />;
      case 'Dumbbell': return <Dumbbell className={className} />;
      default: return <Layers className={className} />;
    }
  };

  return (
    <section id="gearwear-windows-section" className="py-7 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
            Product Categories · {GEARWEAR_WINDOWS.length} Lines
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-[#0B3D3B] tracking-tight">
            Gearwear
          </h2>
          <p className="text-slate-600 font-normal text-sm leading-relaxed">
            Explore our protective glove and sportswear categories manufactured in Sialkot for industrial, outdoor, motorsport, and athletic buyers.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl border border-slate-200 shrink-0">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
              activeTab === 'all'
                ? 'bg-[#0B3D3B] text-white'
                : 'text-slate-600 hover:text-[#0B3D3B]'
            }`}
          >
            All ({GEARWEAR_WINDOWS.length})
          </button>
          <button
            onClick={() => setActiveTab('tactical')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
              activeTab === 'tactical'
                ? 'bg-[#0B3D3B] text-white'
                : 'text-slate-600 hover:text-[#0B3D3B]'
            }`}
          >
            Work &amp; Tactical ({tacticalWindows.length})
          </button>
          <button
            onClick={() => setActiveTab('car')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
              activeTab === 'car'
                ? 'bg-[#0B3D3B] text-white'
                : 'text-slate-600 hover:text-[#0B3D3B]'
            }`}
          >
            Motorsport &amp; Cycling ({carWindows.length})
          </button>
          <button
            onClick={() => setActiveTab('athletic')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
              activeTab === 'athletic'
                ? 'bg-[#0B3D3B] text-white'
                : 'text-slate-600 hover:text-[#0B3D3B]'
            }`}
          >
            Athletic ({athleticWindows.length})
          </button>
        </div>
      </div>

      {/* Categorized View */}
      {activeTab === 'all' ? (
        <div className="space-y-7">
          
          {/* Section 1: Work, Outdoor & Tactical */}
          <div className="space-y-3.5">
            <div className="space-y-1">
              <div className="flex items-baseline gap-2.5">
                <h3 className="font-display font-bold text-xl text-[#0B3D3B]">
                  Work, Outdoor &amp; Tactical
                </h3>
                <span className="text-xs font-mono text-slate-400">
                  {tacticalWindows.length} categories
                </span>
              </div>
              <p className="text-slate-500 text-xs">
                Golf gloves, fishing apparel, industrial work gloves, mechanics gloves, and tactical handwear.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {tacticalWindows.map((win, idx) => (
                <WindowCard 
                  key={win.id} 
                  window={win} 
                  productCount={getWindowProductCount(win.slug)} 
                  idx={idx} 
                  renderIcon={renderWindowIcon}
                />
              ))}
            </div>
          </div>

          {/* Section 2: Motorsport & Cycling Gloves */}
          <div className="space-y-3.5 pt-5 border-t border-slate-200/80">
            <div className="space-y-1">
              <div className="flex items-baseline gap-2.5">
                <h3 className="font-display font-bold text-xl text-[#0B3D3B]">
                  Motorsport &amp; Cycling Gloves
                </h3>
                <span className="text-xs font-mono text-slate-400">
                  {carWindows.length} categories
                </span>
              </div>
              <p className="text-slate-500 text-xs">
                Car racing gloves and road cycling gloves built for grip and comfort.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 max-w-3xl gap-5">
              {carWindows.map((win, idx) => (
                <WindowCard 
                  key={win.id} 
                  window={win} 
                  productCount={getWindowProductCount(win.slug)} 
                  idx={idx} 
                  renderIcon={renderWindowIcon}
                  isFeatured
                />
              ))}
            </div>
          </div>

          {/* Section 3: Athletic & Strength */}
          <div className="space-y-3.5 pt-5 border-t border-slate-200/80">
            <div className="space-y-1">
              <div className="flex items-baseline gap-2.5">
                <h3 className="font-display font-bold text-xl text-[#0B3D3B]">
                  Athletic &amp; Strength
                </h3>
                <span className="text-xs font-mono text-slate-400">
                  {athleticWindows.length} categories
                </span>
              </div>
              <p className="text-slate-500 text-xs">
                Road cycling apparel and weight lifting belts, gloves, and knee sleeves.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 max-w-3xl gap-5">
              {athleticWindows.map((win, idx) => (
                <WindowCard 
                  key={win.id} 
                  window={win} 
                  productCount={getWindowProductCount(win.slug)} 
                  idx={idx} 
                  renderIcon={renderWindowIcon}
                />
              ))}
            </div>
          </div>

        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              displayedWindows.length >= 4 
                ? 'lg:grid-cols-3 xl:grid-cols-4' 
                : 'lg:grid-cols-2 max-w-4xl'
            } gap-5`}
          >
            {displayedWindows.map((win, idx) => (
              <WindowCard 
                key={win.id} 
                window={win} 
                productCount={getWindowProductCount(win.slug)} 
                idx={idx} 
                renderIcon={renderWindowIcon}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      )}

    </section>
  );
};

interface WindowCardProps {
  window: GearwearWindow;
  productCount: number;
  idx: number;
  renderIcon: (name: string, className?: string) => React.ReactNode;
  isFeatured?: boolean;
}

const WindowCard: React.FC<WindowCardProps> = ({
  window,
  productCount,
  idx,
  isFeatured = false
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: idx * 0.04 }}
      className="group cursor-pointer bg-white rounded-2xl border border-slate-200 hover:border-[#FF5A36]/70 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden"
    >
      <Link to={window.routePath} className="flex flex-col justify-between h-full">
        <div>
          <div className={`relative overflow-hidden bg-slate-50 flex items-center justify-center p-4 border-b border-slate-100 ${isFeatured ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
            <SmoothImage
              src={window.image}
              alt={window.title}
              priority={idx < 4}
              containerClassName="w-full h-full flex items-center justify-center"
              className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(15,23,42,0.12)] transition-transform duration-300 ease-out group-hover:scale-105"
            />
          </div>

          <div className="p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 font-mono">
              <span className="truncate">{window.badge}</span>
              <span className="shrink-0">{productCount} {productCount === 1 ? 'item' : 'items'}</span>
            </div>

            <h4 className="font-display font-bold text-base text-[#0B3D3B] group-hover:text-[#FF5A36] transition-colors leading-snug">
              {window.title}
            </h4>

            <p className="text-slate-600 text-xs font-normal leading-relaxed line-clamp-2">
              {window.minorDetail}
            </p>
          </div>
        </div>

        <div className="px-4 pb-4 pt-1">
          <div className="w-full py-2.5 px-3.5 rounded-xl font-semibold text-xs inline-flex items-center justify-between transition-colors duration-200 bg-slate-100 group-hover:bg-[#0B3D3B] text-[#0B3D3B] group-hover:text-white">
            <span>View {window.shortTitle}</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default GearwearWindowsSection;
