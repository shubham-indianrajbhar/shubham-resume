import { useReducedMotion, motion } from 'motion/react';

const DUST_PARTICLES = [
  { top: '12%', left: '8%', size: 2, duration: 14, delay: 0 },
  { top: '28%', left: '86%', size: 3, duration: 18, delay: 1.2 },
  { top: '44%', left: '18%', size: 2, duration: 16, delay: 0.6 },
  { top: '58%', left: '74%', size: 2.5, duration: 20, delay: 2.1 },
  { top: '72%', left: '29%', size: 2, duration: 15, delay: 1.5 },
  { top: '85%', left: '91%', size: 3, duration: 17, delay: 0.4 },
  { top: '19%', left: '54%', size: 2, duration: 19, delay: 2.8 },
  { top: '64%', left: '11%', size: 2.5, duration: 21, delay: 0.9 },
];

export function CinemaAtmosphere() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Fine technical grid lines */}
      <div
        className="absolute inset-0 opacity-[0.032]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(245,242,236,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,242,236,0.9) 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      {/* Global cinema vignette & subtle amber top-bottom bloom */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 45% at 50% 0%, rgba(255,106,0,0.08) 0%, rgba(8,8,8,0) 70%), radial-gradient(circle at 85% 65%, rgba(255,106,0,0.04) 0%, rgba(8,8,8,0) 50%)',
        }}
      />

      {/* Subtle animated SVG film grain texture */}
      <svg
        className={`absolute -inset-6 h-[calc(100%+48px)] w-[calc(100%+48px)] opacity-[0.032] ${
          prefersReducedMotion ? '' : 'animate-film-grain'
        }`}
      >
        <filter id="cinema-grain-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#cinema-grain-filter)" />
      </svg>

      {/* Sparse floating amber dust motes */}
      {!prefersReducedMotion &&
        DUST_PARTICLES.map((dot, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0.15, y: 0 }}
            animate={{
              opacity: [0.12, 0.48, 0.12],
              y: [-16, 18, -16],
              x: [-6, 8, -6],
            }}
            transition={{
              duration: dot.duration,
              delay: dot.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              top: dot.top,
              left: dot.left,
              width: dot.size,
              height: dot.size,
            }}
            className="absolute rounded-full bg-[#FF6A00]"
          />
        ))}
    </div>
  );
}
