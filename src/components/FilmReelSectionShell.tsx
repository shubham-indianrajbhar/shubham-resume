import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface FilmReelSectionShellProps {
  children: ReactNode;
  frameCode: string;
  frameTitle: string;
  isLast?: boolean;
}

export function FilmReelSectionShell({
  children,
  frameCode,
  frameTitle,
  isLast = false,
}: FilmReelSectionShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Film reel emergence on entry (0 -> 0.16) and smooth outro exit (0.84 -> 1)
  const contentOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.42, 1, 1, 0.48]);
  const contentScale = useTransform(scrollYProgress, [0, 0.16, 0.84, 1], [0.965, 1, 1, 0.975]);
  const contentY = useTransform(scrollYProgress, [0, 0.16, 0.84, 1], [34, 0, 0, -24]);

  // Top & bottom 35mm sprocket strips gliding horizontally across the gate as you scroll
  const topSprocketX = useTransform(scrollYProgress, [0, 0.4], [-90, 20]);
  const bottomSprocketX = useTransform(scrollYProgress, [0.55, 1], [20, -110]);

  // Gate shutter bars parting open as the section enters the frame
  const leftGateX = useTransform(scrollYProgress, [0, 0.18], ['0%', '-100%']);
  const rightGateX = useTransform(scrollYProgress, [0, 0.18], ['0%', '100%']);

  return (
    <div ref={containerRef} className="relative overflow-x-clip">
      {/* Intro Film Gate Sprocket Header */}
      <div
        aria-hidden="true"
        className="relative overflow-hidden border-t border-b border-[#1A1A1A] bg-[#0B0B0B]/95 py-2"
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { x: topSprocketX }}
          className="h-2 w-[140%] opacity-60"
        >
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, #2A2A2A 0px, #2A2A2A 12px, transparent 12px, transparent 26px)',
            }}
          />
        </motion.div>

        <div className="mx-auto mt-1 flex max-w-[1280px] items-center justify-between px-6 font-mono text-[10px] tracking-widest text-neutral-500 lg:px-10">
          <span className="text-[#FF6A00]">REEL {frameCode} // IN</span>
          <span className="hidden sm:inline">{frameTitle}</span>
          <span>35MM GATE</span>
        </div>

        {/* Mechanical Film Shutter Leaves opening on section intro */}
        {!prefersReducedMotion && (
          <>
            <motion.div
              style={{ x: leftGateX }}
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-[#FF6A00]/12 to-transparent"
            />
            <motion.div
              style={{ x: rightGateX }}
              className="pointer-events-none absolute top-0 right-0 bottom-0 w-1/2 bg-gradient-to-l from-[#FF6A00]/12 to-transparent"
            />
          </>
        )}
      </div>

      {/* Section Body Emerging & Settling Out of the Film Reel */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                opacity: contentOpacity,
                scale: contentScale,
                y: contentY,
              }
        }
        className="will-change-transform"
      >
        {children}
      </motion.div>

      {/* Outro Film Splice Transition Track */}
      {!isLast && (
        <div
          aria-hidden="true"
          className="relative overflow-hidden border-t border-[#171717] bg-[#0A0A0A] py-1.5"
        >
          <div className="mx-auto mb-1 flex max-w-[1280px] items-center justify-between px-6 font-mono text-[9px] tracking-widest text-neutral-600 lg:px-10">
            <span>SPLICE // {frameCode} OUT</span>
            <span className="text-[#FF6A00]/75">NEXT FRAME</span>
          </div>
          <motion.div
            style={prefersReducedMotion ? undefined : { x: bottomSprocketX }}
            className="h-1.5 w-[140%] opacity-45"
          >
            <div
              className="h-full w-full"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to right, #FF6A00 0px, #FF6A00 10px, transparent 10px, transparent 28px)',
              }}
            />
          </motion.div>
        </div>
      )}
    </div>
  );
}
