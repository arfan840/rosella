import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES, CategorySlug, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import {
  EASE_LUXE,
  MaskReveal,
  SplitTextReveal,
  SilkMarquee,
} from '../components/MotionPrimitives';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export const CollectionsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filtered = useMemo(() => {
    const base =
      activeCategory === 'all'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortBy === 'price-asc') {
      base.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      base.sort((a, b) => b.price - a.price);
    }
    return base;
  }, [activeCategory, sortBy]);

  return (
    <div className="bg-ivory min-h-screen pt-28 md:pt-36">
      {/* Editorial header */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-12 md:pb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <MaskReveal>
              <p className="text-[10px] uppercase tracking-[0.34em] text-brass mb-3">
                The Boutique Gallery · DIFC Dubai
              </p>
            </MaskReveal>
            <SplitTextReveal
              as="h1"
              immediate
              text="Floral Collections"
              italicWords={['Collections']}
              className="font-serif text-[clamp(3rem,6vw,5.4rem)] leading-[0.98] font-light text-obsidian"
            />
          </div>
          <p className="text-sm text-taupe max-w-md leading-relaxed">
            Every arrangement is composed to order using chilled, sustainably
            grown stems flown directly from Holland, Ecuador, and Kenya.
            Complimentary Dubai delivery on orders above AED 850.
          </p>
        </div>

        {/* Filter & Sort bar */}
        <div className="mt-12 pt-6 border-t border-obsidian/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
            role="tablist"
            aria-label="Filter collections by category"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`relative text-[11px] uppercase tracking-[0.22em] pb-2 transition-colors ${
                    active ? 'text-plum font-medium' : 'text-taupe hover:text-obsidian'
                  }`}
                >
                  {cat.label}
                  {active && (
                    <motion.span
                      layoutId="collection-filter-underline"
                      transition={{ duration: 0.45, ease: EASE_LUXE }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-plum"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-6 text-[11px] uppercase tracking-[0.2em]">
            <span className="text-taupe">{filtered.length} Creations</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort creations"
              className="bg-transparent border-b border-obsidian/25 py-1.5 text-obsidian outline-none focus:border-plum cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-28">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, idx) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45, ease: EASE_LUXE }}
              >
                <ProductCard product={product} index={idx} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <SilkMarquee
        items={[
          'Custom Stem Requests Welcome',
          'Hand-Calligraphed Gift Cards',
          'Signature Wax Seal Presentation',
          'Complimentary Delivery Over AED 850',
        ]}
      />
    </div>
  );
};
