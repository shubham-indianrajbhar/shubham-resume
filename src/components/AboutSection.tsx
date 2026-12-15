import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { Camera } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);
  const [activeChapterId, setActiveChapterId] = useState(SITE_CONFIG.about.chapters[0].id);

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  const activeChapter =
    SITE_CONFIG.about.chapters.find((c) => c.id === activeChapterId) ||
    SITE_CONFIG.about.chapters[0];

  return (
    <section ref={sectionRef} id="about" className="border-b border-[#171717] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait container with parallax movement & viewfinder crop */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-[#262626] bg-[#171717]">
              {!imgError ? (
                <motion.div style={{ y: portraitY }} className="h-[110%] w-full -mt-[5%]">
                  <img
                    src={SITE_CONFIG.about.portraitUrl}
                    alt="Shubham Rajbhar — Video Editor & Motion Graphics Designer"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full origin-[42%_42%] scale-[1.55] object-cover object-[42%_42%] transition-transform duration-700 ease-out group-hover:scale-[1.68]"
                  />
                </motion.div>
              ) : (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-gradient-to-br from-[#171717] to-[#080808] p-8 text-center">
                  <Camera className="h-10 w-10 text-[#FF6A00]" />
                  <p className="font-display mt-3 text-3xl text-[#F5F5F5]">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="mt-1 text-sm text-neutral-400">{SITE_CONFIG.role}</p>
                </div>
              )}

              {/* Subtle viewfinder corner marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l border-[#FF6A00]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r border-[#FF6A00]/70"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent"
              />

              <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between text-xs text-neutral-300">
                <span>{SITE_CONFIG.brandName}</span>
                <span aria-hidden="true">·</span>
                <span>{SITE_CONFIG.contact.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Interactive chaptered editorial bio */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium text-[#FF6A00]">About Me</p>
              <h2 className="font-display mt-2 text-4xl tracking-wide text-[#F5F5F5] sm:text-5xl lg:text-6xl">
                {SITE_CONFIG.about.heading}
              </h2>

              {/* Interactive Chapter Tabs */}
              <div
                role="tablist"
                aria-label="About Shubham chapters"
                className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {SITE_CONFIG.about.chapters.map((chapter) => {
                  const isActive = chapter.id === activeChapterId;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveChapterId(chapter.id)}
                      className={`flex flex-col items-start rounded-xl border px-3.5 py-3 text-left transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-[#FF6A00] bg-[#171717] text-[#F5F5F5]'
                          : 'border-[#262626] bg-[#101010] text-neutral-400 hover:border-neutral-600 hover:text-neutral-200'
                      }`}
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#FF6A00]">
                        {chapter.number}
                      </span>
                      <span className="mt-1 text-xs font-semibold whitespace-nowrap">
                        {chapter.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Chapter Narrative */}
              <div className="mt-6 min-h-[175px] rounded-2xl border border-[#262626] bg-[#121212] p-6 sm:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChapter.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <p className="font-display text-2xl tracking-wide text-[#F5F5F5] sm:text-3xl">
                      {activeChapter.title}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-neutral-300">
                      {activeChapter.body}
                    </p>
                    <p className="mt-4 border-t border-[#262626] pt-3.5 text-xs font-medium text-[#FF6A00]">
                      {activeChapter.highlight}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#171717] pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs text-neutral-500">Focus</p>
                <p className="mt-1 text-sm font-medium text-[#F5F5F5]">
                  Storytelling &amp; Rhythm
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Mindset</p>
                <p className="mt-1 text-sm font-medium text-[#F5F5F5]">
                  Always Learning &amp; Evolving
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-500">Collaboration</p>
                <p className="mt-1 text-sm font-medium text-[#F5F5F5]">
                  Creators, Brands &amp; Agencies
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
