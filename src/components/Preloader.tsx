import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RosellaLogo } from './RosellaLogo';
import { EASE_LUXE } from './MotionPrimitives';

export const Preloader: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
    }, 1850);
    const t2 = setTimeout(() => {
      onDone();
    }, 2650);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.95, ease: EASE_LUXE }}
          className="fixed inset-0 z-[120] bg-obsidian flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Subtle golden radial glow */}
          <div className="absolute w-[420px] h-[420px] rounded-full bg-plum/20 blur-[120px] pointer-events-none" />

          <div className="relative flex flex-col items-center gap-6 px-6">
            <RosellaLogo variant="full" tone="light" size="xl" animated />

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.5, delay: 0.25, ease: EASE_LUXE }}
              className="w-40 h-[1px] bg-gradient-to-r from-transparent via-brass to-transparent origin-center"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.95, ease: EASE_LUXE }}
              className="font-arabic text-brass-light/80 text-xl tracking-wide"
            >
              روزيلّا · دبي
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
