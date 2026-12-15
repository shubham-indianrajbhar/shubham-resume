import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Film, Pause, Play, RotateCcw, X } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import {
  extractYouTubeId,
  getYouTubePlayerEmbedUrl,
  isYouTubeShortsUrl,
} from '../utils/youtube';

interface VideoModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

function getEmbedUrl(url: string): { type: 'iframe' | 'video' | 'preview'; src?: string } {
  const trimmed = url.trim();
  if (!trimmed) {
    return { type: 'preview' };
  }

  // YouTube / YouTube Shorts
  const ytEmbed = getYouTubePlayerEmbedUrl(trimmed);
  if (ytEmbed) {
    return {
      type: 'iframe',
      src: ytEmbed,
    };
  }

  // Vimeo
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // Instagram Reel / Post
  const igMatch = trimmed.match(/instagram\.com\/(?:reel|p|tv)\/([a-zA-Z0-9_-]+)/);
  if (igMatch && igMatch[1]) {
    return {
      type: 'iframe',
      src: `https://www.instagram.com/reel/${igMatch[1]}/embed`,
    };
  }

  return { type: 'video', src: trimmed };
}

function parseDurationSeconds(duration: string): number {
  const parts = duration.split(':').map((n) => parseInt(n, 10));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return parts[0] * 60 + parts[1];
  }
  return 45;
}

function formatTimecode(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const frames = Math.floor((seconds % 1) * 24);
  const pad = (v: number) => String(v).padStart(2, '0');
  return `00:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

export function VideoModal({ project, onClose }: VideoModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [imgError, setImgError] = useState(false);

  const totalSeconds = useMemo(
    () => (project ? parseDurationSeconds(project.duration) : 45),
    [project]
  );

  const media = useMemo(
    () => (project ? getEmbedUrl(project.videoUrl) : { type: 'preview' as const }),
    [project]
  );

  useEffect(() => {
    if (!project) return;
    setIsPlaying(true);
    setElapsed(0);
    setImgError(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' && media.type === 'preview') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, media.type]);

  // Built-in interactive playback ticker when no external MP4/YouTube URL is wired yet
  useEffect(() => {
    if (!project || media.type !== 'preview' || !isPlaying) return;
    const interval = window.setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.08;
        return next >= totalSeconds ? 0 : next;
      });
    }, 80);
    return () => window.clearInterval(interval);
  }, [project, media.type, isPlaying, totalSeconds]);

  const progressPercent = totalSeconds > 0 ? Math.min(100, (elapsed / totalSeconds) * 100) : 0;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, clipPath: 'circle(8% at 50% 50%)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'circle(120% at 50% 50%)' }}
            exit={{ opacity: 0, scale: 0.95, clipPath: 'circle(8% at 50% 50%)' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-[#262626] bg-[#121212] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#262626] px-6 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <span className="text-[#FF6A00]">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.clientOrType}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.aspectLabel}</span>
                </div>
                <h3
                  id="video-modal-title"
                  className="font-display mt-0.5 truncate text-2xl tracking-wide text-[#F5F5F5] sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#262626] bg-[#171717] text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video Stage */}
            <div className="relative flex w-full items-center justify-center overflow-hidden bg-[#080808]">
              {media.type === 'iframe' && media.src && (
                <div
                  className={
                    isYouTubeShortsUrl(project.videoUrl)
                      ? 'aspect-[9/16] w-full max-w-[360px] max-h-[75vh]'
                      : 'aspect-video w-full'
                  }
                >
                  <iframe
                    src={media.src}
                    title={project.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              )}

              {media.type === 'video' && media.src && (
                <div className="aspect-video w-full">
                  <video
                    src={media.src}
                    controls
                    autoPlay
                    playsInline
                    poster={project.thumbnailUrl}
                    className="h-full w-full bg-black object-contain"
                  />
                </div>
              )}

              {media.type === 'preview' && (
                <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden">
                  {/* Visual Reel Canvas */}
                  {project.thumbnailUrl && !imgError ? (
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-linear"
                      style={{
                        transform: isPlaying
                          ? `scale(${1 + (progressPercent / 100) * 0.08})`
                          : 'scale(1.02)',
                      }}
                    />
                  ) : (
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center p-8"
                      style={{
                        background: `radial-gradient(circle at center, ${project.previewPalette.primary}22 0%, #080808 75%)`,
                      }}
                    >
                      <Film className="h-12 w-12 text-[#FF6A00]" />
                      <p className="font-display mt-4 text-center text-4xl tracking-wider text-[#F5F5F5] sm:text-5xl">
                        {project.title}
                      </p>
                      <p className="mt-2 text-xs text-neutral-400">
                        {project.aspectLabel} · Interactive Cut Preview
                      </p>
                    </div>
                  )}

                  {/* Cinematic letterbox scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/45"
                  />

                  {/* Top frame indicator */}
                  <div className="relative z-10 flex items-center justify-between px-5 pt-4 text-xs font-mono text-neutral-300">
                    <span>SEQ // {project.id.toUpperCase()}</span>
                    <span className="tabular-nums text-[#FF6A00]">
                      {formatTimecode(elapsed)} / {project.duration}:00
                    </span>
                  </div>

                  {/* Interactive Player Controls Bar */}
                  <div className="relative z-10 px-5 pb-4">
                    {/* Scrubber */}
                    <input
                      type="range"
                      min={0}
                      max={totalSeconds}
                      step={0.1}
                      value={elapsed}
                      onChange={(e) => setElapsed(parseFloat(e.target.value))}
                      aria-label="Scrub preview timeline"
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#FF6A00]"
                    />

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setIsPlaying((p) => !p)}
                          aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FF6A00] text-[#080808] transition-colors hover:bg-[#FF8533] cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="h-4 w-4 fill-current" />
                          ) : (
                            <Play className="ml-0.5 h-4 w-4 fill-current" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setElapsed(0);
                            setIsPlaying(true);
                          }}
                          aria-label="Restart preview"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-black/50 text-neutral-200 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] cursor-pointer"
                        >
                          <RotateCcw className="h-4 w-4" />
                        </button>

                        <span className="text-xs text-neutral-300">
                          Preview Reel · Replace <code className="text-[#FF6A00]">videoUrl</code> in{' '}
                          <code className="text-neutral-200">portfolioData.ts</code> to play your
                          MP4 or YouTube link
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Project Details Footer */}
            <div className="flex flex-col justify-between gap-4 border-t border-[#262626] px-6 py-5 sm:flex-row sm:items-center">
              <p className="max-w-2xl text-sm leading-relaxed text-neutral-300">
                {project.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 shrink-0">
                <div>
                  <span className="text-neutral-500">Tools: </span>
                  <span className="text-neutral-200">{project.toolsUsed.join(' · ')}</span>
                </div>
                {extractYouTubeId(project.videoUrl) && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] bg-[#171717] px-3 py-1.5 font-medium text-neutral-200 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
