import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import { IMAGES } from '../data/catalog';
import { RosellaLogo } from '../components/RosellaLogo';
import {
  SplitTextReveal,
  MaskReveal,
  ParallaxImage,
  RevealBlock,
  AnimatedCounter,
  GoldDivider,
} from '../components/MotionPrimitives';

const PILLARS = [
  {
    num: '01',
    title: 'Architectural Restraint',
    text: 'Negative space is as vital as every petal. We compose arrangements like museum sculptures tailored to limestone, marble, and diffused desert light.',
  },
  {
    num: '02',
    title: '48-Hour Provenance',
    text: 'Direct partnerships with volcanic highland growers in Ecuador, Holland’s historic auctions, and Kenyan estates cut transit time in half.',
  },
  {
    num: '03',
    title: 'Zero-Foam Mechanics',
    text: 'We retired synthetic floral foam completely, honoring ecology through traditional Japanese brass kenzans and natural hydration lattices.',
  },
  {
    num: '04',
    title: 'Emirati Hospitality',
    text: 'Every bouquet leaves Gate Village wrapped in silk, perfumed gently with natural mist, and sealed with hand-poured Rosella wax.',
  },
];

const ARTISANS = [
  {
    name: 'Noura Al-Suwaidi',
    role: 'Founder & Creative Director',
    bio: 'Trained in Paris before returning to Dubai to establish Rosella as a sanctuary merging haute floristry with Gulf architecture.',
    image: IMAGES.receivingBouquet,
  },
  {
    name: 'Sébastien Morel',
    role: 'Head Master Florist',
    bio: 'Former botanical lead for Place Vendôme salons, specializing in sculptural cascading orchids and oversized garden rose domes.',
    image: IMAGES.floristStudio,
  },
  {
    name: 'Amina Haddad',
    role: 'Weddings & Spatial Architect',
    bio: 'Choreographs candlelit banquets and multi-day palace installations across Dubai’s most celebrated waterfront resorts.',
    image: IMAGES.boutiqueHandoff,
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-ivory min-h-screen pt-28 md:pt-36">
      {/* Intro */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <MaskReveal>
              <p className="text-[10px] uppercase tracking-[0.34em] text-brass mb-4">
                Established in Dubai · DIFC
              </p>
            </MaskReveal>
            <SplitTextReveal
              as="h1"
              immediate
              text="The House of Rosella"
              italicWords={['Rosella']}
              className="font-serif text-[clamp(3.1rem,6.5vw,5.8rem)] leading-[0.95] font-light"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm md:text-[15px] text-taupe leading-[1.85]">
              Founded inside Gate Village’s quiet gallery corridor, Rosella was
              born from a longing for slower, deeply poetic floristry in Dubai—a
              house where rare botanicals meet refined architectural calm.
            </p>
          </div>
        </div>

        <div className="mt-14">
          <ParallaxImage
            src={IMAGES.storefront}
            alt="Rosella luxury floral boutique storefront"
            className="w-full aspect-[16/8]"
            speed={36}
          />
        </div>
      </section>

      {/* Metrics */}
      <section className="border-y border-obsidian/10 bg-alabaster/65 py-16">
        <div className="max-w-[1320px] mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-serif text-5xl text-plum font-light">
              <AnimatedCounter target={2019} />
            </p>
            <p className="text-[10px] uppercase tracking-[0.24em] text-taupe mt-2">
              Founded in Dubai
            </p>
          </div>
          <div>
            <p className="font-serif text-5xl text-plum font-light">
              <AnimatedCounter target={18} suffix="k+" />
            </p>
            <p className="text-[10px] uppercase tracking-[0.24em] text-taupe mt-2">
              Stems Curated Monthly
            </p>
          </div>
          <div>
            <p className="font-serif text-5xl text-plum font-light">
              <AnimatedCounter target={24} />
            </p>
            <p className="text-[10px] uppercase tracking-[0.24em] text-taupe mt-2">
              Partner Growers Worldwide
            </p>
          </div>
          <div>
            <p className="font-serif text-5xl text-plum font-light">
              <AnimatedCounter target={12} />
            </p>
            <p className="text-[10px] uppercase tracking-[0.24em] text-taupe mt-2">
              Master Artisans in Studio
            </p>
          </div>
        </div>
      </section>

      {/* Brand Identity & Logo Crest Showcase */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[10px] uppercase tracking-[0.32em] text-brass">
              The Brand Emblem
            </p>
            <SplitTextReveal
              text="The Arch & The Rose"
              italicWords={['Arch', 'Rose']}
              className="font-serif text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[1.06] font-light"
            />
            <p className="text-sm text-taupe leading-[1.85]">
              Our signature emblem unites two enduring symbols: the pointed
              limestone arch of classic Arabian hospitality and the layered
              symmetry of a blooming garden rose—crowned by a four-point desert
              star in burnished brass.
            </p>
            <GoldDivider className="w-24" />
            <a
              href="/rosella-logo.svg"
              download="rosella-dubai-logo.svg"
              className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.24em] text-obsidian hover:text-plum transition-colors"
            >
              <Download className="w-4 h-4 text-brass" strokeWidth={1.4} />
              <span className="luxe-link">Download Official Crest (SVG)</span>
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <RevealBlock className="bg-obsidian text-ivory p-12 flex flex-col items-center justify-center min-h-[280px] border border-obsidian">
              <RosellaLogo variant="full" tone="light" size="lg" />
              <span className="text-[9px] uppercase tracking-[0.28em] text-ivory/45 mt-6">
                Primary Evening Seal
              </span>
            </RevealBlock>
            <RevealBlock
              delay={0.12}
              className="bg-alabaster text-obsidian p-12 flex flex-col items-center justify-center min-h-[280px] border border-obsidian/10"
            >
              <RosellaLogo variant="full" tone="dark" size="lg" />
              <span className="text-[9px] uppercase tracking-[0.28em] text-taupe mt-6">
                Gallery Ivory Crest
              </span>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Craft Pillars */}
      <section className="bg-obsidian text-ivory py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="mb-16">
            <p className="text-[10px] uppercase tracking-[0.32em] text-brass-light mb-3">
              Savoir-Faire
            </p>
            <SplitTextReveal
              text="Four Pillars of Our Craft"
              italicWords={['Pillars']}
              className="font-serif text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.06] font-light"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12 border-t border-ivory/15 pt-12">
            {PILLARS.map((p, idx) => (
              <RevealBlock key={p.num} delay={idx * 0.08} className="space-y-3">
                <span className="text-[11px] tracking-[0.26em] text-brass-light">
                  {p.num}
                </span>
                <h3 className="font-serif text-3xl font-light">{p.title}</h3>
                <p className="text-sm text-ivory/68 leading-relaxed max-w-lg">
                  {p.text}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Artisans Team */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-brass mb-3">
              The Creative Hands
            </p>
            <SplitTextReveal
              text="Meet the Artisans"
              italicWords={['Artisans']}
              className="font-serif text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.05] font-light"
            />
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] hover:text-plum transition-colors"
          >
            <span className="luxe-link">Visit Gate Village Studio</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-9">
          {ARTISANS.map((person, idx) => (
            <RevealBlock key={person.name} delay={idx * 0.1} className="space-y-4">
              <div className="aspect-[4/5] overflow-hidden bg-sand">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 ease-luxe"
                />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-brass">
                  {person.role}
                </p>
                <h3 className="font-serif text-3xl font-light mt-1">
                  {person.name}
                </h3>
                <p className="text-sm text-taupe leading-relaxed mt-2">
                  {person.bio}
                </p>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>
    </div>
  );
};
