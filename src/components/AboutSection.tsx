import { useState } from 'react';
import { motion } from 'motion/react';
import { Camera } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="border-b border-[#171717] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait container */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="group relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-[#262626] bg-[#171717]">
              {!imgError ? (
                <img
                  src={SITE_CONFIG.about.portraitUrl}
                  alt="Shubham Rajbhar working in his dark video editing studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full min-h-[380px] flex-col items-center justify-center bg-gradient-to-br from-[#171717] to-[#080808] p-8 text-center">
                  <Camera className="h-10 w-10 text-[#FF6A00]" />
                  <p className="font-display mt-3 text-3xl text-[#F5F5F5]">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="mt-1 text-sm text-neutral-400">{SITE_CONFIG.role}</p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent"
              />

              <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between text-xs text-neutral-300">
                <span>{SITE_CONFIG.brandName}</span>
                <span aria-hidden="true">·</span>
                <span>{SITE_CONFIG.contact.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Editorial bio */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium text-[#FF6A00]">About Me</p>
            <h2 className="font-display mt-2 text-4xl tracking-wide text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              {SITE_CONFIG.about.heading}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-neutral-300">
              {SITE_CONFIG.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#171717] pt-7 sm:grid-cols-3">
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
