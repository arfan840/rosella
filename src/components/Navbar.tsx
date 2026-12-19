import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, MapPin } from 'lucide-react';
import { RosellaLogo } from './RosellaLogo';
import { useCart } from '../context/CartContext';
import { EASE_LUXE } from './MotionPrimitives';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/collections', label: 'Collections' },
  { to: '/events', label: 'Weddings & Events' },
  { to: '/about', label: 'Atelier' },
  { to: '/journal', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isDarkHeroRoute =
    location.pathname === '/' || location.pathname === '/events';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const useLightText = isDarkHeroRoute && !scrolled && !menuOpen;

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: EASE_LUXE }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ivory/92 backdrop-blur-md border-b border-obsidian/10 py-3 shadow-[0_8px_30px_rgba(26,21,19,0.04)]'
            : isDarkHeroRoute
            ? 'bg-gradient-to-b from-obsidian/55 via-obsidian/20 to-transparent py-5'
            : 'bg-ivory/95 backdrop-blur-sm border-b border-obsidian/5 py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 flex items-center justify-between gap-4">
          {/* Left brand logo */}
          <Link
            to="/"
            className="relative z-10 focus:outline-none"
            aria-label="Rosella Dubai Home"
          >
            <RosellaLogo
              variant="horizontal"
              tone={useLightText ? 'light' : 'dark'}
              size="md"
            />
          </Link>

          {/* Center desktop navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative text-[11px] uppercase tracking-[0.22em] font-sans py-1.5 transition-colors duration-300 ${
                    useLightText
                      ? active
                        ? 'text-brass-light'
                        : 'text-ivory/85 hover:text-ivory'
                      : active
                      ? 'text-plum'
                      : 'text-obsidian/75 hover:text-obsidian'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.45, ease: EASE_LUXE }}
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1px] ${
                        useLightText ? 'bg-brass-light' : 'bg-plum'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-4 md:gap-6">
            <Link
              to="/contact"
              className={`hidden xl:inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] transition-colors ${
                useLightText
                  ? 'text-ivory/75 hover:text-brass-light'
                  : 'text-taupe hover:text-obsidian'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" strokeWidth={1.3} />
              <span>DIFC · Gate Village</span>
            </Link>

            <button
              onClick={openCart}
              aria-label={`Open shopping bag (${totalItems} items)`}
              className={`relative inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] transition-colors group ${
                useLightText
                  ? 'text-ivory hover:text-brass-light'
                  : 'text-obsidian hover:text-plum'
              }`}
            >
              <ShoppingBag
                className="w-[18px] h-[18px] transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={1.35}
              />
              <span className="hidden sm:inline">Bag</span>
              <AnimatePresence mode="popLayout">
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className={`min-w-[20px] h-[20px] px-1 rounded-full text-[10px] font-medium flex items-center justify-center ${
                      useLightText
                        ? 'bg-brass text-obsidian'
                        : 'bg-plum text-ivory'
                    }`}
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className={`lg:hidden p-1.5 transition-colors ${
                useLightText ? 'text-ivory' : 'text-obsidian'
              }`}
            >
              {menuOpen ? (
                <X className="w-6 h-6" strokeWidth={1.3} />
              ) : (
                <Menu className="w-6 h-6" strokeWidth={1.3} />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Fullscreen luxury mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.65, ease: EASE_LUXE }}
            className="fixed inset-0 z-40 bg-obsidian text-ivory flex flex-col justify-between px-8 pt-28 pb-12 lg:hidden"
          >
            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + idx * 0.06, duration: 0.6, ease: EASE_LUXE }}
                >
                  <Link
                    to={link.to}
                    className={`font-serif text-4xl font-light tracking-wide transition-colors ${
                      location.pathname === link.to
                        ? 'text-brass-light italic'
                        : 'text-ivory hover:text-brass-light'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6, ease: EASE_LUXE }}
              className="border-t border-brass/25 pt-6 flex flex-col gap-2 text-xs text-ivory/70 tracking-[0.16em] uppercase"
            >
              <p className="text-brass-light">Gate Village 04, DIFC · Dubai</p>
              <p>+971 4 512 8840 · concierge@rosella.ae</p>
              <p className="font-arabic text-base text-ivory/80 tracking-normal mt-1">
                دار روزيلّا للأزهار الفاخرة · دبي
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
