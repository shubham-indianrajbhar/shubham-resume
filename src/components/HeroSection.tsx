import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Box, Camera, Play } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject, SITE_CONFIG } from '../data/portfolioData';
import { CinemaStage3D } from './CinemaStage3D';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onPlayShowreel: (project: PortfolioProject) => void;
}

export function HeroSection({ onPlayShowreel }: HeroSectionProps) {
  const [stageMode, setStageMode] = useState<'lens' | 'rig3d'>('lens');
  const [lensImgFailed, setLensImgFailed] = useState(false);
  const [timecodeTick, setTimecodeTick] = useState(12);
  const lensContainerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const showreelProject: PortfolioProject = {
    id: 'showreel-2026',
    ...SITE_CONFIG.showreel,
  };

  // Subtle camera lens entrance zoom effect using GSAP
  useEffect(() => {
    if (prefersReducedMotion || stageMode !== 'lens' || !lensContainerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lensContainerRef.current,
        { scale: 1.12, opacity: 0.45 },
        { scale: 1, opacity: 1, duration: 1.35, ease: 'power3.out' }
      );
    }, lensContainerRef);
    return () => ctx.revert();
  }, [prefersReducedMotion, stageMode]);

  // Authentic REC frame timecode increment
  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setTimecodeTick((prev) => (prev + 1) % 60);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const scrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const arcFrames = PORTFOLIO_PROJECTS.filter((p) => Boolean(p.thumbnailUrl)).slice(0, 4);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-8 lg:pt-28 lg:pb-10"
    >
      {/* Warm orange cinema light ray & radial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-[620px] w-[780px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 60% 45%, rgba(255, 106, 0, 0.24) 0%, rgba(255, 106, 0, 0.06) 44%, rgba(8, 8, 8, 0) 74%)',
        }}
      />

      <div className="relative z-20 mx-auto my-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: REC, Name, Giant VIDEO EDITOR Typography, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            {/* Animated orange REC indicator + timecode */}
            <div className="flex items-center gap-3 font-mono text-xs tracking-wider text-neutral-300">
              <span className="inline-flex items-center gap-2 text-[#FF6A00]">
                <motion.span
                  animate={prefersReducedMotion ? undefined : { opacity: [1, 0.25, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF6A00] shadow-[0_0_10px_rgba(255,106,0,0.85)]"
                />
                <span className="font-semibold">REC</span>
              </span>
              <span className="tabular-nums text-neutral-400">
                00:00:{String(timecodeTick).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-neutral-600">
                ·
              </span>
              <span className="text-neutral-400">24FPS RAW</span>
            </div>

            <p className="mt-5 text-lg font-medium text-neutral-200 sm:text-xl">
              Hi, I&apos;m{' '}
              <span className="font-semibold text-[#FF6A00]">Shubham Rajbhar</span>
            </p>

            {/* Giant Bold VIDEO EDITOR Typography */}
            <h1 className="font-display mt-1 text-[clamp(3.8rem,7.8vw,6.8rem)] leading-[0.86] tracking-[0.02em] text-[#F5F2EC]">
              VIDEO <span className="inline-block -skew-x-6 text-[#FF6A00]">EDITOR</span>
            </h1>

            <p className="mt-4 max-w-xl text-lg font-medium text-neutral-200 sm:text-xl">
              Turning Raw Footage Into Cinematic Visual Stories
            </p>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-400">
              Motion Graphics · Commercial Ads · Instagram Reels · YouTube Storytelling crafted with
              frame-accurate rhythm and moody color.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => scrollToSection('#floating-reel')}
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#FF6A00] px-6 py-3 text-sm font-semibold text-[#080808] shadow-[0_0_28px_rgba(255,106,0,0.35)] transition-all duration-200 hover:bg-[#FF8533] hover:shadow-[0_0_36px_rgba(255,106,0,0.55)] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>View My Work</span>
                </button>
              </MagneticButton>

              <MagneticButton strength={0.18}>
                <button
                  type="button"
                  onClick={() => scrollToSection('#contact')}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#2A2A2A] bg-[#141414]/90 px-6 py-3 text-sm font-medium text-[#F5F2EC] transition-all duration-200 hover:border-[#FF6A00] hover:text-[#FF6A00] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </MagneticButton>

              <button
                type="button"
                onClick={() => onPlayShowreel(showreelProject)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-transparent px-4 py-3 text-xs font-mono tracking-wider text-neutral-300 transition-colors hover:border-[#262626] hover:text-[#FF6A00] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>PLAY SHOWREEL</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: Cinematic Camera Lens + Curved Film Strip Previews + 3D Rig Toggle */}
          <div className="relative lg:col-span-6">
            {/* Compact Lens / 3D Rig View Switcher */}
            <div className="mb-3 flex items-center justify-end gap-2">
              <div
                role="tablist"
                aria-label="Hero camera view"
                className="inline-flex items-center gap-1 rounded-xl border border-[#262626] bg-[#121212]/90 p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageMode === 'lens'}
                  onClick={() => setStageMode('lens')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    stageMode === 'lens'
                      ? 'bg-[#FF6A00] text-[#080808]'
                      : 'text-neutral-400 hover:text-[#F5F2EC]'
                  }`}
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>Cinema Lens</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageMode === 'rig3d'}
                  onClick={() => setStageMode('rig3d')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    stageMode === 'rig3d'
                      ? 'bg-[#FF6A00] text-[#080808]'
                      : 'text-neutral-400 hover:text-[#F5F2EC]'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" />
                  <span>3D Rig</span>
                </button>
              </div>
            </div>

            {stageMode === 'lens' ? (
              <div
                ref={lensContainerRef}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#262626] bg-[#0B0B0B] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
              >
                {/* Cinematic Camera Lens Artwork with radial blend */}
                {!lensImgFailed ? (
                  <img
                    src="/assets/aistudio/image_43e740e4.png"
                    alt="Cinema camera lens and glowing orange 35mm film strip"
                    referrerPolicy="no-referrer"
                    onError={() => setLensImgFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(circle at 60% 50%, rgba(255,106,0,0.28) 0%, #141414 55%, #080808 100%)',
                    }}
                  />
                )}

                {/* Soft Edge Vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#080808]/90 via-transparent to-[#080808]/35"
                />

                {/* Animated Rotating Focus Ring Overlay around Lens */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 240 240"
                  className={`pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 opacity-65 sm:h-64 sm:w-64 ${
                    prefersReducedMotion ? '' : 'animate-slow-spin'
                  }`}
                >
                  <circle
                    cx="120"
                    cy="120"
                    r="112"
                    fill="none"
                    stroke="#FF6A00"
                    strokeWidth="1"
                    strokeDasharray="16 12"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="86"
                    fill="none"
                    stroke="rgba(245,242,236,0.4)"
                    strokeWidth="0.75"
                    strokeDasharray="4 8"
                  />
                </svg>

                {/* Viewfinder Frame Marks & Focal Readout */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-[#FF6A00]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t border-r border-[#FF6A00]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#FF6A00]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 bottom-4 h-4 w-4 border-b border-r border-[#FF6A00]"
                />

                <div className="pointer-events-none absolute top-4 right-8 left-8 flex items-center justify-between font-mono text-[10px] text-neutral-300">
                  <span className="text-[#FF6A00]">35MM · T1.5 ANAMORPHIC</span>
                  <span>AF-C LOCKED</span>
                </div>

                {/* Clickable Play Showreel Trigger */}
                <button
                  type="button"
                  onClick={() => onPlayShowreel(showreelProject)}
                  aria-label="Play 2026 Showreel"
                  className="group absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#FF6A00]/80 bg-[#080808]/75 text-[#FF6A00] backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-[#FF6A00] hover:text-[#080808] hover:shadow-[0_0_32px_rgba(255,106,0,0.65)] cursor-pointer"
                >
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </button>

                {/* Curved Project Previews Arcing Along Bottom Film Strip */}
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2">
                  {arcFrames.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onPlayShowreel(item)}
                      aria-label={`Preview ${item.title}`}
                      className="group relative h-12 flex-1 overflow-hidden rounded-md border border-[#FF6A00]/45 bg-[#121212] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF6A00] cursor-pointer sm:h-14"
                      style={{
                        transform: `translateY(${idx === 1 || idx === 2 ? '-5px' : '2px'})`,
                      }}
                    >
                      {item.thumbnailUrl && (
                        <img
                          src={item.thumbnailUrl}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-110 group-hover:opacity-100"
                        />
                      )}
                      <span className="absolute right-1 bottom-0.5 font-mono text-[8px] text-[#FF6A00] drop-shadow">
                        {item.duration}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <CinemaStage3D onPlayShowreel={() => onPlayShowreel(showreelProject)} />
            )}
          </div>
        </div>
      </div>

      {/* Bottom Scroll Down Indicator */}
      <div className="relative z-20 mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => scrollToSection('#floating-reel')}
          aria-label="Scroll down to projects"
          className="group inline-flex items-center gap-3 font-mono text-xs tracking-widest text-neutral-400 transition-colors hover:text-[#FF6A00] cursor-pointer"
        >
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-[#383838] p-1 group-hover:border-[#FF6A00]">
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 9, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-1 rounded-full bg-[#FF6A00]"
            />
          </span>
          <span>Scroll Down</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#FF6A00]" />
        </button>
      </div>
    </section>
  );
}
