import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PortfolioProject } from '../data/portfolioData';
import { FilmstripReel } from './FilmstripReel';

interface CameraLensShowcaseProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function CameraLensShowcase({ onSelectProject }: CameraLensShowcaseProps) {
  const [lensImgFailed, setLensImgFailed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const lensY = useTransform(scrollYProgress, [0, 1], [-36, 36]);
  const outerRingRotate = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const innerRingRotate = useTransform(scrollYProgress, [0, 1], [0, -85]);

  return (
    <section
      id="lens-showcase"
      ref={sectionRef}
      aria-label="Cinema lens and film strip showcase"
      className="relative overflow-hidden border-b border-[#171717] bg-[#080808] pt-20 pb-8 lg:pt-28 lg:pb-12"
    >
      {/* Background Cinema Lens Plate with Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: lensY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -top-10 -bottom-10 overflow-hidden"
      >
        {!lensImgFailed ? (
          <img
            src="/assets/aistudio/image_43e740e4.png"
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setLensImgFailed(true)}
            className="h-full w-full object-cover object-center opacity-55 brightness-90 contrast-110"
          />
        ) : (
          <div
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(255,106,0,0.22) 0%, rgba(23,23,23,0.9) 42%, #080808 80%)',
            }}
          />
        )}

        {/* Scrim blends edges seamlessly into #080808 */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, #080808 0%, rgba(8,8,8,0.45) 35%, rgba(8,8,8,0.55) 68%, #080808 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(8,8,8,0.1) 0%, rgba(8,8,8,0.82) 78%)',
          }}
        />
      </motion.div>

      {/* Concentric Animated Orange Focus Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 opacity-40"
      >
        <motion.svg
          style={prefersReducedMotion ? undefined : { rotate: outerRingRotate }}
          viewBox="0 0 420 420"
          className="h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] lg:h-[580px] lg:w-[580px]"
        >
          <circle
            cx="210"
            cy="210"
            r="202"
            fill="none"
            stroke="#FF6A00"
            strokeWidth="1"
            strokeDasharray="10 14"
          />
          <circle
            cx="210"
            cy="210"
            r="176"
            fill="none"
            stroke="rgba(245,242,236,0.35)"
            strokeWidth="0.75"
          />
          {/* Calibrated focus ticks */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const x1 = 210 + Math.cos(angle) * 188;
            const y1 = 210 + Math.sin(angle) * 188;
            const x2 = 210 + Math.cos(angle) * 198;
            const y2 = 210 + Math.sin(angle) * 198;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 6 === 0 ? '#FF6A00' : 'rgba(245,242,236,0.4)'}
                strokeWidth={i % 6 === 0 ? '2' : '1'}
              />
            );
          })}
        </motion.svg>

        <motion.svg
          style={prefersReducedMotion ? undefined : { rotate: innerRingRotate }}
          viewBox="0 0 300 300"
          className="absolute top-1/2 left-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 sm:h-[310px] sm:w-[310px] lg:h-[360px] lg:w-[360px]"
        >
          <circle
            cx="150"
            cy="150"
            r="142"
            fill="none"
            stroke="#FF6A00"
            strokeWidth="1.25"
            strokeDasharray="36 18 6 18"
          />
          <circle
            cx="150"
            cy="150"
            r="102"
            fill="none"
            stroke="rgba(245,242,236,0.28)"
            strokeWidth="0.75"
          />
        </motion.svg>
      </div>

      {/* Foreground Editorial Typography */}
      <div className="relative z-20 mx-auto max-w-[1280px] px-6 py-12 text-center lg:px-10 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl"
        >
          <p className="font-mono text-xs tracking-[0.22em] text-[#FF6A00] uppercase">
            35MM ANAMORPHIC · F/1.4 · FRAME-ACCURATE RHYTHM
          </p>

          <h2 className="font-display mt-4 text-[clamp(3.2rem,7.2vw,6.2rem)] leading-[0.9] tracking-[0.03em] text-[#F5F2EC] drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
            EVERY FRAME.{' '}
            <span className="text-[#FF6A00]">EVERY STORY.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            From tight rhythmic transitions to atmospheric color and sound layering—every frame on
            the timeline is cut to hold attention.
          </p>
        </motion.div>
      </div>

      {/* Moving 35mm Film Strip with Project Previews */}
      <div className="relative z-20 mt-6">
        <FilmstripReel onSelectProject={onSelectProject} />
      </div>
    </section>
  );
}
