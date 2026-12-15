import { MouseEvent, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Film, Play } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolioData';
import { getYouTubePreviewEmbedUrl, getYouTubeThumbnailUrl } from '../utils/youtube';

interface FloatingDeck3DProps {
  onSelectProject: (project: PortfolioProject) => void;
}

function isDirectVideoFile(url: string): boolean {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url.trim());
}

const CARD_VARIANTS = [
  { height: 'h-[265px] lg:h-[305px]', tiltY: -10, yOffset: 8, delay: 0 },
  { height: 'h-[285px] lg:h-[330px]', tiltY: -6, yOffset: -10, delay: 0.35 },
  { height: 'h-[295px] lg:h-[345px]', tiltY: -4, yOffset: 6, delay: 0.7 },
  { height: 'h-[275px] lg:h-[320px]', tiltY: -8, yOffset: -8, delay: 0.2 },
  { height: 'h-[290px] lg:h-[335px]', tiltY: -5, yOffset: 10, delay: 0.5 },
];

export function FloatingDeck3D({ onSelectProject }: FloatingDeck3DProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activePreviewIdx, setActivePreviewIdx] = useState<number | null>(null);
  const [fallbackImages, setFallbackImages] = useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const scrollRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (hoveredIdx === null || prefersReducedMotion) {
      setActivePreviewIdx(null);
      return;
    }
    const timer = window.setTimeout(() => {
      setActivePreviewIdx(hoveredIdx);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [hoveredIdx, prefersReducedMotion]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const parallaxY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const featuredProjects = PORTFOLIO_PROJECTS.slice(0, 5);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * -18);
    mouseY.set(ny * -10);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredIdx(null);
  };

  const scrollTrack = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -300 : 300,
      behavior: 'smooth',
    });
  };

  const scrollToAllProjects = () => {
    const el = document.querySelector('#work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="floating-reel"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden py-20 lg:py-28"
    >
      {/* Subtle amber glow behind S-curved strip & floating cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-10 h-[380px] w-[620px] -translate-y-1/2 rounded-full bg-[#FF6A00]/[0.08] blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Editorial Intro Column */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <p className="font-mono text-xs tracking-widest text-[#FF6A00]">PORTFOLIO</p>
            <h2 className="font-display mt-2 text-5xl tracking-wide text-[#F5F2EC] sm:text-6xl">
              My Projects
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              Explore selected video edits, commercial ads, motion packs, and retention cuts angled
              across the timeline.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={scrollToAllProjects}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#FF6A00] transition-colors hover:text-[#FF8533] cursor-pointer"
              >
                <span>Explore All Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="mt-8 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollTrack('left')}
                aria-label="Scroll floating projects left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#141414]/90 text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack('right')}
                aria-label="Scroll floating projects right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2A2A2A] bg-[#141414]/90 text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Right Side: Angled Floating 3D Project Cards */}
          <div className="lg:col-span-8">
            <motion.div
              ref={scrollRef}
              style={prefersReducedMotion ? undefined : { x: parallaxX, y: parallaxY }}
              className="flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-2 py-8"
            >
              {featuredProjects.map((project, idx) => {
                const cfg = CARD_VARIANTS[idx % CARD_VARIANTS.length];
                const isHovered = hoveredIdx === idx;
                const isPreviewActive = activePreviewIdx === idx;
                const hasDirectVideo = isDirectVideoFile(project.videoUrl);
                const ytPreviewUrl = getYouTubePreviewEmbedUrl(project.videoUrl);
                const useFallbackThumb = fallbackImages[project.id];
                const hasFailed = failedImages[project.id];
                const resolvedThumb = useFallbackThumb
                  ? getYouTubeThumbnailUrl(project.videoUrl, 'hqdefault') || project.thumbnailUrl
                  : project.thumbnailUrl;

                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="shrink-0 snap-center"
                    style={{
                      perspective: '1100px',
                      zIndex: isHovered ? 30 : 10 + idx,
                    }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { y: isHovered ? cfg.yOffset - 12 : [cfg.yOffset, cfg.yOffset - 6, cfg.yOffset] }
                      }
                      transition={
                        isHovered
                          ? { duration: 0.2 }
                          : {
                              duration: 4.5 + idx * 0.5,
                              delay: cfg.delay,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }
                      }
                      className={`group relative w-[235px] sm:w-[250px] ${cfg.height} overflow-hidden rounded-2xl border bg-[#141414] text-left transition-all duration-300 ease-out cursor-pointer ${
                        isHovered
                          ? 'border-[#FF6A00] shadow-[0_24px_55px_rgba(255,106,0,0.3)]'
                          : 'border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.78)]'
                      }`}
                      style={{
                        transform: isHovered
                          ? 'rotateY(0deg) scale(1.06)'
                          : `rotateY(${cfg.tiltY}deg) scale(1)`,
                        transformStyle: 'preserve-3d',
                      }}
                    >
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
                              setFallbackImages((p) => ({ ...p, [project.id]: true }));
                            } else {
                              setFailedImages((p) => ({ ...p, [project.id]: true }));
                            }
                          }}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        />
                      ) : (
                        <div
                          className="flex h-full w-full flex-col items-center justify-center p-5 text-center"
                          style={{
                            background: `linear-gradient(155deg, ${project.previewPalette.primary}28 0%, #121212 58%, #080808 100%)`,
                          }}
                        >
                          <Film className="h-8 w-8 text-[#FF6A00]" />
                          <p className="font-display mt-3 text-xl tracking-wide text-[#F5F2EC]">
                            {project.title.split('—')[0].trim()}
                          </p>
                        </div>
                      )}

                      {isPreviewActive && ytPreviewUrl && (
                        <iframe
                          src={ytPreviewUrl}
                          title={`${project.title} preview`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.22] border-0"
                        />
                      )}

                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/25 to-transparent"
                      />

                      <div className="absolute top-3.5 right-4 left-4 flex items-center justify-between font-mono text-[10px] text-neutral-300">
                        <span className="text-[#FF6A00]">FRM 0{idx + 1}</span>
                        <span>{project.duration}</span>
                      </div>

                      {/* Bottom Title & Play Button */}
                      <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-display truncate text-xl tracking-wide text-[#F5F2EC]">
                            {project.title.split('—')[0].trim()}
                          </p>
                          <p className="truncate text-xs text-neutral-400">{project.category}</p>
                        </div>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#080808]/80 text-[#F5F2EC] transition-all duration-200 group-hover:border-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-[#080808]">
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                        </span>
                      </div>
                    </motion.button>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
