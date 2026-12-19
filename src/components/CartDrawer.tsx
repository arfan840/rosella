import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { EASE_LUXE } from './MotionPrimitives';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    updateQty,
    removeItem,
    clearCart,
    subtotal,
    freeDeliveryThreshold,
  } = useCart();
  const navigate = useNavigate();

  const [checkingOut, setCheckingOut] = useState(false);
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryArea, setDeliveryArea] = useState('DIFC & Downtown Dubai');

  const progress = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);
  const remaining = Math.max(0, freeDeliveryThreshold - subtotal);
  const deliveryFee = subtotal >= freeDeliveryThreshold || subtotal === 0 ? 0 : 75;
  const total = subtotal + deliveryFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = `RSL-DXB-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(refCode);
    clearCart();
  };

  const handleClose = () => {
    closeCart();
    setTimeout(() => {
      setCheckingOut(false);
      setOrderRef(null);
    }, 350);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={handleClose}
            className="fixed inset-0 z-[80] bg-obsidian/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: EASE_LUXE }}
            className="fixed top-0 right-0 bottom-0 z-[90] w-full max-w-[460px] bg-ivory text-obsidian shadow-2xl flex flex-col"
            aria-label="Shopping Bag"
          >
            {/* Header */}
            <div className="px-7 py-6 border-b border-obsidian/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-brass">
                  Rosella Concierge
                </p>
                <h2 className="font-serif text-3xl font-light mt-0.5">
                  {orderRef
                    ? 'Order Reserved'
                    : checkingOut
                    ? 'Dubai Delivery'
                    : 'Your Floral Bag'}
                </h2>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close bag"
                className="p-2 text-obsidian/70 hover:text-plum transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.3} />
              </button>
            </div>

            {/* Complimentary delivery progress */}
            {!orderRef && items.length > 0 && (
              <div className="px-7 py-4 bg-alabaster/70 border-b border-obsidian/10">
                <p className="text-[11px] text-obsidian/80 flex items-center gap-2 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-brass shrink-0" strokeWidth={1.4} />
                  {remaining > 0 ? (
                    <span>
                      Add <strong>AED {remaining.toLocaleString()}</strong> more for
                      complimentary Dubai white-glove delivery.
                    </span>
                  ) : (
                    <span className="text-plum font-medium">
                      Complimentary white-glove Dubai delivery unlocked.
                    </span>
                  )}
                </p>
                <div className="h-[2px] w-full bg-obsidian/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.6, ease: EASE_LUXE }}
                    className="h-full bg-gradient-to-r from-plum to-brass"
                  />
                </div>
              </div>
            )}

            {/* Content area */}
            <div className="flex-1 overflow-y-auto px-7 py-6">
              {orderRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-12 text-center flex flex-col items-center gap-5"
                >
                  <CheckCircle2 className="w-12 h-12 text-brass" strokeWidth={1.2} />
                  <p className="text-[11px] uppercase tracking-[0.26em] text-brass">
                    Confirmation {orderRef}
                  </p>
                  <h3 className="font-serif text-4xl font-light leading-tight">
                    Thank you, {customerName || 'Dear Guest'}
                  </h3>
                  <p className="text-sm text-taupe leading-relaxed max-w-xs">
                    Our DIFC floral concierge has received your reservation for{' '}
                    <span className="text-obsidian">{deliveryArea}</span> and will
                    confirm delivery timing via WhatsApp shortly.
                  </p>
                  <button
                    onClick={() => {
                      handleClose();
                      navigate('/collections');
                    }}
                    className="mt-4 px-8 py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] hover:bg-plum transition-colors"
                  >
                    Continue Exploring
                  </button>
                </motion.div>
              ) : checkingOut ? (
                <form
                  id="rosella-checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  className="space-y-5"
                >
                  <p className="text-xs text-taupe leading-relaxed">
                    Reserve your bespoke arrangement directly with our Dubai atelier.
                    Payment is confirmed upon concierge verification.
                  </p>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                      Full Name
                    </label>
                    <input
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Layla Al-Hashemi"
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum outline-none py-2.5 text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                      UAE Mobile / WhatsApp
                    </label>
                    <input
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+971 50 123 4567"
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum outline-none py-2.5 text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                      Delivery Neighborhood
                    </label>
                    <select
                      value={deliveryArea}
                      onChange={(e) => setDeliveryArea(e.target.value)}
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum outline-none py-2.5 text-sm transition-colors"
                    >
                      <option>DIFC &amp; Downtown Dubai</option>
                      <option>Jumeirah &amp; City Walk</option>
                      <option>Palm Jumeirah &amp; Marina</option>
                      <option>Emirates Hills &amp; Arabian Ranches</option>
                      <option>Abu Dhabi Express</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCheckingOut(false)}
                    className="text-[11px] uppercase tracking-[0.2em] text-taupe hover:text-obsidian underline underline-offset-4"
                  >
                    ← Back to Bag
                  </button>
                </form>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <p className="font-serif italic text-3xl text-obsidian/45 mb-3">
                    Your bag awaits its first bloom
                  </p>
                  <p className="text-xs text-taupe max-w-xs leading-relaxed mb-8">
                    Discover fragrant garden roses, cascading orchids, and keepsake
                    velvet hatboxes handcrafted daily in DIFC.
                  </p>
                  <button
                    onClick={() => {
                      handleClose();
                      navigate('/collections');
                    }}
                    className="px-8 py-3.5 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.24em] hover:bg-plum transition-colors"
                  >
                    Explore Collections
                  </button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.key}
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      className="flex gap-4 pb-6 mb-6 border-b border-obsidian/10 last:border-b-0 last:mb-0"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-24 object-cover bg-sand shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-serif text-xl leading-tight">
                              {item.product.name}
                            </h4>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-taupe mt-1">
                              {item.sizeLabel} · {item.ribbonColor}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.product.name}`}
                            className="text-taupe hover:text-plum transition-colors p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.4} />
                          </button>
                        </div>
                        {item.giftNote && (
                          <p className="text-[11px] italic text-plum/85 mt-1.5 line-clamp-2">
                            “{item.giftNote}”
                          </p>
                        )}
                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-obsidian/15">
                            <button
                              onClick={() => updateQty(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 hover:bg-alabaster transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQty(item.key, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 hover:bg-alabaster transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <p className="text-sm font-medium">
                            AED {(item.unitPrice * item.quantity).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer totals */}
            {!orderRef && items.length > 0 && (
              <div className="px-7 py-6 border-t border-obsidian/10 bg-alabaster/50 space-y-3">
                <div className="flex justify-between text-xs text-taupe">
                  <span>Subtotal</span>
                  <span>AED {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-taupe">
                  <span>Chilled Dubai Delivery</span>
                  <span>{deliveryFee === 0 ? 'Complimentary' : `AED ${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-obsidian/10">
                  <span className="text-[11px] uppercase tracking-[0.22em]">Total</span>
                  <span className="font-serif text-2xl">
                    AED {total.toLocaleString()}
                  </span>
                </div>

                {checkingOut ? (
                  <button
                    form="rosella-checkout-form"
                    type="submit"
                    className="w-full py-4 bg-plum text-ivory text-[11px] uppercase tracking-[0.25em] hover:bg-plum-deep transition-colors flex items-center justify-center gap-2"
                  >
                    Confirm Reservation
                    <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
                  </button>
                ) : (
                  <button
                    onClick={() => setCheckingOut(true)}
                    className="w-full py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.25em] hover:bg-plum transition-colors flex items-center justify-center gap-2"
                  >
                    Proceed to Concierge
                    <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
