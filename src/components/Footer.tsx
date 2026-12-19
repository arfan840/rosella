import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, Phone, Mail, MapPin, Check } from 'lucide-react';
import { RosellaLogo } from './RosellaLogo';
import { GoldDivider } from './MotionPrimitives';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-obsidian text-ivory relative overflow-hidden">
      {/* Subtle architectural plum aura */}
      <div className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-plum/18 blur-[130px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-20 pb-12 relative z-10">
        {/* Top editorial band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          <div className="lg:col-span-4 space-y-6">
            <RosellaLogo variant="horizontal" tone="light" size="lg" />
            <p className="text-sm text-ivory/65 leading-relaxed max-w-sm">
              Dubai’s haute floral maison crafting sculptural bouquets, velvet
              hatboxes, and architectural wedding installations inside Gate Village,
              DIFC.
            </p>
            <p className="font-arabic text-2xl text-brass-light/85">
              دار روزيلّا للأزهار الفاخرة · دبي
            </p>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.28em] text-brass-light font-sans">
              Maison
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/70">
              <li>
                <Link to="/collections" className="luxe-link hover:text-ivory">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/events" className="luxe-link hover:text-ivory">
                  Weddings &amp; Events
                </Link>
              </li>
              <li>
                <Link to="/about" className="luxe-link hover:text-ivory">
                  Our Atelier
                </Link>
              </li>
              <li>
                <Link to="/journal" className="luxe-link hover:text-ivory">
                  The Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="luxe-link hover:text-ivory">
                  Visit Boutique
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.28em] text-brass-light font-sans">
              Flagship Boutique
            </h4>
            <div className="space-y-3 text-sm text-ivory/70">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brass mt-0.5 shrink-0" strokeWidth={1.3} />
                <span>
                  Gate Village Building 04, Podium Level
                  <br />
                  DIFC, Dubai, United Arab Emirates
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brass shrink-0" strokeWidth={1.3} />
                <span>+971 4 512 8840</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brass shrink-0" strokeWidth={1.3} />
                <span>concierge@rosella.ae</span>
              </p>
              <p className="text-xs text-ivory/50 pt-1">
                Daily · 09:00 AM – 10:00 PM GST
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.28em] text-brass-light font-sans">
              Private Notes
            </h4>
            <p className="text-xs text-ivory/65 leading-relaxed">
              Receive seasonal peony alerts, limited collaborations, and private
              salon invitations in Dubai.
            </p>
            <form onSubmit={handleSubscribe} className="relative pt-1">
              {subscribed ? (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-xs text-brass-light py-3 border-b border-brass/40"
                >
                  <Check className="w-4 h-4" />
                  Welcome to the Rosella Private List.
                </motion.p>
              ) : (
                <div className="flex items-center border-b border-ivory/25 focus-within:border-brass transition-colors">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="flex-1 bg-transparent py-3 text-sm text-ivory placeholder:text-ivory/40 outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="p-2 text-brass-light hover:translate-x-1 transition-transform"
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
                  </button>
                </div>
              )}
            </form>
            <div className="flex items-center gap-4 pt-3 text-ivory/60">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] hover:text-brass-light transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.3} />
                @roselladubai
              </a>
            </div>
          </div>
        </div>

        <GoldDivider className="opacity-50" />

        {/* Monumental subtle watermark wordmark */}
        <div className="py-8 md:py-12 overflow-hidden flex items-center justify-center select-none pointer-events-none">
          <p className="font-serif text-[16vw] lg:text-[138px] leading-none tracking-[0.28em] text-ivory/[0.045] whitespace-nowrap">
            ROSELLA
          </p>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-ivory/45 tracking-[0.14em] uppercase pt-2 border-t border-ivory/10">
          <p>© {new Date().getFullYear()} Rosella Floral Maison LLC · Dubai, UAE</p>
          <p className="text-center">
            Same-Day Chilled Delivery · Zero-Foam Craft · DIFC Flagship
          </p>
          <div className="flex items-center gap-5">
            <span>AED</span>
            <span>·</span>
            <span>Visa / Apple Pay / Concierge</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
