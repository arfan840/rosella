import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
  animate,
} from 'framer-motion';

export const EASE_LUXE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* -------------------------------------------------------------------------- */
/* Top viewport brass scroll progress line                                    */
/* -------------------------------------------------------------------------- */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-plum via-brass to-brass-light origin-left z-[70] pointer-events-none"
    />
  );
};

/* -------------------------------------------------------------------------- */
/* Masked single/multi-line editorial reveal                                  */
/* -------------------------------------------------------------------------- */
interface MaskRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

export const MaskReveal: React.FC<MaskRevealProps> = ({
  children,
  delay = 0,
  duration = 0.9,
  className = '',
  once = true,
}) => (
  <div className={`overflow-hidden ${className}`}>
    <motion.div
      initial={{ y: '108%', opacity: 0.15 }}
      whileInView={{ y: '0%', opacity: 1 }}
      viewport={{ once, margin: '-8% 0px' }}
      transition={{ duration, delay, ease: EASE_LUXE }}
    >
      {children}
    </motion.div>
  </div>
);

/* -------------------------------------------------------------------------- */
/* Word-by-word animated headline (staggered editorial rise)                  */
/* -------------------------------------------------------------------------- */
interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  italicWords?: string[];
  accentWords?: string[];
  immediate?: boolean;
}

export const SplitTextReveal: React.FC<SplitTextRevealProps> = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
  as = 'h2',
  italicWords = [],
  accentWords = [],
  immediate = false,
}) => {
  const words = text.split(' ');
  const Tag = as;

  return (
    <Tag className={`inline-block ${className}`}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,;—:!?]/g, '').toLowerCase();
        const isItalic = italicWords.some((w) => w.toLowerCase() === clean);
        const isAccent = accentWords.some((w) => w.toLowerCase() === clean);

        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-top pb-[0.08em] mr-[0.26em] last:mr-0"
          >
            <motion.span
              className={`inline-block ${isItalic ? 'italic font-light' : ''} ${
                isAccent ? 'text-plum' : ''
              }`}
              initial={{ y: '115%', opacity: 0, rotate: 1.5 }}
              {...(immediate
                ? { animate: { y: '0%', opacity: 1, rotate: 0 } }
                : {
                    whileInView: { y: '0%', opacity: 1, rotate: 0 },
                    viewport: { once: true, margin: '-8% 0px' },
                  })}
              transition={{
                duration: 0.85,
                delay: delay + idx * stagger,
                ease: EASE_LUXE,
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
};

/* -------------------------------------------------------------------------- */
/* Scroll-linked word opacity manifesto reveal                                */
/* -------------------------------------------------------------------------- */
interface ScrollManifestoProps {
  text: string;
  className?: string;
}

const ManifestoWord: React.FC<{
  word: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  range: [number, number];
}> = ({ word, progress, range }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block mr-[0.26em] transition-colors will-change-transform"
    >
      {word}
    </motion.span>
  );
};

export const ScrollManifesto: React.FC<ScrollManifestoProps> = ({
  text,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.45'],
  });
  const words = text.split(' ');

  return (
    <div ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const start = idx / words.length;
        const end = start + 1 / words.length;
        return (
          <ManifestoWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Parallax editorial image container                                         */
/* -------------------------------------------------------------------------- */
interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
}

export const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  speed = 45,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.07, 1.14]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-sand ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        loading="lazy"
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Fade-up reveal card/block                                                  */
/* -------------------------------------------------------------------------- */
interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  delay = 0,
  className = '',
  y = 28,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-8% 0px' }}
    transition={{ duration: 0.85, delay, ease: EASE_LUXE }}
    className={className}
  >
    {children}
  </motion.div>
);

/* -------------------------------------------------------------------------- */
/* Magnetic luxury button wrapper                                             */
/* -------------------------------------------------------------------------- */
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.25,
  onClick,
  type = 'button',
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18 });
  const springY = useSpring(y, { stiffness: 220, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {children}
    </motion.button>
  );
};

/* -------------------------------------------------------------------------- */
/* Animated hairline brass divider                                            */
/* -------------------------------------------------------------------------- */
export const GoldDivider: React.FC<{ className?: string; center?: boolean }> = ({
  className = '',
  center = false,
}) => (
  <motion.div
    initial={{ scaleX: 0, opacity: 0 }}
    whileInView={{ scaleX: 1, opacity: 1 }}
    viewport={{ once: true, margin: '-5% 0px' }}
    transition={{ duration: 1.0, ease: EASE_LUXE }}
    style={{ transformOrigin: center ? 'center' : 'left' }}
    className={`h-[1px] bg-gradient-to-r from-brass/20 via-brass to-brass/20 ${className}`}
  />
);

/* -------------------------------------------------------------------------- */
/* Infinite horizontal silk marquee                                           */
/* -------------------------------------------------------------------------- */
interface SilkMarqueeProps {
  items: string[];
  className?: string;
  dark?: boolean;
}

export const SilkMarquee: React.FC<SilkMarqueeProps> = ({
  items,
  className = '',
  dark = false,
}) => {
  const track = [...items, ...items, ...items, ...items];
  return (
    <div
      className={`overflow-hidden whitespace-nowrap select-none py-4 border-y ${
        dark
          ? 'bg-obsidian text-ivory/85 border-brass/20'
          : 'bg-alabaster text-obsidian/80 border-obsidian/10'
      } ${className}`}
    >
      <div className="inline-flex items-center animate-marquee hover:[animation-play-state:paused]">
        {track.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center text-[11px] uppercase tracking-[0.3em] font-sans mx-8"
          >
            <span>{item}</span>
            <span className="ml-16 w-1.5 h-1.5 rotate-45 bg-brass inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Animated metric counter                                                    */
/* -------------------------------------------------------------------------- */
interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  prefix = '',
  duration = 1.8,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration,
      ease: EASE_LUXE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

/* -------------------------------------------------------------------------- */
/* Subtle floating rose petal ambient dots (hero / dark banners)              */
/* -------------------------------------------------------------------------- */
export const PetalAmbient: React.FC<{ count?: number }> = ({ count = 9 }) => {
  const petals = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(i * 13 + 7) % 94}%`,
    delay: (i * 1.1) % 7,
    duration: 13 + (i % 5) * 3,
    size: 6 + (i % 4) * 3,
    drift: i % 2 === 0 ? 45 : -45,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {petals.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: '-8%', x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: '112%',
            x: [0, p.drift, -p.drift * 0.5, 0],
            opacity: [0, 0.35, 0.25, 0],
            rotate: [0, 120, 260, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{ left: p.left, width: p.size, height: p.size * 1.45 }}
          className="absolute -top-6 rounded-[60%_40%_60%_40%] bg-gradient-to-br from-blush/50 to-brass/25 blur-[0.5px]"
        />
      ))}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Refined desktop cursor aura                                                */
/* -------------------------------------------------------------------------- */
export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 160, damping: 24 });
  const ringY = useSpring(mouseY, { stiffness: 160, damping: 24 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest('a, button, [data-cursor="hover"]')));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hovering ? 46 : 26,
          height: hovering ? 46 : 26,
          opacity: hovering ? 0.85 : 0.4,
          borderColor: hovering ? '#5E2331' : '#B5935A',
        }}
        transition={{ duration: 0.28, ease: EASE_LUXE }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border pointer-events-none z-[100] hidden lg:block"
      />
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{ scale: hovering ? 0.4 : 1 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass pointer-events-none z-[100] hidden lg:block"
      />
    </>
  );
};
