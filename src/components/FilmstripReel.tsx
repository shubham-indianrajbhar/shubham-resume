import { useState } from 'react';
import { Film, Play } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject, SITE_CONFIG } from '../data/portfolioData';

interface FilmstripReelProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export function FilmstripReel({ onSelectProject }: FilmstripReelProps) {
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  const showreelItem: PortfolioProject = {
    id: 'showreel-2026',
    ...SITE_CONFIG.showreel,
  };

  // Pick projects with image stills + showreel for the moving 35mm strip
  const reelFrames = [
    showreelItem,
    ...PORTFOLIO_PROJECTS.filter((p) => Boolean(p.thumbnailUrl)),
  ];

  return (
    <div className="relative overflow-hidden border-t border-b border-[#1D1D1D] bg-[#0B0B0B] py-4">
      {/* Top 35mm Sprocket Track */}
      <div
        aria-hidden="true"
        className="mb-3 h-2.5 w-full opacity-55"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to right, #262626 0px, #262626 12px, transparent 12px, transparent 26px)',
        }}
      />

      {/* Scrolling Film Frames */}
      <div className="group/strip overflow-hidden">
        <div className="animate-cinema-marquee items-center gap-4 group-hover/strip:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-4 pr-4">
              {reelFrames.map((item, idx) => (
                <button
                  key={`${dup}-${item.id}`}
                  type="button"
                  onClick={() => onSelectProject(item)}
                  aria-label={`Play ${item.title}`}
                  className="group relative flex h-28 w-52 shrink-0 flex-col justify-between overflow-hidden rounded-lg border border-[#262626] bg-[#141414] p-2.5 text-left transition-all duration-200 hover:border-[#FF6A00] hover:shadow-[0_0_24px_rgba(255,106,0,0.22)] cursor-pointer sm:h-32 sm:w-60"
                >
                  {item.thumbnailUrl && !failed[item.id] ? (
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      onError={() => setFailed((p) => ({ ...p, [item.id]: true }))}
                      className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-95"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#171717]">
                      <Film className="h-6 w-6 text-[#FF6A00]" />
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/45"
                  />

                  <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tabular-nums text-neutral-300">
                    <span className="text-[#FF6A00]">
                      FRM 0{idx + 1}A
                    </span>
                    <span>{item.duration}</span>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-2">
                    <p className="truncate text-xs font-semibold text-[#F5F5F5]">
                      {item.title}
                    </p>
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF6A00] text-[#080808] opacity-90 transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-3 w-3 fill-current" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 35mm Sprocket Track */}
      <div
        aria-hidden="true"
        className="mt-3 h-2.5 w-full opacity-55"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to right, #262626 0px, #262626 12px, transparent 12px, transparent 26px)',
        }}
      />
    </div>
  );
}
