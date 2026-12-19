import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { DUBAI_VENUES, EVENTS_SHOWCASE, IMAGES } from '../data/catalog';
import {
  EASE_LUXE,
  SplitTextReveal,
  MaskReveal,
  ParallaxImage,
  RevealBlock,
  SilkMarquee,
  MagneticButton,
  PetalAmbient,
} from '../components/MotionPrimitives';

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Private Vision Dialogue',
    desc: 'Meet our creative director inside DIFC or via video to share your venue, palette, scent notes, and guest journey.',
  },
  {
    num: '02',
    title: 'Botanical Moodboard & Sample',
    desc: 'Receive architectural sketches, lighting studies, and a live centerpiece mock-up curated at our atelier.',
  },
  {
    num: '03',
    title: 'Direct Farm Procurement',
    desc: 'Stems are reserved directly with partner growers in Ecuador, Holland, and Kenya to guarantee peak bloom.',
  },
  {
    num: '04',
    title: 'White-Glove Installation',
    desc: 'Our styling team orchestrates silent overnight installation, candle lighting, and seamless post-event removal.',
  },
];

export const EventsPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    date: '',
    venue: '',
    eventType: 'Couture Wedding',
    guests: '150–300',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-ivory min-h-screen">
      {/* Dramatic dark editorial hero */}
      <section className="relative min-h-[82vh] flex items-end bg-obsidian text-ivory overflow-hidden">
        <motion.img
          initial={{ scale: 1.12 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 1.6, ease: EASE_LUXE }}
          src={IMAGES.goldArchWedding}
          alt="Luxury Dubai wedding floral arch by Rosella"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/45 to-obsidian/35" />
        <PetalAmbient count={8} />

        <div className="relative z-20 max-w-[1440px] mx-auto w-full px-6 md:px-12 lg:px-16 pb-20 pt-36">
          <MaskReveal>
            <p className="text-[10px] uppercase tracking-[0.34em] text-brass-light mb-4">
              Weddings, Galas &amp; Hospitality
            </p>
          </MaskReveal>
          <SplitTextReveal
            as="h1"
            immediate
            text="Monumental Floristry for Iconic Dubai Venues"
            italicWords={['Monumental', 'Iconic']}
            className="font-serif text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.96] font-light max-w-4xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.85, ease: EASE_LUXE }}
            className="mt-6 text-sm md:text-base text-ivory/78 max-w-xl leading-relaxed font-light"
          >
            From private seafront vows to five-star hotel lobbies and royal
            majlis celebrations, Rosella engineers fleeting beauty at grand
            architectural scale.
          </motion.p>
        </div>
      </section>

      <SilkMarquee dark items={DUBAI_VENUES} />

      {/* Featured Events Gallery */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-[10px] uppercase tracking-[0.32em] text-brass mb-3">
              Selected Commissions
            </p>
            <SplitTextReveal
              text="Recent Installations"
              italicWords={['Installations']}
              className="font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.04] font-light"
            />
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-taupe">
            2025 – 2026 Archive · UAE
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {EVENTS_SHOWCASE.map((ev, idx) => (
            <RevealBlock
              key={ev.id}
              delay={idx % 2 === 0 ? 0 : 0.12}
              className="group space-y-5"
            >
              <ParallaxImage
                src={ev.image}
                alt={ev.title}
                className="aspect-[16/11] w-full"
                speed={28}
              />
              <div className="flex items-start justify-between gap-4 border-b border-obsidian/10 pb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-brass mb-1.5">
                    {ev.type} · {ev.venue}
                  </p>
                  <h3 className="font-serif text-3xl font-light text-obsidian group-hover:text-plum transition-colors">
                    {ev.title}
                  </h3>
                  <p className="text-sm text-taupe mt-2 leading-relaxed max-w-lg">
                    {ev.description}
                  </p>
                </div>
                <div className="text-right shrink-0 text-[10px] uppercase tracking-[0.2em] text-taupe pt-1">
                  <p className="text-obsidian font-medium">{ev.stems}</p>
                  <p className="mt-1">{ev.year}</p>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* Process Timeline */}
      <section className="bg-alabaster/80 border-y border-obsidian/10 py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-[10px] uppercase tracking-[0.32em] text-brass mb-3">
              The Atelier Method
            </p>
            <SplitTextReveal
              text="From First Sketch to Final Candle"
              italicWords={['Sketch', 'Candle']}
              className="font-serif text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.06] font-light"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <RevealBlock
                key={step.num}
                delay={idx * 0.1}
                className="bg-ivory p-8 border border-obsidian/10 relative"
              >
                <span className="font-serif text-5xl text-brass/45 font-light block mb-6">
                  {step.num}
                </span>
                <h4 className="font-serif text-2xl text-obsidian mb-3">
                  {step.title}
                </h4>
                <p className="text-sm text-taupe leading-relaxed">{step.desc}</p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section
        id="inquiry"
        className="max-w-[1180px] mx-auto px-6 md:px-12 py-24 md:py-32"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[10px] uppercase tracking-[0.32em] text-brass">
              Private Consultation
            </p>
            <SplitTextReveal
              text="Begin Your Event Story"
              italicWords={['Story']}
              className="font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.04] font-light"
            />
            <p className="text-sm text-taupe leading-relaxed">
              We accept a limited number of couture weddings and luxury brand
              installations each month to ensure uncompromising attention to
              detail. Share your date and vision below.
            </p>
            <div className="pt-4 space-y-2 text-xs text-obsidian/75">
              <p className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-brass" strokeWidth={1.3} />
                Dedicated Event Director assigned within 24 hours
              </p>
              <p className="text-taupe pl-6">events@rosella.ae · +971 4 512 8840</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-alabaster/70 border border-obsidian/10 p-8 md:p-12">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-12 text-center space-y-4"
              >
                <CheckCircle2 className="w-12 h-12 text-brass mx-auto" strokeWidth={1.2} />
                <h3 className="font-serif text-4xl font-light">
                  Consultation Requested
                </h3>
                <p className="text-sm text-taupe max-w-md mx-auto">
                  Thank you, {form.name}. Our Events Director will reach out
                  within 24 hours to arrange your private tasting and floral
                  moodboard session in DIFC.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-[11px] uppercase tracking-[0.22em] text-plum underline underline-offset-4 pt-2"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                      Full Name
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum py-2.5 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum py-2.5 text-sm outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                      Event Date
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum py-2.5 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                      Occasion
                    </label>
                    <select
                      value={form.eventType}
                      onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum py-2.5 text-sm outline-none"
                    >
                      <option>Couture Wedding</option>
                      <option>Private Gala / Dinner</option>
                      <option>Luxury Brand Launch</option>
                      <option>Hotel / Hospitality Residency</option>
                      <option>Royal Majlis / Ramadan Edit</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                      Venue or Emirate
                    </label>
                    <input
                      value={form.venue}
                      onChange={(e) => setForm({ ...form, venue: e.target.value })}
                      placeholder="e.g. Bulgari Resort Dubai"
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum py-2.5 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                      Estimated Guest Count
                    </label>
                    <select
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum py-2.5 text-sm outline-none"
                    >
                      <option>Under 50</option>
                      <option>50–150</option>
                      <option>150–300</option>
                      <option>300+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                    Floral Vision &amp; Notes
                  </label>
                  <textarea
                    rows={4}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Share preferred colors, scents, architectural mood, or inspiration..."
                    className="w-full bg-ivory/70 border border-obsidian/15 focus:border-plum p-4 text-sm outline-none resize-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="w-full sm:w-auto px-10 py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.26em] hover:bg-plum transition-colors inline-flex items-center justify-center gap-3"
                >
                  <span>Request Private Proposal</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
