import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Film,
  Megaphone,
  PlaySquare,
  Sliders,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { SERVICES_LIST, ServiceItem } from '../data/portfolioData';
import { TiltCard3D } from './TiltCard3D';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function renderServiceIcon(iconName: ServiceItem['iconName']) {
  const iconClass = 'h-5 w-5 text-[#FF6A00]';
  switch (iconName) {
    case 'film':
      return <Film className={iconClass} />;
    case 'smartphone':
      return <Smartphone className={iconClass} />;
    case 'play-square':
      return <PlaySquare className={iconClass} />;
    case 'sparkles':
      return <Sparkles className={iconClass} />;
    case 'megaphone':
      return <Megaphone className={iconClass} />;
    case 'sliders':
      return <Sliders className={iconClass} />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-[#171717] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-[#FF6A00]">What I Do</p>
            <h2 className="font-display mt-2 text-4xl tracking-wide text-[#F5F5F5] sm:text-5xl lg:text-6xl">
              Editing &amp; Motion Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-neutral-400">
            Tailored post-production built for creators, brands, and agencies looking for clean
            storytelling and consistent visual polish.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex"
            >
              <TiltCard3D className="flex w-full" maxTilt={5}>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="group flex w-full flex-col justify-between rounded-2xl border border-[#262626] bg-[#171717] p-7 text-left transition-colors duration-200 hover:border-[#FF6A00]/65 hover:shadow-[0_14px_40px_rgba(255,106,0,0.1)] cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#262626] bg-[#080808] transition-colors group-hover:border-[#FF6A00]/50">
                        {renderServiceIcon(service.iconName)}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-neutral-500">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="font-display mt-6 text-2xl tracking-wide text-[#F5F5F5] transition-colors group-hover:text-[#FF6A00] sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-7 flex w-full items-center justify-between gap-4 border-t border-[#262626] pt-4">
                    <span className="text-xs text-neutral-400">{service.deliverables}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6A00] opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 whitespace-nowrap shrink-0">
                      Inquire
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
