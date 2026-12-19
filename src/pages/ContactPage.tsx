import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  CheckCircle2,
  Truck,
} from 'lucide-react';
import { DELIVERY_ZONES, IMAGES } from '../data/catalog';
import {
  MaskReveal,
  SplitTextReveal,
  RevealBlock,
  MagneticButton,
  GoldDivider,
} from '../components/MotionPrimitives';

export const ContactPage: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [dubaiHour, setDubaiHour] = useState(14);
  const [dubaiClock, setDubaiClock] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Bespoke Bouquet Order',
    message: '',
  });

  useEffect(() => {
    try {
      const hourStr = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Dubai',
        hour: '2-digit',
        hour12: false,
      }).format(new Date());
      setDubaiHour(parseInt(hourStr, 10));
      setDubaiClock(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Dubai',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
          .format(new Date())
          .toUpperCase()
      );
    } catch {
      setDubaiClock('GST');
    }
  }, []);

  const isOpen = dubaiHour >= 9 && dubaiHour < 22;

  return (
    <div className="bg-ivory min-h-screen pt-28 md:pt-36">
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-24">
        <div className="max-w-3xl mb-16">
          <MaskReveal>
            <p className="text-[10px] uppercase tracking-[0.34em] text-brass mb-3">
              Flagship Salon · DIFC, Dubai
            </p>
          </MaskReveal>
          <SplitTextReveal
            as="h1"
            immediate
            text="Visit the Atelier"
            italicWords={['Atelier']}
            className="font-serif text-[clamp(3rem,6vw,5.4rem)] leading-[0.98] font-light"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Boutique Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="aspect-[16/11] overflow-hidden bg-sand">
              <img
                src={IMAGES.boutiqueDisplay}
                alt="Rosella DIFC boutique interior"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="inline-flex items-center gap-3 px-4 py-2 bg-alabaster border border-obsidian/10 text-[11px] uppercase tracking-[0.2em]">
              <span
                className={`w-2 h-2 rounded-full ${
                  isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-brass'
                }`}
              />
              <span>
                {isOpen ? 'Boutique Open Now' : 'Opening 09:00 AM GST'} ·{' '}
                {dubaiClock} Dubai
              </span>
            </div>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-brass mt-1 shrink-0" strokeWidth={1.3} />
                <div>
                  <p className="font-medium text-obsidian">
                    Gate Village Building 04, Podium Level
                  </p>
                  <p className="text-taupe">
                    Dubai International Financial Centre (DIFC), Dubai, UAE
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-brass mt-1 shrink-0" strokeWidth={1.3} />
                <div>
                  <p className="font-medium text-obsidian">Opening Hours</p>
                  <p className="text-taupe">
                    Monday – Sunday · 09:00 AM to 10:00 PM GST
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-brass mt-1 shrink-0" strokeWidth={1.3} />
                <div>
                  <p className="font-medium text-obsidian">Concierge &amp; WhatsApp</p>
                  <p className="text-taupe">+971 4 512 8840 · +971 50 884 1920</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-brass mt-1 shrink-0" strokeWidth={1.3} />
                <div>
                  <p className="font-medium text-obsidian">Direct Mail</p>
                  <p className="text-taupe">concierge@rosella.ae</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-alabaster/70 border border-obsidian/10 p-8 md:p-12">
            <h2 className="font-serif text-3xl md:text-4xl font-light mb-2">
              Message Our Concierge
            </h2>
            <p className="text-sm text-taupe mb-8">
              Inquire about rare seasonal stems, private villa subscriptions,
              corporate gifting, or bespoke same-day commissions.
            </p>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-12 text-center space-y-4"
              >
                <CheckCircle2 className="w-12 h-12 text-brass mx-auto" strokeWidth={1.2} />
                <h3 className="font-serif text-4xl font-light">Message Received</h3>
                <p className="text-sm text-taupe max-w-md mx-auto">
                  Thank you, {form.name}. A senior Rosella florist in DIFC will
                  reply personally within two hours during boutique hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="text-[11px] uppercase tracking-[0.22em] text-plum underline underline-offset-4 pt-2"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-6"
              >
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
                      Phone / WhatsApp
                    </label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+971 50 ..."
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum py-2.5 text-sm outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                      Inquiry Subject
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-transparent border-b border-obsidian/25 focus:border-plum py-2.5 text-sm outline-none"
                    >
                      <option>Bespoke Bouquet Order</option>
                      <option>Weekly Home / Yacht Subscription</option>
                      <option>Corporate &amp; Hospitality</option>
                      <option>Same-Day VIP Delivery</option>
                      <option>Press &amp; Collaborations</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-2">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about the occasion, preferred blooms, or delivery neighborhood..."
                    className="w-full bg-ivory/80 border border-obsidian/15 focus:border-plum p-4 text-sm outline-none resize-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="px-10 py-4 bg-obsidian text-ivory text-[11px] uppercase tracking-[0.26em] hover:bg-plum transition-colors inline-flex items-center gap-3"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.4} />
                </MagneticButton>
              </form>
            )}
          </div>
        </div>

        {/* Delivery Zones Table */}
        <RevealBlock className="mt-24 pt-16 border-t border-obsidian/10">
          <div className="flex items-center gap-3 mb-8">
            <Truck className="w-5 h-5 text-brass" strokeWidth={1.3} />
            <h2 className="font-serif text-3xl md:text-4xl font-light">
              Emirates Chilled Delivery Guide
            </h2>
          </div>
          <GoldDivider className="mb-4" />
          <div className="divide-y divide-obsidian/10">
            {DELIVERY_ZONES.map((z) => (
              <div
                key={z.area}
                className="py-5 grid grid-cols-1 sm:grid-cols-3 gap-2 items-center text-sm"
              >
                <p className="font-serif text-2xl text-obsidian">{z.area}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-plum">
                  {z.window}
                </p>
                <p className="text-xs text-taupe sm:text-right">{z.fee}</p>
              </div>
            ))}
          </div>
        </RevealBlock>
      </section>
    </div>
  );
};
