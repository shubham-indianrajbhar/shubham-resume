import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_CONFIG } from '../data/portfolioData';

export function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReducedMotion ? 150 : 850;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sr-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080808] px-6"
          aria-label="Loading portfolio"
          role="status"
        >
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center px-8 py-5"
            >
              {/* Subtle cinema viewfinder corner brackets */}
              <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t border-l border-[#FF6A00]" />
              <span className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t border-r border-[#FF6A00]" />
              <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-[#FF6A00]" />
              <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-[#FF6A00]" />

              <span className="font-display text-6xl tracking-[0.14em] text-[#F5F5F5] sm:text-7xl">
                {SITE_CONFIG.initials}
              </span>
            </motion.div>

            {/* Hairline frame wipe progress */}
            <div className="mt-4 h-[2px] w-36 overflow-hidden bg-[#171717]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-[#FF6A00]"
              />
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-6 text-xs text-neutral-500 transition-colors hover:text-[#F5F5F5] whitespace-nowrap"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
