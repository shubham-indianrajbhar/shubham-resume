import { motion } from 'motion/react';
import { SOFTWARE_SKILLS, SoftwareSkill } from '../data/portfolioData';
import { TiltCard3D } from './TiltCard3D';

function SkillVisualIndicator({ style }: { style: SoftwareSkill['workflowStyle'] }) {
  switch (style) {
    case 'timeline':
      return (
        <div className="space-y-1.5" aria-hidden="true">
          <div className="flex gap-1.5">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="h-2 w-1/3 origin-left rounded-sm bg-[#FF6A00]"
            />
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="h-2 w-1/2 origin-left rounded-sm bg-neutral-700"
            />
            <span className="h-2 w-1/6 rounded-sm bg-[#FF6A00]/60" />
          </div>
          <div className="flex gap-1.5 pl-4">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="h-2 w-2/5 origin-left rounded-sm bg-neutral-700"
            />
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="h-2 w-2/5 origin-left rounded-sm bg-[#FF6A00]/80"
            />
          </div>
        </div>
      );
    case 'keyframes':
      return (
        <svg viewBox="0 0 180 28" className="h-7 w-full" aria-hidden="true">
          <motion.path
            d="M6 22 C 45 22, 55 6, 90 6 C 125 6, 135 22, 174 10"
            fill="none"
            stroke="#FF6A00"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          />
          <polygon points="90,2 94,6 90,10 86,6" fill="#F5F5F5" />
          <polygon points="174,6 178,10 174,14 170,10" fill="#FF6A00" />
          <polygon points="6,18 10,22 6,26 2,22" fill="#FF6A00" />
        </svg>
      );
    case 'compositing':
      return (
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-6 w-10 rounded border border-neutral-600 bg-neutral-800 transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span className="-ml-5 h-6 w-10 rounded border border-[#FF6A00]/70 bg-[#FF6A00]/20 backdrop-blur-xs transition-transform duration-300 group-hover:translate-x-1" />
          <span className="-ml-5 h-6 w-10 rounded border border-white/30 bg-white/10 transition-transform duration-300 group-hover:translate-x-2.5" />
        </div>
      );
    case 'vector':
      return (
        <svg viewBox="0 0 180 28" className="h-7 w-full" aria-hidden="true">
          <line x1="20" y1="20" x2="90" y2="6" stroke="#525252" strokeWidth="1.5" />
          <line x1="90" y1="6" x2="160" y2="20" stroke="#525252" strokeWidth="1.5" />
          <motion.path
            d="M20 20 Q 90 2, 160 20"
            fill="none"
            stroke="#FF6A00"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          />
          <rect x="87" y="3" width="6" height="6" fill="#F5F5F5" />
          <circle cx="20" cy="20" r="3" fill="#FF6A00" />
          <circle cx="160" cy="20" r="3" fill="#FF6A00" />
        </svg>
      );
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#171717] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#FF6A00]">Toolkit</p>
            <h2 className="font-display mt-2 text-4xl tracking-wide text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              Software &amp; Craft Focus
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-400">
            Industry-standard Adobe Creative Cloud tools paired with daily hands-on practice across
            editing, motion design, and visual assets.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SOFTWARE_SKILLS.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex"
            >
              <TiltCard3D className="flex w-full" maxTilt={6}>
                <div className="group flex w-full flex-col justify-between rounded-2xl border border-[#262626] bg-[#171717] p-6 transition-colors duration-200 hover:border-[#FF6A00]/65 hover:shadow-[0_14px_36px_rgba(255,106,0,0.1)]">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      {/* Adobe-inspired clean geometric monogram */}
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#080808] font-sans text-lg font-bold tracking-tight text-[#F5F5F5] transition-colors group-hover:border-[#FF6A00]"
                        style={{ boxShadow: `inset 0 0 0 1px ${skill.accentTint}22` }}
                      >
                        {skill.code}
                      </div>
                      <span className="text-xs text-neutral-500">{skill.role}</span>
                    </div>

                    <h3 className="font-display mt-5 text-2xl tracking-wide text-[#F5F5F5] transition-colors group-hover:text-[#FF6A00]">
                      {skill.name}
                    </h3>

                    <ul className="mt-4 space-y-2 border-t border-[#262626] pt-4 text-sm text-neutral-400">
                      {skill.focusAreas.map((focus) => (
                        <li key={focus} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-[#FF6A00]" aria-hidden="true" />
                          <span>{focus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[#262626] pt-4">
                    <SkillVisualIndicator style={skill.workflowStyle} />
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
