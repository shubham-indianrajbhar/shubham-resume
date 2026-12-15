import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Film, Play } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/portfolioData';

interface PortfolioSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

function ReelCustomPreview({
  variant,
  title,
}: {
  variant: 'reel-kinetic' | 'reel-speedramp';
  title: string;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#141414] via-[#0B0B0B] to-[#231004] p-6">
      {/* Subtle 9:16 mobile reel outline inside card */}
      <div className="relative flex h-[86%] w-[150px] flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#080808]/90 p-3.5 shadow-2xl transition-transform duration-500 ease-out group-hover:scale-105">
        <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500">
          <span>9:16 REEL</span>
          <span className="text-[#FF6A00]">60 FPS</span>
        </div>

        {variant === 'reel-kinetic' ? (
          <div className="my-auto space-y-1.5 text-center">
            <p className="font-display text-2xl leading-none tracking-wider text-[#F5F5F5]">
              HOOK
            </p>
            <p className="font-display text-2xl leading-none tracking-wider text-[#FF6A00]">
              CUT
            </p>
            <p className="font-display text-2xl leading-none tracking-wider text-neutral-400">
              RETAIN
            </p>
          </div>
        ) : (
          <div className="my-auto flex flex-col items-center gap-2">
            <svg
              viewBox="0 0 120 48"
              className="h-12 w-full"
              aria-hidden="true"
            >
              <path
                d="M4 40 C 26 40, 32 8, 56 8 C 80 8, 86 38, 116 14"
                fill="none"
                stroke="#FF6A00"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="56" cy="8" r="3.5" fill="#F5F5F5" />
              <circle cx="116" cy="14" r="3.5" fill="#FF6A00" />
            </svg>
            <span className="font-mono text-[10px] tracking-widest text-neutral-300 uppercase">
              Speed Ramp
            </span>
          </div>
        )}

        {/* Audio waveform bars */}
        <div className="flex h-5 items-end justify-center gap-1" aria-label={title}>
          {[40, 85, 55, 95, 65, 90, 45, 75, 60, 80].map((h, idx) => (
            <span
              key={idx}
              className="w-1 rounded-full bg-[#FF6A00]/75 transition-all duration-300 group-hover:bg-[#FF6A00]"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="work" className="border-b border-[#171717] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#FF6A00]">Selected Works</p>
            <h2 className="font-display mt-2 text-4xl tracking-wide text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              My Portfolio
            </h2>
          </div>

          {/* Interactive category filter controls */}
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
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FF6A00] text-[#080808] shadow-sm'
                      : 'text-neutral-400 hover:bg-[#171717] hover:text-[#F5F5F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isWideFeatured = activeCategory === 'All' && index === 0;
              const hasFailed = failedImages[project.id];

              return (
                <motion.button
                  key={project.id}
                  layout
                  type="button"
                  onClick={() => onSelectProject(project)}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#262626] bg-[#171717] text-left transition-all duration-200 hover:border-[#FF6A00]/70 hover:shadow-[0_14px_40px_rgba(255,106,0,0.12)] cursor-pointer ${
                    isWideFeatured ? 'md:col-span-2' : ''
                  }`}
                >
                  {/* Media Thumbnail Slot */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#0D0D0D] ${
                      isWideFeatured ? 'aspect-[16/9] md:aspect-[21/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    {project.thumbnailUrl && !hasFailed ? (
                      <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : project.visualVariant ? (
                      <ReelCustomPreview
                        variant={project.visualVariant}
                        title={project.title}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#171717] to-[#080808] p-6 text-center">
                        <Film className="h-9 w-9 text-[#FF6A00]" />
                        <p className="font-display mt-2 text-2xl text-neutral-300">
                          {project.title}
                        </p>
                      </div>
                    )}

                    {/* Measured Scrim */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-[#080808]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65"
                    />

                    {/* Play Button */}
                    <span className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#080808]/75 text-[#F5F5F5] backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:border-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-[#080808] group-hover:shadow-[0_0_24px_rgba(255,106,0,0.5)]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>

                    {/* Duration timecode */}
                    <span className="font-mono absolute right-4 bottom-3 text-xs tabular-nums text-neutral-200">
                      {project.duration}
                    </span>
                  </div>

                  {/* Card Body — zero pills, clean unboxed metadata */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
                        <span className="text-[#FF6A00]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.aspectLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="font-display mt-2 text-2xl tracking-wide text-[#F5F5F5] transition-colors group-hover:text-[#FF6A00] sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#262626] pt-3.5 text-xs text-neutral-500">
                      <span>{project.toolsUsed.join(' · ')}</span>
                      <span className="font-medium text-neutral-300 transition-colors group-hover:text-[#FF6A00] whitespace-nowrap shrink-0">
                        Watch Edit
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
