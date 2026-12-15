import { useEffect, useState } from 'react';

interface ReelFrameNav {
  id: string;
  code: string;
  label: string;
}

const REEL_FRAMES: ReelFrameNav[] = [
  { id: '#top', code: '01', label: 'Hero' },
  { id: '#floating-reel', code: '02', label: 'Projects' },
  { id: '#work', code: '03', label: 'Gallery' },
  { id: '#about', code: '04', label: 'About' },
  { id: '#skills', code: '05', label: 'Skills' },
  { id: '#process', code: '06', label: 'Process' },
  { id: '#contact', code: '07', label: 'Contact' },
];

export function VerticalFilmReelScroll() {
  const [activeId, setActiveId] = useState('#top');

  useEffect(() => {
    const sections = REEL_FRAMES.map((frame) => ({
      id: frame.id,
      el: document.querySelector(frame.id),
    })).filter((item): item is { id: string; el: Element } => Boolean(item.el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const matched = sections.find((s) => s.el === visible[0].target);
          if (matched) {
            setActiveId(matched.id);
          }
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((s) => observer.observe(s.el));
    return () => observer.disconnect();
  }, []);

  const scrollToFrame = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside
      aria-label="Section index navigation"
      className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex"
    >
      {REEL_FRAMES.map((frame) => {
        const isActive = activeId === frame.id;
        return (
          <button
            key={frame.id}
            type="button"
            onClick={() => scrollToFrame(frame.id)}
            aria-label={`Jump to ${frame.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex h-5 w-5 items-center justify-center cursor-pointer"
          >
            <span
              className={`block rounded-full transition-all duration-200 ${
                isActive
                  ? 'h-2.5 w-2.5 bg-[#FF6A00] shadow-[0_0_12px_rgba(255,106,0,0.85)]'
                  : 'h-1.5 w-1.5 bg-white/30 group-hover:scale-125 group-hover:bg-[#FF6A00]'
              }`}
            />
            <span className="pointer-events-none absolute right-7 rounded-md border border-[#262626] bg-[#121212] px-2.5 py-1 font-mono text-[10px] text-[#F5F2EC] opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 whitespace-nowrap">
              {frame.code} · {frame.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
