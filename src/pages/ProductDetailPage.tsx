import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronDown,
  Truck,
  Sparkles,
  Check,
  Calendar,
} from 'lucide-react';
import { PRODUCTS, RIBBON_COLORS } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import {
  EASE_LUXE,
  MagneticButton,
  GoldDivider,
} from '../components/MotionPrimitives';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const { addItem } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(0);
  const [ribbonIdx, setRibbonIdx] = useState(0);
  const [giftNote, setGiftNote] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [openAccordion, setOpenAccordion] = useState<string | null>('notes');

  useEffect(() => {
    setActiveImage(0);
    setSizeIdx(0);
    setRibbonIdx(0);
    setGiftNote('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const selectedSize = product.sizes[sizeIdx];
  const unitPrice = product.price + selectedSize.priceAdd;
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  )
    .concat(PRODUCTS.filter((p) => p.id !== product.id))
    .slice(0, 3);

  const handleAdd = () => {
    addItem({
      product,
      sizeLabel: selectedSize.label,
      unitPrice,
      quantity: 1,
      ribbonColor: RIBBON_COLORS[ribbonIdx].name,
      giftNote: giftNote.trim() || undefined,
    });
  };

  return (
    <div className="bg-ivory min-h-screen pt-28 md:pt-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-24">
        {/* Back breadcrumb */}
        <Link
          to="/collections"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-taupe hover:text-plum transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.4} />
          <span>Back to Collections</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <AnimatePresence mode="wait">
                <motion.img
                  key={product.gallery[activeImage]}
                  src={product.gallery[activeImage]}
                  alt={product.name}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE_LUXE }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              {product.badge && (
                <span className="absolute top-5 left-5 bg-ivory/95 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.24em]">
                  {product.badge}
                </span>
              )}
            </div>

            {product.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {product.gallery.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setActiveImage(i)}
                    className={`relative aspect-[4/5] overflow-hidden bg-sand border-2 transition-colors ${
                      i === activeImage ? 'border-plum' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Configuration Panel */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="font-arabic text-2xl text-brass">{product.arabicName}</p>
              <h1 className="font-serif text-[clamp(2.6rem,4.8vw,4.2rem)] leading-[1.02] font-light text-obsidian">
                {product.name}
              </h1>
              <p className="text-sm uppercase tracking-[0.18em] text-taupe">
                {product.subtitle}
              </p>
              <p className="font-serif text-3xl text-plum pt-2">
                AED {unitPrice.toLocaleString()}
              </p>
            </div>

            <p className="text-sm md:text-[15px] leading-[1.85] text-obsidian/80">
              {product.description}
            </p>

            <GoldDivider />

            {/* Size Selector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em]">
                <span className="text-obsidian">Select Proportion</span>
                <span className="text-taupe">{selectedSize.dimensions}</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map((s, idx) => {
                  const active = idx === sizeIdx;
                  return (
                    <button
                      key={s.label}
                      onClick={() => setSizeIdx(idx)}
                      className={`p-4 border text-left transition-all duration-300 ${
                        active
                          ? 'border-plum bg-plum text-ivory'
                          : 'border-obsidian/15 bg-transparent text-obsidian hover:border-brass'
                      }`}
                    >
                      <p className="font-serif text-xl">{s.label}</p>
                      <p
                        className={`text-[10px] uppercase tracking-[0.15em] mt-1 ${
                          active ? 'text-ivory/80' : 'text-taupe'
                        }`}
                      >
                        {s.stems}
                      </p>
                      <p
                        className={`text-xs mt-2 ${
                          active ? 'text-brass-light' : 'text-obsidian/70'
                        }`}
                      >
                        {s.priceAdd === 0
                          ? 'Included'
                          : `+AED ${s.priceAdd.toLocaleString()}`}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Silk Ribbon Swatch */}
            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em]">
                Silk Ribbon Finish —{' '}
                <span className="text-taupe">{RIBBON_COLORS[ribbonIdx].name}</span>
              </p>
              <div className="flex items-center gap-3">
                {RIBBON_COLORS.map((r, i) => (
                  <button
                    key={r.name}
                    onClick={() => setRibbonIdx(i)}
                    aria-label={r.name}
                    style={{ backgroundColor: r.hex }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center border transition-transform ${
                      i === ribbonIdx
                        ? 'border-plum scale-110 ring-2 ring-offset-2 ring-plum/40'
                        : 'border-obsidian/25 hover:scale-105'
                    }`}
                  >
                    {i === ribbonIdx && (
                      <Check
                        className={`w-4 h-4 ${
                          i === 0 ? 'text-obsidian' : 'text-ivory'
                        }`}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery Date & Calligraphy Note */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                  <Calendar className="w-3.5 h-3.5 text-brass" />
                  Preferred Delivery Date
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum outline-none py-2.5 text-sm"
                />
              </div>
              <div className="flex items-end text-xs text-taupe gap-2 pb-2.5">
                <Truck className="w-4 h-4 text-brass shrink-0" strokeWidth={1.3} />
                <span>
                  {product.vaseIncluded
                    ? 'Artisan vessel included'
                    : 'Optional hand-blown glass vase at concierge'}
                </span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                Hand-Calligraphed Gift Card Message (Complimentary)
              </label>
              <textarea
                rows={3}
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Write a personal note to be lettered on cotton rag stock and sealed with Rosella wax..."
                className="w-full bg-alabaster/60 border border-obsidian/15 focus:border-plum outline-none p-4 text-sm font-serif italic resize-none transition-colors"
              />
            </div>

            {/* Primary Add Button */}
            <MagneticButton
              onClick={handleAdd}
              className="w-full py-5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.28em] hover:bg-plum transition-colors flex items-center justify-center gap-3"
            >
              <Sparkles className="w-4 h-4 text-brass-light" strokeWidth={1.4} />
              <span>Add to Floral Bag · AED {unitPrice.toLocaleString()}</span>
            </MagneticButton>

            {/* Accordions */}
            <div className="border-t border-obsidian/12 divide-y divide-obsidian/12 pt-2">
              {[
                {
                  id: 'notes',
                  title: 'Botanical Composition & Origin',
                  content: (
                    <div className="space-y-3 text-sm text-taupe">
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {product.notes.map((n) => (
                          <li key={n} className="flex items-center gap-2 text-obsidian/80">
                            <span className="w-1.5 h-1.5 rotate-45 bg-brass" />
                            {n}
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs italic pt-2">Provenance: {product.origin}</p>
                    </div>
                  ),
                },
                {
                  id: 'care',
                  title: 'Dubai Climate Care Ritual',
                  content: (
                    <ul className="space-y-2.5 text-sm text-taupe list-disc pl-4">
                      {product.careTips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: 'delivery',
                  title: 'Same-Day White-Glove Delivery',
                  content: (
                    <p className="text-sm text-taupe leading-relaxed">
                      Dispatched in temperature-controlled 4°C vehicles directly
                      from Gate Village 04, DIFC. Express 90-minute delivery is
                      available daily across Downtown, DIFC, Jumeirah, Palm
                      Jumeirah, and Dubai Marina. Complimentary over AED 850.
                    </p>
                  ),
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="py-4">
                    <button
                      onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                      className="w-full flex items-center justify-between text-left text-xs uppercase tracking-[0.22em] text-obsidian hover:text-plum transition-colors"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-plum' : 'text-taupe'
                        }`}
                        strokeWidth={1.4}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: EASE_LUXE }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 pb-2">{acc.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-28 pt-20 border-t border-obsidian/10">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-brass mb-2">
                Curated Pairings
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-light">
                You May Also Adore
              </h2>
            </div>
            <Link
              to="/collections"
              className="text-[11px] uppercase tracking-[0.22em] luxe-link hover:text-plum"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
