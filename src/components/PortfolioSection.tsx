import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Film,
  LayoutGrid,
  Play,
} from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/portfolioData';
import { getYouTubePreviewEmbedUrl, getYouTubeThumbnailUrl } from '../utils/youtube';
import { TiltCard3D } from './TiltCard3D';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

function isDirectVideoFile(url: string): boolean {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url.trim());
}

function CustomMotionPreview({
  variant,
  title,
  isHovered,
}: {
  variant: 'reel-kinetic' | 'reel-speedramp' | 'youtube-story' | 'promo-square';
  title: string;
  isHovered: boolean;
}) {
  if (variant === 'promo-square') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#161616] via-[#0B0B0B] to-[#261105] p-5">
        <div className="flex items-center justify-between font-mono text-[10px] text-neutral-400">
          <span>1:1 CAMPAIGN</span>
          <span className="text-[#FF6A00]">BEAT SYNC</span>
        </div>

        <div className="my-auto flex flex-col items-center justify-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#FF6A00]/50 bg-[#080808]/90 shadow-[0_0_28px_rgba(255,106,0,0.2)] transition-transform duration-500 group-hover:rotate-3 group-hover:scale-105">
            <span className="font-display text-3xl tracking-wider text-[#FF6A00]">DROP</span>
          </div>
          <p className="font-display mt-3 text-xl tracking-wide text-[#F5F2EC]">
            KINETIC REVEAL
          </p>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-neutral-400">
          <span>SQUARE MASTER</span>
          <span className="text-[#FF6A00]">30 FPS</span>
        </div>
      </div>
    );
  }

  if (variant === 'youtube-story') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141414] via-[#0B0B0B] to-[#211005] p-5">
        <div className="flex items-center justify-between font-mono text-[10px] text-neutral-500">
          <span>16:9 NLE TIMELINE</span>
          <span className="text-[#FF6A00]">24 FPS</span>
        </div>

        <div className="my-auto space-y-2 rounded-xl border border-white/10 bg-[#080808]/90 p-3.5 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] text-neutral-500">V2</span>
            <div className="flex flex-1 gap-1.5">
              <span className="h-3 w-1/4 rounded-sm bg-[#FF6A00]/80" />
              <span className="h-3 w-1/3 rounded-sm bg-neutral-700" />
              <span className="h-3 w-1/5 rounded-sm bg-[#FF6A00]" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] text-neutral-500">V1</span>
            <div className="flex flex-1 gap-1">
              <span className="h-4 w-2/5 rounded-sm border border-white/10 bg-neutral-800" />
              <span className="h-4 w-2/5 rounded-sm border border-white/10 bg-neutral-800" />
              <span className="h-4 w-1/5 rounded-sm bg-[#FF6A00]/45" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] text-neutral-500">A1</span>
            <div className="flex h-4 flex-1 items-end gap-0.5 rounded-sm bg-[#121212] px-1.5 py-0.5">
              {[35, 70, 50, 90, 60, 85, 40, 75, 95, 55, 65, 80, 45, 70, 85, 50].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-full bg-[#FF6A00]/80 transition-all duration-300"
                  style={{
                    height: isHovered ? `${Math.min(100, h + (i % 3) * 10)}%` : `${h * 0.65}%`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-neutral-400">
          <span>A-ROLL + B-ROLL</span>
          <span className="text-[#FF6A00]">SFX MIXED</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#141414] via-[#0B0B0B] to-[#231004] p-5">
      <div className="relative flex h-[88%] w-[155px] flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#080808]/90 p-3.5 shadow-2xl transition-transform duration-500 ease-out group-hover:scale-105">
        <div className="flex items-center justify-between font-mono text-[10px] text-neutral-500">
          <span>9:16 REEL</span>
          <span className="text-[#FF6A00]">60 FPS</span>
        </div>

        {variant === 'reel-kinetic' ? (
          <div className="my-auto space-y-1.5 text-center">
            <p className="font-display text-2xl leading-none tracking-wider text-[#F5F2EC]">HOOK</p>
            <p className="font-display text-2xl leading-none tracking-wider text-[#FF6A00]">CUT</p>
            <p className="font-display text-2xl leading-none tracking-wider text-neutral-400">
              RETAIN
            </p>
          </div>
        ) : (
          <div className="my-auto flex flex-col items-center gap-2">
            <svg viewBox="0 0 120 48" className="h-12 w-full" aria-hidden="true">
              <path
                d="M4 40 C 26 40, 32 8, 56 8 C 80 8, 86 38, 116 14"
                fill="none"
                stroke="#FF6A00"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="56" cy="8" r="3.5" fill="#F5F2EC" />
              <circle cx="116" cy="14" r="3.5" fill="#FF6A00" />
            </svg>
            <span className="font-mono text-[10px] tracking-widest text-neutral-300 uppercase">
              Speed Ramp
            </span>
          </div>
        )}

        <div className="flex h-5 items-end justify-center gap-1" aria-label={title}>
          {[40, 85, 55, 95, 65, 90, 45, 75, 60, 80].map((h, idx) => (
            <span
              key={idx}
              className="w-1 rounded-full bg-[#FF6A00]/75 transition-all duration-300 group-hover:bg-[#FF6A00]"
              style={{
                height: isHovered ? `${Math.min(100, h + (idx % 2) * 14)}%` : `${h * 0.75}%`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function getHorizontalCardWidth(aspectRatio: PortfolioProject['aspectRatio']): string {
  switch (aspectRatio) {
    case '9:16':
      return 'w-[240px] sm:w-[270px]';
    case '1:1':
      return 'w-[285px] sm:w-[325px]';
    case '16:9':
    default:
      return 'w-[84vw] sm:w-[440px] lg:w-[470px]';
  }
}

function getHorizontalMediaAspect(aspectRatio: PortfolioProject['aspectRatio']): string {
  switch (aspectRatio) {
    case '9:16':
      return 'aspect-[9/14]';
    case '1:1':
      return 'aspect-square';
    case '16:9':
    default:
      return 'aspect-video';
  }
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [viewMode, setViewMode] = useState<'horizontal' | 'grid'>('horizontal');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null);
  const [isTrackPaused, setIsTrackPaused] = useState(false);
  const [fallbackImages, setFallbackImages] = useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef(0);
  const pauseTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!hoveredId || prefersReducedMotion) {
      setActivePreviewId(null);
      return;
    }
    const timer = window.setTimeout(() => {
      setActivePreviewId(hoveredId);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [hoveredId, prefersReducedMotion]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const shouldAutoLoop =
    viewMode === 'horizontal' && filteredProjects.length > 1 && !prefersReducedMotion;

  const displayProjects = useMemo(() => {
    if (viewMode === 'horizontal' && filteredProjects.length > 1) {
      return [
        ...filteredProjects.map((project) => ({ project, renderKey: `a-${project.id}` })),
        ...filteredProjects.map((project) => ({ project, renderKey: `b-${project.id}` })),
      ];
    }
    return filteredProjects.map((project) => ({ project, renderKey: project.id }));
  }, [filteredProjects, viewMode]);

  // Reset scroll offset cleanly when category or view mode changes
  useEffect(() => {
    const track = scrollTrackRef.current;
    if (track) {
      track.scrollLeft = 0;
    }
    scrollPosRef.current = 0;
  }, [activeCategory, viewMode]);

  // Seamless infinite horizontal auto-scroll for Selected Video Works
  useEffect(() => {
    const track = scrollTrackRef.current;
    if (!track || !shouldAutoLoop || isTrackPaused) return;

    scrollPosRef.current = track.scrollLeft;
    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        // Sync if user manually scrolled/dragged
        if (Math.abs(track.scrollLeft - scrollPosRef.current) > 4) {
          scrollPosRef.current = track.scrollLeft;
        }
        scrollPosRef.current += dt * 44;
        if (scrollPosRef.current >= halfWidth) {
          scrollPosRef.current -= halfWidth;
        }
        track.scrollLeft = scrollPosRef.current;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [shouldAutoLoop, isTrackPaused]);

  const temporarilyPause = (ms = 900) => {
    setIsTrackPaused(true);
    if (pauseTimerRef.current) {
      window.clearTimeout(pauseTimerRef.current);
    }
    pauseTimerRef.current = window.setTimeout(() => {
      setIsTrackPaused(false);
    }, ms);
  };

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) {
        window.clearTimeout(pauseTimerRef.current);
      }
    };
  }, []);

  const scrollHorizontal = (direction: 'left' | 'right') => {
    const track = scrollTrackRef.current;
    if (!track) return;
    temporarilyPause(950);
    const step = Math.min(460, track.clientWidth * 0.75);
    const halfWidth = track.scrollWidth / 2;

    if (direction === 'left' && track.scrollLeft < step && halfWidth > 0) {
      track.scrollLeft += halfWidth;
    }

    track.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <section id="work" className="relative border-b border-[#171717] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Header + View Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#FF6A00]">Side-by-Side Reel Gallery</p>
            <h2 className="font-display mt-2 text-4xl tracking-wide text-[#F5F2EC] sm:text-5xl lg:text-6xl">
              Selected Video Works
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Gallery layout view"
              className="flex items-center gap-1 rounded-xl border border-[#262626] bg-[#121212] p-1.5"
            >
              <button
                type="button"
                onClick={() => setViewMode('horizontal')}
                aria-label="Side-by-side reel showcase"
                aria-pressed={viewMode === 'horizontal'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'horizontal'
                    ? 'bg-[#FF6A00] text-[#080808]'
                    : 'text-neutral-400 hover:text-[#F5F2EC]'
                }`}
              >
                <Columns3 className="h-3.5 w-3.5" />
                <span>Side-by-Side</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Bento grid layout"
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#FF6A00] text-[#080808]'
                    : 'text-neutral-400 hover:text-[#F5F2EC]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#262626] bg-[#121212] p-1.5"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FF6A00] text-[#080808] shadow-sm'
                      : 'text-neutral-400 hover:bg-[#171717] hover:text-[#F5F2EC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {viewMode === 'horizontal' && (
            <div className="flex items-center gap-2 shrink-0">
              <span className="mr-1 hidden font-mono text-[11px] text-neutral-500 sm:inline">
                16:9 · 9:16 · 1:1
              </span>
              <button
                type="button"
                onClick={() => scrollHorizontal('left')}
                aria-label="Scroll left"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#262626] bg-[#171717] text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollHorizontal('right')}
                aria-label="Scroll right"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#262626] bg-[#171717] text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Portfolio Container */}
        <motion.div
          ref={scrollTrackRef}
          layout
          onMouseEnter={() => {
            if (viewMode === 'horizontal') setIsTrackPaused(true);
          }}
          onMouseLeave={() => {
            if (viewMode === 'horizontal') setIsTrackPaused(false);
          }}
          onTouchStart={() => {
            if (viewMode === 'horizontal') setIsTrackPaused(true);
          }}
          onTouchEnd={() => {
            if (viewMode === 'horizontal') temporarilyPause(1400);
          }}
          className={
            viewMode === 'horizontal'
              ? 'mt-8 flex items-end gap-6 overflow-x-auto pb-6'
              : 'mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          <AnimatePresence mode="popLayout">
            {displayProjects.map(({ project, renderKey }, index) => {
              const isWideFeatured =
                viewMode === 'grid' && activeCategory === 'All' && index === 0;
              const hasFailed = failedImages[project.id];
              const useFallbackThumb = fallbackImages[project.id];
              const isHovered = hoveredId === project.id;
              const isPreviewActive = activePreviewId === project.id;
              const hasDirectVideo = isDirectVideoFile(project.videoUrl);
              const ytPreviewUrl = getYouTubePreviewEmbedUrl(project.videoUrl);
              const resolvedThumb = useFallbackThumb
                ? getYouTubeThumbnailUrl(project.videoUrl, 'hqdefault') || project.thumbnailUrl
                : project.thumbnailUrl;

              const wrapperClass =
                viewMode === 'horizontal'
                  ? `flex shrink-0 ${getHorizontalCardWidth(project.aspectRatio)}`
                  : `flex ${isWideFeatured ? 'md:col-span-2' : ''}`;

              const mediaAspectClass =
                viewMode === 'horizontal'
                  ? getHorizontalMediaAspect(project.aspectRatio)
                  : isWideFeatured
                  ? 'aspect-[16/9] md:aspect-[21/10]'
                  : 'aspect-[4/3]';

              return (
                <motion.div
                  key={renderKey}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={wrapperClass}
                >
                  <TiltCard3D className="flex w-full" maxTilt={4}>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      onMouseEnter={() => setHoveredId(project.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#171717] text-left transition-colors duration-200 hover:border-[#FF6A00]/75 hover:shadow-[0_18px_45px_rgba(255,106,0,0.16)] cursor-pointer"
                    >
                      {/* Media Preview Slot */}
                      <div className={`relative w-full overflow-hidden bg-[#0D0D0D] ${mediaAspectClass}`}>
                        {isHovered && hasDirectVideo ? (
                          <video
                            src={project.videoUrl}
                            poster={resolvedThumb}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="none"
                            className="h-full w-full object-cover"
                          />
                        ) : resolvedThumb && !hasFailed ? (
                          <img
                            src={resolvedThumb}
                            alt={project.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() => {
                              if (!useFallbackThumb && getYouTubeThumbnailUrl(project.videoUrl, 'hqdefault')) {
                                setFallbackImages((prev) => ({ ...prev, [project.id]: true }));
                              } else {
                                setFailedImages((prev) => ({ ...prev, [project.id]: true }));
                              }
                            }}
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                          />
                        ) : project.visualVariant ? (
                          <CustomMotionPreview
                            variant={project.visualVariant}
                            title={project.title}
                            isHovered={isHovered}
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#171717] to-[#080808] p-6 text-center">
                            <Film className="h-9 w-9 text-[#FF6A00]" />
                            <p className="font-display mt-2 text-2xl text-neutral-300">
                              {project.title}
                            </p>
                          </div>
                        )}

                        {isPreviewActive && ytPreviewUrl && (
                          <iframe
                            src={ytPreviewUrl}
                            title={`${project.title} preview`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            className="pointer-events-none absolute inset-0 h-full w-full scale-[1.18] border-0"
                          />
                        )}

                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-[#080808]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65"
                        />

                        <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#080808]/75 text-[#F5F2EC] backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:border-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-[#080808] group-hover:shadow-[0_0_24px_rgba(255,106,0,0.5)]">
                          <Play className="ml-0.5 h-5 w-5 fill-current" />
                        </span>

                        <span className="font-mono absolute right-4 bottom-3 text-xs tabular-nums text-neutral-200">
                          {project.duration}
                        </span>

                        {/* Hover auto-preview scrubber */}
                        <div
                          aria-hidden="true"
                          className="absolute right-0 bottom-0 left-0 h-[3px] bg-white/10"
                        >
                          <span
                            className={`block h-full origin-left bg-[#FF6A00] transition-transform duration-[1800ms] ease-linear ${
                              isHovered ? 'scale-x-100' : 'scale-x-0 duration-200'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Card Body — zero pills, clean unboxed metadata */}
                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                            <span className="font-medium text-[#FF6A00]">{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.aspectRatio}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{project.year}</span>
                          </div>

                          <h3 className="font-display mt-2 text-2xl tracking-wide text-[#F5F2EC] transition-colors group-hover:text-[#FF6A00]">
                            {project.title}
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-400">
                            {project.description}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[#262626] pt-3.5 text-xs text-neutral-500">
                          <span className="truncate pr-2">{project.toolsUsed.join(' · ')}</span>
                          <span className="inline-flex items-center gap-1 font-medium text-neutral-200 transition-colors group-hover:text-[#FF6A00] whitespace-nowrap shrink-0">
                            <span>View Project</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </button>
                  </TiltCard3D>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Subtle Infinite Marquee Project Index Strip */}
      <div className="mt-12 overflow-hidden border-t border-[#171717] pt-6">
        <div className="group/reel-ticker overflow-hidden">
          <div className="animate-cinema-marquee-reverse items-center gap-8 group-hover/reel-ticker:[animation-play-state:paused]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8">
                {PORTFOLIO_PROJECTS.map((item) => (
                  <button
                    key={`${dup}-${item.id}`}
                    type="button"
                    onClick={() => onSelectProject(item)}
                    className="inline-flex items-center gap-3 text-sm text-neutral-400 transition-colors hover:text-[#FF6A00] whitespace-nowrap cursor-pointer"
                  >
                    <span className="font-mono text-xs text-[#FF6A00]">{item.aspectRatio}</span>
                    <span className="font-display text-xl tracking-wider text-[#F5F2EC]">
                      {item.title.split('—')[0].trim()}
                    </span>
                    <span aria-hidden="true" className="text-neutral-700">
                      /
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
