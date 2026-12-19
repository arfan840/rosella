import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Product, RIBBON_COLORS } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { EASE_LUXE } from './MotionPrimitives';

interface ProductCardProps {
  product: Product;
  index?: number;
  aspect?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index = 0,
  aspect = 'aspect-[4/5]',
}) => {
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      product,
      sizeLabel: 'Classic',
      unitPrice: product.price,
      quantity: 1,
      ribbonColor: RIBBON_COLORS[0].name,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.85, delay: (index % 3) * 0.1, ease: EASE_LUXE }}
      className="group"
    >
      <Link to={`/collections/${product.slug}`} className="block" data-cursor="hover">
        <div className={`relative overflow-hidden bg-sand ${aspect}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-[1100ms] ease-luxe group-hover:scale-[1.07]"
          />

          {/* Subtle warm hover veil */}
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          {/* Brass corner hairline accent on hover */}
          <span className="absolute top-3 left-3 w-5 h-5 border-t border-l border-ivory/70 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
          <span className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-ivory/70 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />

          {product.badge && (
            <span className="absolute top-4 left-4 bg-ivory/92 backdrop-blur-sm text-obsidian text-[9px] uppercase tracking-[0.26em] px-3 py-1.5">
              {product.badge}
            </span>
          )}

          {/* Quick add bar slides up */}
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-4 left-4 right-4 bg-ivory/95 backdrop-blur-md text-obsidian py-3 px-4 text-[10px] uppercase tracking-[0.24em] flex items-center justify-between translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-luxe hover:bg-plum hover:text-ivory"
          >
            <span>Quick Add · Classic</span>
            <Plus className="w-3.5 h-3.5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="pt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-brass">
              {product.arabicName}
            </p>
            <h3 className="font-serif text-[23px] font-normal leading-snug text-obsidian group-hover:text-plum transition-colors">
              {product.name}
            </h3>
            <p className="text-xs text-taupe mt-0.5 line-clamp-1">
              {product.subtitle}
            </p>
          </div>
          <p className="text-sm font-medium text-obsidian shrink-0 pt-4">
            AED {product.price.toLocaleString()}
          </p>
        </div>
      </Link>
    </motion.article>
  );
};
