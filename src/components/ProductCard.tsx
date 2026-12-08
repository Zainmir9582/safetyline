import React from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import SmoothImage from './SmoothImage';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  priority?: boolean;
  variant?: 'compact' | 'standard';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onClick,
  priority = false,
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      onClick={onClick}
      id={`product-card-${product.slug}`}
      className="group cursor-pointer bg-white rounded-2xl border border-slate-200 hover:border-[#FF5A36] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
    >
      <div>
        <div className="aspect-[4/3] bg-slate-50 relative overflow-hidden flex items-center justify-center p-3 border-b border-slate-100">
          <SmoothImage
            src={product.coverImage}
            alt={product.name}
            priority={priority}
            fallbackText={product.productCode}
            style={{ mixBlendMode: 'multiply' }}
            containerClassName="w-full h-full flex items-center justify-center"
            className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-106"
          />
          <div className="absolute top-3 left-3 bg-[#0B3D3B] text-white px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase shadow-xs">
            {product.productCode}
          </div>
          {product.sizes && product.sizes.length > 0 && (
            <div className="absolute bottom-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-[#0B3D3B] px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase shadow-xs">
              {product.sizes.length} Sizes
            </div>
          )}
        </div>

        <div className="p-5 space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#FF5A36] font-bold block">
            {product.material ? product.material.split(',')[0] : product.categoryName}
          </span>

          <h3 className="font-display font-bold text-base text-[#0B3D3B] group-hover:text-[#FF5A36] transition-colors leading-snug line-clamp-1">
            {product.name}
          </h3>

          <p className="text-slate-600 text-xs font-normal leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>
      </div>

      <div className="p-5 pt-0">
        <div className="w-full py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider inline-flex items-center justify-between transition-all bg-[#D9F0EC] group-hover:bg-[#0B3D3B] text-[#0B3D3B] group-hover:text-white">
          <span>View Specifications</span>
          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};

export default React.memo(ProductCard);
