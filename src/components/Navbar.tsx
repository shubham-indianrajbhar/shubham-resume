import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Check, Download, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResume = () => {
    downloadResumePdf();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2200);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#262626] bg-[#080808]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-[#080808]/60 backdrop-blur-sm'
      }`}
    >
      {/* NLE timeline playhead scroll indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#FF6A00]"
      />
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="font-display text-2xl tracking-[0.08em] text-[#F5F2EC] transition-colors hover:text-[#FF6A00] whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="group relative py-1 text-sm font-medium text-neutral-300 transition-colors hover:text-[#F5F2EC] whitespace-nowrap shrink-0"
            >
              {link.label}
              <span className="absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-[#FF6A00] transition-transform duration-200 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (Download Resume) + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleResume}
            className="hidden items-center gap-2 rounded-lg border border-[#FF6A00]/60 bg-[#171717] px-4 py-2 text-xs font-semibold text-[#F5F2EC] transition-all duration-200 hover:border-[#FF6A00] hover:bg-[#FF6A00] hover:text-[#080808] hover:shadow-[0_0_24px_rgba(255,106,0,0.4)] md:inline-flex whitespace-nowrap shrink-0 cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Downloaded</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5 text-[#FF6A00] group-hover:text-current" />
                <span>Download Resume</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#262626] bg-[#171717] text-[#F5F2EC] transition-colors hover:border-[#FF6A00] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#262626] bg-[#080808]/95 px-6 py-6 backdrop-blur-lg md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="flex min-h-[44px] items-center border-b border-[#171717] text-base font-medium text-neutral-200 transition-colors hover:text-[#FF6A00]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                handleResume();
                setMobileOpen(false);
              }}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#FF6A00] px-5 py-3 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#FF8533]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
