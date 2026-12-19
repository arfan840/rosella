import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  Truck,
  Flower2,
  Crown,
} from 'lucide-react';
import {
  IMAGES,
  PRODUCTS,
  TESTIMONIALS,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { RosellaCrest } from '../components/RosellaLogo';
import {
  EASE_LUXE,
  SplitTextReveal,
  MaskReveal,
  ScrollManifesto,
  ParallaxImage,
  RevealBlock,
  SilkMarquee,
  GoldDivider,
  MagneticButton,
  PetalAmbient,
  AnimatedCounter,
} from '../components/MotionPrimitives';

const SERVICES = [
  {
    num: '01',
    icon: Flower2,
    title: 'Bespoke Bouquets',
    desc: 'Rare Ecuadorian garden roses, peonies, and cascading orchids hand-tied to order in Gate Village.',
    link: '/collections',
  },
  {
    num: '02',
    icon: Crown,
    title: 'Couture Weddings',
    desc: 'Monumental floral arches, mirrored banquet tables, and palace-scale installations across Dubai.',
    link: '/events',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Weekly Atelier',
    desc: 'Curated architectural vessels refreshed every Monday for residences, yachts, and luxury lobbies.',
    link: '/contact',
  },
  {
    num: '04',
    icon: Truck,
    title: 'White-Glove Delivery',
    desc: 'Chilled 4°C private couriers delivering across DIFC, Palm Jumeirah & Emirates Hills within 90 minutes.',
    link: '/contact',
  },
];

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.04, 1.16]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.7], [1, 0]);
  const heroContentY = useTransform(heroScroll, [0, 0.7], [0, 50]);

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [dubaiTime, setDubaiTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Dubai',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setDubaiTime(formatted.toUpperCase());
      } catch {
        setDubaiTime('DUBAI GST');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(t);
  }, []);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="bg-ivory">
      {/* ------------------------------------------------------------------ */}
      {/* 1. CINEMATIC FULL-BLEED HERO                                       */}
      {/* ------------------------------------------------------------------ */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] flex items-end overflow-hidden bg-obsidian text-ivory"
      >
        <motion.div
          style={{ y: heroImgY, scale: heroImgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={IMAGES.heroArch}
            alt="Rosella Dubai sculptural ivory floral arrangement with warm candlelight"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/88 via-obsidian/42 to-obsidian/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-obsidian/20 to-transparent" />
        </motion.div>

        <PetalAmbient count={10} />

        {/* Subtle rotating crest watermark on right */}
        <motion.div
          initial={{ opacity: 0, rotate: -15 }}
          animate={{ opacity: 0.14, rotate: 0 }}
          transition={{ duration: 1.6, delay: 0.6, ease: EASE_LUXE }}
          className="hidden lg:block absolute right-14 top-1/2 -translate-y-1/2 pointer-events-none z-10"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          >
            <RosellaCrest tone="brass" className="w-[340px] h-[340px]" />
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: heroContentOpacity, y: heroContentY }}
          className="relative z-20 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-16 md:pb-24 pt-36"
        >
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: EASE_LUXE }}
              className="inline-flex items-center gap-3 text-[10px] md:text-[11px] uppercase tracking-[0.34em] text-brass-light mb-6"
            >
              <span className="w-8 h-[1px] bg-brass-light" />
              <span>Haute Floral Maison · Gate Village, DIFC</span>
            </motion.div>

            <h1 className="font-serif text-[clamp(3.2rem,7.8vw,6.8rem)] leading-[0.94] font-light tracking-[-0.015em] text-ivory">
              <SplitTextReveal
                as="span"
                text="Poetry Sculpted"
                immediate
                delay={0.25}
                stagger={0.08}
                className="block"
              />
              <SplitTextReveal
                as="span"
                text="in Living Blooms."
                italicWords={['Living', 'Blooms']}
                immediate
                delay={0.45}
                stagger={0.08}
                className="block text-blush"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.72, ease: EASE_LUXE }}
              className="mt-7 text-sm md:text-base text-ivory/78 leading-relaxed max-w-xl font-light"
            >
              From rare Ecuadorian velvet roses to monumental Dubai wedding
              architecture — each Rosella commission is crafted by hand and
              delivered chilled within ninety minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9, ease: EASE_LUXE }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <Link to="/collections">
                <MagneticButton className="px-8 py-4 bg-ivory text-obsidian text-[11px] uppercase tracking-[0.26em] hover:bg-brass-light transition-colors inline-flex items-center gap-3 group">
                  <span>Shop Collections</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
                </MagneticButton>
              </Link>

              <Link
                to="/events"
                className="px-8 py-4 border border-ivory/40 text-ivory text-[11px] uppercase tracking-[0.26em] hover:border-brass-light hover:text-brass-light transition-colors backdrop-blur-sm"
              >
                Weddings &amp; Galas
              </Link>
            </motion.div>
          </div>

          {/* Live Dubai status strip inside bottom right of hero */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.9 }}
            className="hidden md:flex items-center justify-between border-t border-ivory/15 mt-14 pt-5 text-[10px] uppercase tracking-[0.26em] text-ivory/65"
          >
            <div className="flex items-center gap-3">
              <Clock className="w-3.5 h-3.5 text-brass-light" strokeWidth={1.3} />
              <span>Dubai Atelier · {dubaiTime}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Accepting Same-Day Orders</span>
            </div>

            <div className="flex items-center gap-3">
              <span>Scroll to discover</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-block w-[1px] h-5 bg-brass-light"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. INFINITE SILK MARQUEE                                           */}
      {/* ------------------------------------------------------------------ */}
      <SilkMarquee
        dark
        items={[
          'Same-Day Dubai Delivery',
          'Gate Village 04 · DIFC',
          'Couture Weddings & Galas',
          'Ecuadorian Velvet Roses',
          'Zero-Foam Craftsmanship',
          'Private Residence Subscriptions',
        ]}
      />

      {/* ------------------------------------------------------------------ */}
      {/* 3. SCROLL-REVEAL MANIFESTO                                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-24 md:py-36 px-6 md:px-12 lg:px-16 max-w-[1320px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-3 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-brass">
              The Philosophy
            </p>
            <p className="font-arabic text-2xl text-plum">فلسفة روزيلّا</p>
            <GoldDivider className="w-16 mt-4" />
          </div>

          <div className="lg:col-span-9">
            <ScrollManifesto
              text="We believe flowers are ephemeral architecture. Shaped by Parisian restraint and the luminous warmth of Dubai, every Rosella creation pauses time — turning quiet residences and grand celebrations into living galleries."
              className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.18] font-light text-obsidian"
            />
            <RevealBlock delay={0.2} className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-obsidian/10 pt-10">
              <div>
                <p className="font-serif text-4xl md:text-5xl text-plum font-light">
                  <AnimatedCounter target={48} suffix="h" />
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-taupe mt-2">
                  Farm to DIFC Vault
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl md:text-5xl text-plum font-light">
                  <AnimatedCounter target={340} suffix="+" />
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-taupe mt-2">
                  Dubai Galas Styled
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl md:text-5xl text-plum font-light">
                  <AnimatedCounter target={90} suffix="m" />
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-taupe mt-2">
                  Express City Courier
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl md:text-5xl text-plum font-light">
                  <AnimatedCounter target={100} suffix="%" />
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-taupe mt-2">
                  Zero-Foam Mechanics
                </p>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 4. SIGNATURE COLLECTIONS GRID                                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 md:py-28 bg-alabaster/70 border-y border-obsidian/8">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-18">
            <div>
              <MaskReveal>
                <p className="text-[10px] uppercase tracking-[0.32em] text-brass mb-3">
                  Curated Edit · Season 2026
                </p>
              </MaskReveal>
              <SplitTextReveal
                text="Signature Creations"
                italicWords={['Creations']}
                className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] font-light"
              />
            </div>

            <Link
              to="/collections"
              className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.25em] text-obsidian hover:text-plum transition-colors group"
            >
              <span className="luxe-link">View All 12 Creations</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.4} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 5. PARALLAX EDITORIAL LOOKBOOK SPLIT                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-24 md:py-36 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative">
            <ParallaxImage
              src={IMAGES.goldArchWedding}
              alt="Rosella couture wedding floral arch in Dubai"
              className="aspect-[4/5] w-full"
              speed={38}
            />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.25, ease: EASE_LUXE }}
              className="hidden sm:block absolute -bottom-10 -right-8 w-56 aspect-square border-8 border-ivory shadow-2xl overflow-hidden bg-sand"
            >
              <img
                src={IMAGES.floristHands}
                alt="Master florist arranging garden roses"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 space-y-7 pt-6 lg:pt-0">
            <MaskReveal>
              <p className="text-[10px] uppercase tracking-[0.32em] text-brass">
                Weddings &amp; Private Galas
              </p>
            </MaskReveal>

            <SplitTextReveal
              text="Architecture Written in Petals"
              italicWords={['Architecture', 'Petals']}
              className="font-serif text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.06] font-light"
            />

            <RevealBlock delay={0.15}>
              <p className="text-sm md:text-[15px] text-taupe leading-[1.85]">
                From intimate candlelit soirées overlooking Jumeirah Bay to
                multi-day palace celebrations with over 14,000 fresh stems, our
                in-house architects, lighting designers, and master florists
                translate emotion into unforgettable spaces.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.25} className="space-y-3 pt-2 border-t border-obsidian/10">
              {[
                'Bulgari Resort Dubai · Seafront Ceremonies',
                'Atlantis The Royal · Mirror Banquet Styling',
                'Armani Hotel · Private Haute-Couture Launches',
              ].map((line) => (
                <p key={line} className="text-xs uppercase tracking-[0.18em] text-obsidian/75 flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rotate-45 bg-brass shrink-0" />
                  {line}
                </p>
              ))}
            </RevealBlock>

            <RevealBlock delay={0.35} className="pt-3">
              <Link to="/events">
                <MagneticButton className="px-8 py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.26em] hover:bg-plum transition-colors inline-flex items-center gap-3 group">
                  <span>Request Private Consultation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
                </MagneticButton>
              </Link>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 6. ATELIER SERVICES INDEX                                          */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 md:py-28 bg-obsidian text-ivory relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(94,35,49,0.28),transparent_55%)] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-[10px] uppercase tracking-[0.32em] text-brass-light mb-3">
                The House Services
              </p>
              <SplitTextReveal
                text="Crafted for Every Gesture"
                italicWords={['Gesture']}
                className="font-serif text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.05] font-light"
              />
            </div>
            <p className="text-sm text-ivory/65 max-w-sm leading-relaxed">
              Every commission leaves our cooled marble studio accompanied by a
              hand-calligraphed note, brass care instructions, and wax seal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-ivory/15">
            {SERVICES.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <motion.div
                  key={svc.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.75, ease: EASE_LUXE }}
                  className="group border-b lg:border-b-0 sm:odd:border-r lg:border-r last:border-r-0 border-ivory/15 p-8 md:p-9 hover:bg-ivory/[0.04] transition-colors flex flex-col justify-between min-h-[290px]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-10">
                      <span className="text-[11px] font-sans tracking-[0.25em] text-brass-light">
                        {svc.num}
                      </span>
                      <Icon className="w-5 h-5 text-brass-light/80 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.25} />
                    </div>
                    <h3 className="font-serif text-3xl font-light text-ivory mb-3">
                      {svc.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-ivory/65">
                      {svc.desc}
                    </p>
                  </div>
                  <Link
                    to={svc.link}
                    className="mt-8 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-brass-light group-hover:translate-x-1 transition-transform"
                  >
                    <span>Discover</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.4} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 7. TESTIMONIALS CAROUSEL                                           */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-24 md:py-32 max-w-[1000px] mx-auto px-6 md:px-12 text-center">
        <p className="text-[10px] uppercase tracking-[0.32em] text-brass mb-8">
          Private Voices · Dubai
        </p>

        <div className="min-h-[210px] flex flex-col items-center justify-center relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonialIdx}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.65, ease: EASE_LUXE }}
              className="space-y-7"
            >
              <blockquote className="font-serif italic text-[clamp(1.65rem,3.3vw,2.6rem)] leading-[1.32] font-light text-obsidian">
                “{TESTIMONIALS[testimonialIdx].quote}”
              </blockquote>
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-plum font-medium">
                  {TESTIMONIALS[testimonialIdx].author}
                </p>
                <p className="text-[11px] text-taupe mt-1 tracking-[0.1em]">
                  {TESTIMONIALS[testimonialIdx].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            onClick={() =>
              setTestimonialIdx(
                (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
              )
            }
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full border border-obsidian/20 flex items-center justify-center hover:border-plum hover:text-plum transition-colors"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={1.3} />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setTestimonialIdx(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className={`h-[2px] transition-all duration-500 ${
                  idx === testimonialIdx ? 'w-10 bg-plum' : 'w-4 bg-obsidian/20'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() =>
              setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
            }
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full border border-obsidian/20 flex items-center justify-center hover:border-plum hover:text-plum transition-colors"
          >
            <ChevronRight className="w-4 h-4" strokeWidth={1.3} />
          </button>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 8. EDITORIAL CTA BANNER                                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden py-24 md:py-32 bg-plum text-ivory">
        <img
          src={IMAGES.crimsonRoses}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-22 mix-blend-luminosity scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-plum/75 to-obsidian/80" />
        <PetalAmbient count={6} />

        <div className="relative z-20 max-w-[960px] mx-auto px-6 text-center space-y-7">
          <p className="text-[10px] uppercase tracking-[0.34em] text-brass-light">
            Bespoke Commissions · Dubai
          </p>
          <SplitTextReveal
            text="Let Us Compose Something Unforgettable"
            italicWords={['Something', 'Unforgettable']}
            className="font-serif text-[clamp(2.4rem,5.5vw,4.8rem)] leading-[1.02] font-light"
          />
          <p className="text-sm md:text-base text-ivory/75 max-w-lg mx-auto font-light">
            Speak directly with a master florist for custom rare stems, yacht
            styling, or same-day VIP gifting across the Emirates.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <MagneticButton className="px-9 py-4 bg-ivory text-obsidian text-[11px] uppercase tracking-[0.26em] hover:bg-brass-light transition-colors">
                Contact Concierge
              </MagneticButton>
            </Link>
            <Link
              to="/collections"
              className="px-9 py-4 border border-ivory/40 text-ivory text-[11px] uppercase tracking-[0.26em] hover:border-brass-light hover:text-brass-light transition-colors"
            >
              Browse Creations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
