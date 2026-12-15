import { useEffect, useRef, useState } from 'react';

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [interactiveHover, setInteractiveHover] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    setEnabled(true);
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 3;
    let currentX = targetX;
    let currentY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, [role="tab"], input, select, textarea')
      );
      setInteractiveHover(isInteractive);
    };

    const handleMouseDown = () => setPressed(true);
    const handleMouseUp = () => setPressed(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      ringX += (targetX - ringX) * 0.24;
      ringY += (targetY - ringY) * 0.24;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  const ringScale = pressed ? 'scale-75' : interactiveHover ? 'scale-150' : 'scale-100';

  return (
    <>
      {/* Ambient cinema orange glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-10 h-[480px] w-[480px] rounded-full opacity-55 mix-blend-screen will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 106, 0, 0.11) 0%, rgba(255, 106, 0, 0.03) 42%, rgba(8, 8, 8, 0) 70%)',
        }}
      />

      {/* Camera viewfinder focus ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 h-9 w-9 will-change-transform"
      >
        <div
          className={`relative h-full w-full rounded-full border transition-all duration-150 ease-out ${ringScale} ${
            interactiveHover
              ? 'border-[#FF6A00] bg-[#FF6A00]/10 shadow-[0_0_16px_rgba(255,106,0,0.35)]'
              : 'border-white/25'
          }`}
        >
          <span className="absolute -top-1 left-1/2 h-1.5 w-[1px] -translate-x-1/2 bg-[#FF6A00]/80" />
          <span className="absolute -bottom-1 left-1/2 h-1.5 w-[1px] -translate-x-1/2 bg-[#FF6A00]/80" />
          <span className="absolute top-1/2 -left-1 h-[1px] w-1.5 -translate-y-1/2 bg-[#FF6A00]/80" />
          <span className="absolute top-1/2 -right-1 h-[1px] w-1.5 -translate-y-1/2 bg-[#FF6A00]/80" />
        </div>
      </div>
    </>
  );
}
