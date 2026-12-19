import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Clock } from 'lucide-react';
import { JOURNAL_POSTS, JournalPost } from '../data/catalog';
import {
  EASE_LUXE,
  MaskReveal,
  SplitTextReveal,
  RevealBlock,
} from '../components/MotionPrimitives';

export const JournalPage: React.FC = () => {
  const [activePost, setActivePost] = useState<JournalPost | null>(null);

  return (
    <div className="bg-ivory min-h-screen pt-28 md:pt-36">
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pb-28">
        <div className="max-w-3xl mb-16">
          <MaskReveal>
            <p className="text-[10px] uppercase tracking-[0.34em] text-brass mb-3">
              Editorial Essays &amp; Notes
            </p>
          </MaskReveal>
          <SplitTextReveal
            as="h1"
            immediate
            text="The Rosella Journal"
            italicWords={['Journal']}
            className="font-serif text-[clamp(3rem,6vw,5.4rem)] leading-[0.98] font-light"
          />
          <p className="mt-5 text-sm md:text-[15px] text-taupe leading-relaxed max-w-xl">
            Reflections on seasonal floral styling, fragrance pairing inside
            Dubai homes, zero-foam craft, and the growers who cultivate our
            rarest blooms.
          </p>
        </div>

        {/* Featured Lead Story */}
        <RevealBlock className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-20 mb-20 border-b border-obsidian/10">
          <div
            onClick={() => setActivePost(JOURNAL_POSTS[0])}
            className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-sand cursor-pointer group"
            data-cursor="hover"
          >
            <img
              src={JOURNAL_POSTS[0].image}
              alt={JOURNAL_POSTS[0].title}
              className="w-full h-full object-cover transition-transform duration-1000 ease-luxe group-hover:scale-105"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[10px] uppercase tracking-[0.26em] text-brass">
              {JOURNAL_POSTS[0].category} · {JOURNAL_POSTS[0].date}
            </p>
            <h2
              onClick={() => setActivePost(JOURNAL_POSTS[0])}
              className="font-serif text-4xl md:text-5xl font-light leading-[1.08] cursor-pointer hover:text-plum transition-colors"
            >
              {JOURNAL_POSTS[0].title}
            </h2>
            <p className="text-sm text-taupe leading-relaxed">
              {JOURNAL_POSTS[0].excerpt}
            </p>
            <button
              onClick={() => setActivePost(JOURNAL_POSTS[0])}
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-obsidian hover:text-plum transition-colors group"
            >
              <span className="luxe-link">Read Essay</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </RevealBlock>

        {/* Remaining Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-9 gap-y-14">
          {JOURNAL_POSTS.slice(1).map((post, idx) => (
            <RevealBlock
              key={post.id}
              delay={idx * 0.1}
              className="group cursor-pointer flex flex-col"
            >
              <div
                onClick={() => setActivePost(post)}
                className="flex-1 flex flex-col"
                data-cursor="hover"
              >
                <div className="aspect-[4/5] overflow-hidden bg-sand mb-5">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-luxe group-hover:scale-105"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-brass mb-2">
                  {post.category} · {post.readTime}
                </p>
                <h3 className="font-serif text-3xl font-light leading-snug group-hover:text-plum transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-taupe mt-2.5 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <span className="mt-auto pt-5 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-obsidian group-hover:text-plum">
                  Read Story <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* Slide-over Article Reader Drawer */}
      <AnimatePresence>
        {activePost && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePost(null)}
              className="fixed inset-0 z-[80] bg-obsidian/60 backdrop-blur-sm"
            />
            <motion.article
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.6, ease: EASE_LUXE }}
              className="fixed top-0 right-0 bottom-0 z-[90] w-full max-w-2xl bg-ivory overflow-y-auto shadow-2xl"
            >
              <div className="sticky top-0 z-10 bg-ivory/95 backdrop-blur-md px-8 py-5 border-b border-obsidian/10 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.26em] text-brass">
                  {activePost.category} · {activePost.date}
                </span>
                <button
                  onClick={() => setActivePost(null)}
                  aria-label="Close article"
                  className="p-1.5 text-obsidian/70 hover:text-plum transition-colors"
                >
                  <X className="w-5 h-5" strokeWidth={1.3} />
                </button>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden bg-sand">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="px-8 md:px-12 py-12 space-y-7">
                <h2 className="font-serif text-4xl md:text-5xl font-light leading-[1.08] text-obsidian">
                  {activePost.title}
                </h2>
                <p className="inline-flex items-center gap-2 text-xs text-taupe uppercase tracking-[0.18em]">
                  <Clock className="w-3.5 h-3.5 text-brass" />
                  {activePost.readTime}
                </p>

                <blockquote className="font-serif italic text-2xl text-plum border-l-2 border-brass pl-6 py-1 leading-snug">
                  “{activePost.quote}”
                </blockquote>

                <div className="space-y-5 text-[15px] text-obsidian/80 leading-[1.9]">
                  {activePost.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </motion.article>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
