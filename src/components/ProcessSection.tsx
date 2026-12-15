import { useState } from 'react';
import { motion } from 'motion/react';
import { Film, Lightbulb, Scissors, Sliders, Sparkles, Volume2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/portfolioData';

const STAGE_ICONS = [Lightbulb, Film, Scissors, Sparkles, Volume2, Sliders];

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="process" className="relative py-20 lg:py-28">
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#FF6A00]">WORKFLOW</p>
            <h2 className="font-display mt-2 text-5xl tracking-wide text-[#F5F2EC] sm:text-6xl">
              My Creative Process
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-300">
            From concept to final cut—six connected post-production stages synced along one
            cinematic timeline.
          </p>
        </div>

        {/* Horizontal NLE Timeline Track */}
        <div className="relative mt-14 rounded-2xl border border-[#222222] bg-[#0B0B0B]/75 p-6 backdrop-blur-sm sm:p-8 lg:p-10">
          {/* Glowing horizontal timeline wire behind nodes */}
          <div
            aria-hidden="true"
            className="absolute top-[4.1rem] right-10 left-10 hidden h-[2px] bg-[#262626] lg:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#FF6A00] via-[#FF8533] to-[#FF6A00]/30"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
            {PROCESS_STEPS.map((step, index) => {
              const isSelected = activeIndex === index;
              const IconComponent = STAGE_ICONS[index % STAGE_ICONS.length];

              return (
                <motion.button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative flex flex-col text-left cursor-pointer"
                >
                  <div className="relative z-10 flex items-center gap-4 lg:block">
                    {/* Circular glowing node matching visual reference */}
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-200 ${
                        isSelected
                          ? 'border-[#FF6A00] bg-[#FF6A00] text-[#080808] shadow-[0_0_26px_rgba(255,106,0,0.55)]'
                          : 'border-[#FF6A00]/45 bg-[#141414] text-[#FF6A00] group-hover:border-[#FF6A00]'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-2 font-mono text-xs tabular-nums lg:mt-4">
                      <span className="font-semibold text-[#FF6A00]">{step.number}</span>
                      <span aria-hidden="true" className="text-neutral-600">
                        ·
                      </span>
                      <span className="text-neutral-400">{step.timecode}</span>
                    </div>
                  </div>

                  <h3
                    className={`font-display mt-3 text-2xl tracking-wide transition-colors ${
                      isSelected ? 'text-[#FF6A00]' : 'text-[#F5F2EC] group-hover:text-[#FF6A00]'
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {step.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
