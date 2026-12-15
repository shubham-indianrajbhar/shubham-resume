import { Instagram, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#171717] bg-[#080808] py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center lg:px-10">
        <div>
          <p className="font-display text-2xl tracking-[0.08em] text-[#F5F5F5]">
            {SITE_CONFIG.brandName}
          </p>
          <p className="mt-1 text-sm text-neutral-400">{SITE_CONFIG.tagline}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            aria-label="Email Shubham Rajbhar"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#262626] bg-[#171717] text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Shubham Rajbhar"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#262626] bg-[#171717] text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#262626] bg-[#171717] text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#262626] bg-[#171717] text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1280px] flex-col items-start justify-between gap-3 border-t border-[#171717] px-6 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center lg:px-10">
        <p>© {year} Shubham Rajbhar. All rights reserved.</p>
        <p>{SITE_CONFIG.role}</p>
      </div>
    </footer>
  );
}
