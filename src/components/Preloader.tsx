import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/portfolioData';

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = prefersReducedMotion ? 120 : 1250;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sr-camera-lens-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: prefersReducedMotion ? 1 : 1.06,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#080808] px-6"
          aria-label="Loading portfolio"
          role="status"
        >
          {/* Ambient warm orange optical lens flare */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[460px] w-[460px] rounded-full bg-[#FF6A00]/15 blur-[110px]"
          />

          {/* Viewfinder Corner Framing */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Optical Cinema Camera Lens Barrel & Aperture Iris */}
            <motion.div
              initial={{ scale: 0.84, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56"
            >
              {/* Outer Knurled Focus Ring */}
              <motion.svg
                viewBox="0 0 220 220"
                initial={{ rotate: -45 }}
                animate={prefersReducedMotion ? { rotate: 0 } : { rotate: 24 }}
                transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="preloader-lens-glass" cx="38%" cy="34%" r="65%">
                    <stop offset="0%" stopColor="#FF8533" stopOpacity="0.45" />
                    <stop offset="35%" stopColor="#1D140E" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#070708" stopOpacity="1" />
                  </radialGradient>
                </defs>

                {/* Outer Lens Housing */}
                <circle
                  cx="110"
                  cy="110"
                  r="104"
                  fill="#0D0D0F"
                  stroke="#2B2B30"
                  strokeWidth="2.5"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="96"
                  fill="none"
                  stroke="#FF6A00"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                  strokeDasharray="18 8"
                />

                {/* Calibrated Focal Distance Ticks */}
                {Array.from({ length: 36 }).map((_, i) => {
                  const rad = (i * 10 * Math.PI) / 180;
                  const r1 = i % 3 === 0 ? 83 : 87;
                  const r2 = 93;
                  return (
                    <line
                      key={i}
                      x1={110 + Math.cos(rad) * r1}
                      y1={110 + Math.sin(rad) * r1}
                      x2={110 + Math.cos(rad) * r2}
                      y2={110 + Math.sin(rad) * r2}
                      stroke={i % 6 === 0 ? '#FF6A00' : '#66666E'}
                      strokeWidth={i % 6 === 0 ? '2' : '1'}
                    />
                  );
                })}

                {/* Inner Optical Glass Element */}
                <circle
                  cx="110"
                  cy="110"
                  r="74"
                  fill="url(#preloader-lens-glass)"
                  stroke="#3A3A42"
                  strokeWidth="1.5"
                />
                {/* Optical Coating Arc Reflection */}
                <path
                  d="M 62 78 A 58 58 0 0 1 138 58"
                  fill="none"
                  stroke="#FF8533"
                  strokeOpacity="0.5"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* Animated Mechanical Aperture Blades */}
              <motion.svg
                viewBox="0 0 220 220"
                initial={{ rotate: 0, scale: 0.72 }}
                animate={
                  prefersReducedMotion ? { rotate: 0, scale: 1 } : { rotate: -38, scale: 1.06 }
                }
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 h-36 w-36 sm:h-40 sm:w-40"
                aria-hidden="true"
              >
                {Array.from({ length: 8 }).map((_, i) => {
                  const deg = i * 45;
                  return (
                    <path
                      key={i}
                      d="M110 38 L156 64 L132 106 L94 74 Z"
                      fill="#141417"
                      fillOpacity="0.88"
                      stroke="#FF6A00"
                      strokeOpacity="0.4"
                      strokeWidth="1"
                      transform={`rotate(${deg} 110 110)`}
                    />
                  );
                })}
                {/* Center Glowing Iris Ring */}
                <circle
                  cx="110"
                  cy="110"
                  r="34"
                  fill="#080808"
                  fillOpacity="0.85"
                  stroke="#FF6A00"
                  strokeWidth="1.8"
                />
              </motion.svg>

              {/* Center Sharp Monogram Lock */}
              <motion.span
                initial={{ scale: 1.2, opacity: 0.25 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="font-display relative z-20 text-3xl tracking-[0.14em] text-[#F5F2EC] sm:text-4xl"
              >
                {SITE_CONFIG.initials}
              </motion.span>
            </motion.div>

            {/* Focal Readout + Title Reveal */}
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="mt-5 font-mono text-[11px] tracking-[0.22em] text-[#FF6A00]"
            >
              35MM · F/1.4 · FOCUSING
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="font-display mt-1.5 text-2xl tracking-[0.14em] text-[#F5F2EC] sm:text-3xl"
            >
              {SITE_CONFIG.brandName}
            </motion.p>

            {/* Hairline Focus Bar */}
            <div className="mt-4 h-[2px] w-40 overflow-hidden bg-[#171717]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-[#FF6A00]"
              />
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-6 rounded-lg border border-[#262626] bg-[#121212] px-4 py-1.5 text-xs text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] whitespace-nowrap cursor-pointer"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
