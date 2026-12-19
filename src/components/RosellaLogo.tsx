import React from 'react';
import { motion, Variants } from 'framer-motion';

interface RosellaLogoProps {
  variant?: 'full' | 'horizontal' | 'mark' | 'wordmark';
  tone?: 'dark' | 'light' | 'brass';
  animated?: boolean;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const EASE_LUXE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const RosellaCrest: React.FC<{
  tone?: 'dark' | 'light' | 'brass';
  animated?: boolean;
  className?: string;
}> = ({ tone = 'dark', animated = false, className = 'w-10 h-10' }) => {
  const strokeMain =
    tone === 'light' ? '#FBF8F3' : tone === 'brass' ? '#B5935A' : '#1A1513';
  const strokeAccent =
    tone === 'light' ? '#D4B782' : tone === 'brass' ? '#E8CFC7' : '#B5935A';
  const petalStroke =
    tone === 'light' ? '#E8CFC7' : tone === 'brass' ? '#FBF8F3' : '#5E2331';

  const lineVariants: Variants = {
    hidden: { strokeDashoffset: 1, opacity: 0 },
    visible: (custom: { delay: number; duration: number }) => ({
      strokeDashoffset: 0,
      opacity: 1,
      transition: {
        strokeDashoffset: { duration: custom.duration, delay: custom.delay, ease: EASE_LUXE },
        opacity: { duration: 0.35, delay: custom.delay },
      },
    }),
  };

  return (
    <motion.svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
      initial={animated ? 'hidden' : 'visible'}
      animate="visible"
    >
      {/* Outer hairline medallion */}
      <motion.circle
        cx="60"
        cy="60"
        r="54"
        pathLength={1}
        strokeDasharray={1}
        stroke={strokeAccent}
        strokeWidth="1.15"
        strokeOpacity="0.9"
        variants={lineVariants}
        custom={{ delay: 0.05, duration: 1.1 }}
      />
      <motion.circle
        cx="60"
        cy="60"
        r="49"
        pathLength={1}
        strokeDasharray={1}
        stroke={strokeAccent}
        strokeWidth="0.6"
        strokeOpacity="0.45"
        variants={lineVariants}
        custom={{ delay: 0.18, duration: 1.0 }}
      />
      {/* Architectural Dubai arch */}
      <motion.path
        d="M32 91V56C32 36 46 25 60 20C74 25 88 36 88 56V91"
        pathLength={1}
        strokeDasharray={1}
        stroke={strokeMain}
        strokeWidth="1.15"
        strokeLinecap="round"
        variants={lineVariants}
        custom={{ delay: 0.25, duration: 1.0 }}
      />
      {/* Top 4-point star diamond */}
      <motion.path
        d="M60 11L62 16L67 18L62 20L60 25L58 20L53 18L58 16L60 11Z"
        fill={strokeAccent}
        variants={{
          hidden: { scale: 0, opacity: 0 },
          visible: {
            scale: 1,
            opacity: 1,
            transition: { duration: 0.6, delay: 0.75, ease: EASE_LUXE },
          },
        }}
        style={{ transformOrigin: '60px 18px' }}
      />
      {/* Center blooming rose chalice */}
      <motion.path
        d="M60 34C50 40 45 52 50 62C54 70 66 70 70 62C75 52 70 40 60 34Z"
        pathLength={1}
        strokeDasharray={1}
        stroke={petalStroke}
        strokeWidth="1.35"
        strokeLinejoin="round"
        variants={lineVariants}
        custom={{ delay: 0.45, duration: 0.9 }}
      />
      {/* Inner spiral petal */}
      <motion.path
        d="M60 40C54 44 52 52 55 58C57 62 63 62 65 58C68 52 66 44 60 40Z"
        pathLength={1}
        strokeDasharray={1}
        stroke={strokeAccent}
        strokeWidth="1.1"
        strokeLinejoin="round"
        variants={lineVariants}
        custom={{ delay: 0.6, duration: 0.8 }}
      />
      {/* Outer cradling petals */}
      <motion.path
        d="M49 51C42 49 38 56 43 63C47 69 54 70 60 68"
        pathLength={1}
        strokeDasharray={1}
        stroke={petalStroke}
        strokeWidth="1.2"
        strokeLinecap="round"
        variants={lineVariants}
        custom={{ delay: 0.55, duration: 0.85 }}
      />
      <motion.path
        d="M71 51C78 49 82 56 77 63C73 69 66 70 60 68"
        pathLength={1}
        strokeDasharray={1}
        stroke={petalStroke}
        strokeWidth="1.2"
        strokeLinecap="round"
        variants={lineVariants}
        custom={{ delay: 0.55, duration: 0.85 }}
      />
      {/* Stem */}
      <motion.path
        d="M60 68V97"
        pathLength={1}
        strokeDasharray={1}
        stroke={strokeAccent}
        strokeWidth="1.2"
        strokeLinecap="round"
        variants={lineVariants}
        custom={{ delay: 0.7, duration: 0.6 }}
      />
      {/* Left leaf */}
      <motion.path
        d="M60 82C52 80 46 75 45 70C52 71 57 75 60 82Z"
        pathLength={1}
        strokeDasharray={1}
        stroke={strokeMain}
        strokeWidth="1.1"
        strokeLinejoin="round"
        variants={lineVariants}
        custom={{ delay: 0.8, duration: 0.6 }}
      />
      {/* Right leaf */}
      <motion.path
        d="M60 87C68 85 74 80 75 75C68 76 63 80 60 87Z"
        pathLength={1}
        strokeDasharray={1}
        stroke={strokeMain}
        strokeWidth="1.1"
        strokeLinejoin="round"
        variants={lineVariants}
        custom={{ delay: 0.85, duration: 0.6 }}
      />
    </motion.svg>
  );
};

export const RosellaLogo: React.FC<RosellaLogoProps> = ({
  variant = 'horizontal',
  tone = 'dark',
  animated = false,
  className = '',
  size = 'md',
}) => {
  const textColor =
    tone === 'light'
      ? 'text-ivory'
      : tone === 'brass'
      ? 'text-brass'
      : 'text-obsidian';
  const subColor =
    tone === 'light'
      ? 'text-brass-light'
      : tone === 'brass'
      ? 'text-blush'
      : 'text-brass';

  const sizeMap = {
    sm: { crest: 'w-8 h-8', title: 'text-lg tracking-[0.26em]', sub: 'text-[8px] tracking-[0.36em]' },
    md: { crest: 'w-10 h-10', title: 'text-[22px] tracking-[0.28em]', sub: 'text-[8.5px] tracking-[0.4em]' },
    lg: { crest: 'w-14 h-14', title: 'text-3xl tracking-[0.3em]', sub: 'text-[10px] tracking-[0.44em]' },
    xl: { crest: 'w-24 h-24', title: 'text-5xl md:text-6xl tracking-[0.32em]', sub: 'text-xs tracking-[0.48em]' },
  }[size];

  if (variant === 'mark') {
    return (
      <span className={`inline-flex items-center justify-center ${className}`}>
        <RosellaCrest tone={tone} animated={animated} className={sizeMap.crest} />
      </span>
    );
  }

  if (variant === 'wordmark') {
    return (
      <span className={`inline-flex flex-col items-center leading-none ${className}`}>
        <span className={`font-serif font-normal uppercase ${textColor} ${sizeMap.title}`}>
          ROSELLA
        </span>
        <span className={`font-sans uppercase mt-1 ${subColor} ${sizeMap.sub}`}>
          DUBAI
        </span>
      </span>
    );
  }

  if (variant === 'full') {
    return (
      <span className={`inline-flex flex-col items-center gap-3 select-none ${className}`}>
        <RosellaCrest tone={tone} animated={animated} className={sizeMap.crest} />
        <span className="flex flex-col items-center leading-none text-center">
          <motion.span
            initial={animated ? { opacity: 0, letterSpacing: '0.5em' } : false}
            animate={animated ? { opacity: 1, letterSpacing: '0.32em' } : undefined}
            transition={{ duration: 1.0, delay: 0.45, ease: EASE_LUXE }}
            className={`font-serif font-normal uppercase ${textColor} ${sizeMap.title}`}
          >
            ROSELLA
          </motion.span>
          <motion.span
            initial={animated ? { opacity: 0, y: 6 } : false}
            animate={animated ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE_LUXE }}
            className={`font-sans uppercase mt-2 ${subColor} ${sizeMap.sub}`}
          >
            HAUTE FLORIST · DUBAI
          </motion.span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none group ${className}`}>
      <RosellaCrest
        tone={tone}
        animated={animated}
        className={`${sizeMap.crest} transition-transform duration-700 ease-luxe group-hover:rotate-[10deg]`}
      />
      <span className="flex flex-col leading-none">
        <span className={`font-serif font-medium uppercase ${textColor} ${sizeMap.title}`}>
          ROSELLA
        </span>
        <span className={`font-sans uppercase mt-0.5 ${subColor} ${sizeMap.sub}`}>
          DUBAI · <span className="font-arabic text-[10px] tracking-normal">روزيلّا</span>
        </span>
      </span>
    </span>
  );
};
