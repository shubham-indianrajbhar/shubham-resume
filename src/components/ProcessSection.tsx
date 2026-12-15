import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/portfolioData';

export function ProcessSection() {
  return (
    <section id="process" className="border-b border-[#171717] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#FF6A00]">Workflow</p>
            <h2 className="font-display mt-2 text-4xl tracking-wide text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              My Creative Process
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-400">
            A structured five-stage edit pipeline that keeps communication clear and brings
            intention to every cut.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative mt-14">
          {/* Desktop horizontal animated track */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-0 left-0 hidden h-[1px] bg-[#262626] lg:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#FF6A00] via-[#FF6A00]/70 to-[#262626]"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col"
              >
                {/* Step node */}
                <div className="relative z-10 flex items-center gap-4 lg:block">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#262626] bg-[#171717] font-mono text-sm font-medium tabular-nums text-[#FF6A00] transition-all duration-200 group-hover:border-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-[#080808] group-hover:shadow-[0_0_24px_rgba(255,106,0,0.35)]">
                    {step.number}
                  </div>
                  <span className="font-mono text-xs tabular-nums text-neutral-500 lg:mt-4 lg:block">
                    {step.timecode}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-2xl tracking-wide text-[#F5F5F5] transition-colors group-hover:text-[#FF6A00]">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
