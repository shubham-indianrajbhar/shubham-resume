import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Film, Play } from 'lucide-react';
import { PortfolioProject, SITE_CONFIG } from '../data/portfolioData';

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
  const [imgError, setImgError] = useState(false);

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
      id="top"
      className="relative overflow-hidden border-b border-[#171717] pt-28 pb-14 lg:pt-36 lg:pb-20"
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

      <div className="relative z-20 mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Split-screen hero: left typography, right visual showreel container */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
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

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('#work')}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#FF6A00] px-6 py-3 text-sm font-semibold text-[#080808] transition-all duration-200 hover:bg-[#FF8533] hover:shadow-[0_0_28px_rgba(255,106,0,0.45)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{SITE_CONFIG.hero.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#262626] bg-[#171717] px-6 py-3 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:border-[#FF6A00]/70 hover:text-[#FF6A00] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {SITE_CONFIG.hero.secondaryCta}
              </button>
            </div>
          </motion.div>

          {/* Right column: Interactive showreel video preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <button
              type="button"
              onClick={() => onPlayShowreel(showreelProject)}
              aria-label={`Play ${SITE_CONFIG.showreel.title}`}
              className="group relative flex h-full min-h-[300px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-[#262626] bg-[#171717] text-left transition-all duration-300 hover:border-[#FF6A00]/60 hover:shadow-[0_0_40px_rgba(255,106,0,0.14)] cursor-pointer sm:min-h-[360px]"
            >
              {!imgError && SITE_CONFIG.showreel.thumbnailUrl ? (
                <img
                  src={SITE_CONFIG.showreel.thumbnailUrl}
                  alt="Shubham Rajbhar color grading and video editing workstation showreel preview"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#171717] via-[#0F0F0F] to-[#1F1209]">
                  <Film className="h-10 w-10 text-[#FF6A00]/80" />
                  <span className="mt-3 font-display text-2xl tracking-wider text-neutral-300">
                    {SITE_CONFIG.showreel.title}
                  </span>
                </div>
              )}

              {/* Measured contrast scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/35 to-[#080808]/20 transition-opacity duration-300 group-hover:via-[#080808]/25"
              />

              {/* Subtle cinema crop marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l border-white/30 transition-colors group-hover:border-[#FF6A00]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r border-white/30 transition-colors group-hover:border-[#FF6A00]"
              />

              {/* Center Play Affordance */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-[#080808]/75 text-[#F5F5F5] backdrop-blur-md transition-all duration-200 group-hover:scale-110 group-hover:border-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-[#080808] group-hover:shadow-[0_0_28px_rgba(255,106,0,0.5)]">
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </span>
              </div>

              {/* Bottom caption */}
              <div className="relative z-10 flex items-end justify-between gap-4 p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-neutral-300">
                    <span>Featured Preview</span>
                    <span aria-hidden="true">·</span>
                    <span>{SITE_CONFIG.showreel.aspectLabel}</span>
                  </div>
                  <p className="font-display mt-1 text-2xl tracking-wide text-[#F5F5F5] sm:text-3xl">
                    {SITE_CONFIG.showreel.title}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#FF6A00]">
                  {SITE_CONFIG.showreel.duration}
                </span>
              </div>
            </button>
          </motion.div>
        </div>

        {/* Full-width 4-column craft pillar strip below the hero split */}
        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#171717] pt-8 sm:grid-cols-4 lg:gap-8">
          {CRAFT_PILLARS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs text-neutral-500">{item.label}</p>
              <p className="text-sm font-medium text-neutral-200">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle cinema marquee divider ribbon */}
      <div className="mt-12 overflow-hidden border-t border-[#171717] bg-[#0C0C0C] py-3">
        <div className="animate-cinema-marquee items-center gap-8 text-xs tracking-[0.2em] text-neutral-400 uppercase">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span>Cinematic Video Editing</span>
              <span className="text-[#FF6A00]" aria-hidden="true">
                ·
              </span>
              <span>Motion Graphics</span>
              <span className="text-[#FF6A00]" aria-hidden="true">
                ·
              </span>
              <span>Reels &amp; Shorts</span>
              <span className="text-[#FF6A00]" aria-hidden="true">
                ·
              </span>
              <span>Color Grading</span>
              <span className="text-[#FF6A00]" aria-hidden="true">
                ·
              </span>
              <span>Sound Design</span>
              <span className="text-[#FF6A00]" aria-hidden="true">
                ·
              </span>
              <span>Visual Storytelling</span>
              <span className="text-[#FF6A00]" aria-hidden="true">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
