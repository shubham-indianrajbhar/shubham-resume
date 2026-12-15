import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Play } from 'lucide-react';
import { PortfolioProject, SITE_CONFIG } from '../data/portfolioData';
import { CinemaStage3D } from './CinemaStage3D';
import { FilmstripReel } from './FilmstripReel';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onPlayShowreel: (project: PortfolioProject) => void;
}

const CRAFT_PILLARS = [
  { label: 'Delivery Format', value: '4K & Vertical 9:16' },
  { label: 'Primary Suite', value: 'Premiere Pro & After Effects' },
  { label: 'Core Focus', value: 'Pacing, Motion & Story' },
  { label: 'Availability', value: 'Freelance & Retainers' },
];

export function HeroSection({ onPlayShowreel }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const apertureY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const apertureRotate = useTransform(scrollYProgress, [0, 1], [0, 35]);

  const showreelProject: PortfolioProject = {
    id: 'showreel-2026',
    ...SITE_CONFIG.showreel,
  };

  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden border-b border-[#171717] pt-28 pb-10 lg:pt-32 lg:pb-14"
    >
      {/* Subtle cinematic orange ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 106, 0, 0.16) 0%, rgba(255, 106, 0, 0.04) 45%, rgba(8, 8, 8, 0) 75%)',
        }}
      />

      {/* Floating camera aperture watermark ring with scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: apertureY, rotate: apertureRotate }}
        className="pointer-events-none absolute top-14 -left-24 hidden h-[420px] w-[420px] opacity-[0.07] lg:block"
      >
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <circle cx="100" cy="100" r="92" fill="none" stroke="#FF6A00" strokeWidth="1" />
          <circle
            cx="100"
            cy="100"
            r="68"
            fill="none"
            stroke="#F5F5F5"
            strokeWidth="0.75"
            strokeDasharray="6 6"
          />
          <circle cx="100" cy="100" r="36" fill="none" stroke="#FF6A00" strokeWidth="0.75" />
          <line x1="100" y1="0" x2="100" y2="20" stroke="#FF6A00" strokeWidth="1" />
          <line x1="100" y1="180" x2="100" y2="200" stroke="#FF6A00" strokeWidth="1" />
          <line x1="0" y1="100" x2="20" y2="100" stroke="#FF6A00" strokeWidth="1" />
          <line x1="180" y1="100" x2="200" y2="100" stroke="#FF6A00" strokeWidth="1" />
        </svg>
      </motion.div>

      <div className="relative z-20 mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Split-screen hero: left typography, right interactive 3D cinema camera & spinning film reels */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between py-2 lg:col-span-6"
          >
            <div>
              {/* Unboxed editorial kicker */}
              <p className="text-sm font-medium text-[#FF6A00]">{SITE_CONFIG.hero.kicker}</p>

              <h1 className="font-display mt-4 max-w-2xl text-[clamp(3.25rem,5.4vw,5.25rem)] leading-[0.94] tracking-[0.02em] text-[#F5F5F5]">
                {SITE_CONFIG.hero.headline}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                {SITE_CONFIG.hero.subtitle}
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-400">
                Crafting high-retention cuts, kinetic typography, and atmospheric color for
                creators, brands, and modern storytellers.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('#work')}
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#FF6A00] px-6 py-3 text-sm font-semibold text-[#080808] transition-all duration-200 hover:bg-[#FF8533] hover:shadow-[0_0_28px_rgba(255,106,0,0.45)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{SITE_CONFIG.hero.primaryCta}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>
              </MagneticButton>

              <MagneticButton strength={0.18}>
                <button
                  type="button"
                  onClick={() => scrollToSection('#contact')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#262626] bg-[#171717] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:border-[#FF6A00]/70 hover:text-[#FF6A00] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {SITE_CONFIG.hero.secondaryCta}
                </button>
              </MagneticButton>

              <button
                type="button"
                onClick={() => onPlayShowreel(showreelProject)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#262626] bg-transparent px-4 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-[#FF6A00]/60 hover:text-[#FF6A00] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current text-[#FF6A00]" />
                <span>Play Showreel</span>
              </button>
            </div>
          </motion.div>

          {/* Right column: Interactive 3D Cinema Camera & Dual Spinning Film Reels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <CinemaStage3D onPlayShowreel={() => onPlayShowreel(showreelProject)} />
          </motion.div>
        </div>

        {/* Full-width 4-column craft pillar strip below the hero split */}
        <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#171717] pt-7 sm:grid-cols-4 lg:gap-8">
          {CRAFT_PILLARS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs text-neutral-500">{item.label}</p>
              <p className="text-sm font-medium text-neutral-200">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Live Moving 35mm Cinema Filmstrip Reel */}
      <div className="mt-10">
        <FilmstripReel onSelectProject={onPlayShowreel} />
      </div>
    </section>
  );
}
