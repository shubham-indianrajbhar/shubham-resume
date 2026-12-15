import { FormEvent, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SERVICES_LIST, SITE_CONFIG } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/resumePdf';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  preselectedService: string;
}

const COUNTRY_CODES = [
  { code: '+91', label: '+91 (IN)' },
  { code: '+1', label: '+1 (US/CA)' },
  { code: '+44', label: '+44 (UK)' },
  { code: '+971', label: '+971 (UAE)' },
  { code: '+61', label: '+61 (AU)' },
  { code: '+65', label: '+65 (SG)' },
  { code: '+49', label: '+49 (DE)' },
  { code: '+33', label: '+33 (FR)' },
];

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [mobileNumber, setMobileNumber] = useState('');
  const [projectType, setProjectType] = useState(SERVICES_LIST[0].title);
  const [details, setDetails] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [resumeDownloaded, setResumeDownloaded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleDownloadResume = () => {
    downloadResumePdf();
    setResumeDownloaded(true);
    window.setTimeout(() => setResumeDownloaded(false), 2400);
  };

  useEffect(() => {
    if (preselectedService) {
      setProjectType(preselectedService);
      setSubmitted(false);
    }
  }, [preselectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback handled silently
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const digitsOnlyPhone = mobileNumber.replace(/[\s()-]/g, '');
    const trimmedDetails = details.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name so I know who to address.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }
    if (!digitsOnlyPhone || !/^\d{7,15}$/.test(digitsOnlyPhone)) {
      setErrorMsg('Please enter a valid mobile number (7 to 15 digits).');
      return;
    }
    if (!trimmedDetails || trimmedDetails.length < 10) {
      setErrorMsg('Please share a brief overview of your project (at least 10 characters).');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: SITE_CONFIG.contact.web3formsAccessKey,
          subject: `New Portfolio Inquiry: ${projectType} — ${trimmedName}`,
          from_name: 'Shubham Rajbhar Portfolio',
          name: trimmedName,
          email: trimmedEmail,
          mobile: `${countryCode} ${digitsOnlyPhone}`,
          project_type: projectType,
          message: trimmedDetails,
          botcheck,
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(
          result.message || 'Unable to send your message right now. Please try again.'
        );
      }
    } catch {
      setErrorMsg('Network error while sending your message. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fullPhoneNumber = `${countryCode} ${mobileNumber.trim()}`;

  const mailtoInquiryHref = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Video Editing Inquiry: ${projectType} — ${name.trim() || 'New Project'}`
  )}&body=${encodeURIComponent(
    `Hi Shubham,\n\nName: ${name}\nEmail: ${email}\nMobile: ${fullPhoneNumber}\nService: ${projectType}\n\nProject Details:\n${details}`
  )}`;

  const whatsappHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi Shubham, I'd like to discuss a ${projectType} project.`
  )}`;

  return (
    <section id="contact" className="relative overflow-hidden py-20 lg:py-28">
      {/* Subtle animated ambient cinema light */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: ['-4%', '6%', '-4%'],
                  y: ['0%', '-6%', '0%'],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-36 left-1/4 h-[420px] w-[420px] rounded-full bg-[#FF6A00]/[0.07] blur-[120px]"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: ['5%', '-5%', '5%'],
                  y: ['-3%', '5%', '-3%'],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-28 right-1/6 h-[320px] w-[320px] rounded-full bg-[#FF6A00]/[0.05] blur-[110px]"
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Heading & direct contact channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tracking-widest text-[#FF6A00]">
                EVERY FRAME HAS A STORY.
              </p>
              <h2 className="font-display mt-2 text-5xl leading-[0.92] tracking-wide text-[#F5F2EC] sm:text-6xl">
                LET&apos;S CREATE SOMETHING{' '}
                <span className="text-[#FF6A00]">UNFORGETTABLE.</span>
              </h2>
              <p className="mt-3 text-lg text-neutral-300">{SITE_CONFIG.contact.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                Whether you need a high-retention social reel, a YouTube edit, or motion graphics
                for your brand, drop your project brief and let&apos;s bring it to life.
              </p>

              {/* Direct Links */}
              <div className="mt-9 space-y-3">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#262626] bg-[#171717] px-4 py-3.5 transition-colors hover:border-[#FF6A00]/60">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="flex min-w-0 flex-1 items-center gap-3.5 text-left"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#080808] text-[#FF6A00]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-neutral-500">Email</p>
                      <p className="truncate text-sm font-medium text-[#F5F5F5]">
                        {SITE_CONFIG.contact.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#262626] bg-[#080808] px-3 text-xs text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#FF6A00] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FF6A00]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* WhatsApp */}
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#262626] bg-[#171717] px-4 py-3.5 transition-colors hover:border-[#FF6A00]/60"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#080808] text-[#FF6A00]">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-neutral-500">WhatsApp</p>
                      <p className="truncate text-sm font-medium text-[#F5F5F5]">
                        {SITE_CONFIG.contact.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF6A00]" />
                </a>

                {/* Instagram */}
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#262626] bg-[#171717] px-4 py-3.5 transition-colors hover:border-[#FF6A00]/60"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#080808] text-[#FF6A00]">
                      <Instagram className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-neutral-500">Instagram</p>
                      <p className="truncate text-sm font-medium text-[#F5F5F5]">
                        {SITE_CONFIG.contact.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF6A00]" />
                </a>

                {/* LinkedIn */}
                <a
                  href={SITE_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#262626] bg-[#171717] px-4 py-3.5 transition-colors hover:border-[#FF6A00]/60"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#080808] text-[#FF6A00]">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs text-neutral-500">LinkedIn</p>
                      <p className="truncate text-sm font-medium text-[#F5F5F5]">
                        {SITE_CONFIG.contact.linkedinHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF6A00]" />
                </a>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1F1F1F] pt-6">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#FF6A00]/60 bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:border-[#FF6A00] hover:bg-[#FF6A00] hover:text-[#080808] hover:shadow-[0_0_24px_rgba(255,106,0,0.35)] whitespace-nowrap cursor-pointer"
                  >
                    {resumeDownloaded ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Resume Downloaded</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4 text-[#FF6A00] group-hover:text-current" />
                        <span>Download Resume</span>
                      </>
                    )}
                  </button>
                </MagneticButton>
                <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  PDF · Updated Portfolio CV
                </span>
              </div>
            </div>

            <p className="mt-5 text-xs text-neutral-500">
              Email &amp; WhatsApp active · Social handles configurable in{' '}
              <code className="text-neutral-300">src/data/portfolioData.ts</code>.
            </p>
          </motion.div>

          {/* Right column: Interactive Project Brief Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[#262626] bg-[#171717] p-7 sm:p-9">
              {submitted ? (
                <div className="py-8 text-center sm:py-12">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#FF6A00]/40 bg-[#FF6A00]/15 text-[#FF6A00]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display mt-5 text-3xl tracking-wide text-[#F5F5F5] sm:text-4xl">
                    Message Sent Successfully
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-300">
                    Thank you, <span className="font-semibold text-[#F5F5F5]">{name}</span>. Your
                    project brief for <span className="text-[#FF6A00]">{projectType}</span> has been
                    delivered directly to Shubham&apos;s inbox. You will hear back shortly.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setCountryCode('+91');
                        setMobileNumber('');
                        setDetails('');
                      }}
                      className="inline-flex min-h-[44px] items-center rounded-lg bg-[#FF6A00] px-6 py-2.5 text-sm font-semibold text-[#080808] transition-all hover:bg-[#FF8533] hover:shadow-[0_0_24px_rgba(255,106,0,0.4)] whitespace-nowrap cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                    <a
                      href={mailtoInquiryHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#262626] bg-[#080808] px-5 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:border-[#FF6A00] hover:text-[#F5F5F5] whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email App</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={botcheck}
                    onChange={(e) => setBotcheck(e.target.checked)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-medium text-neutral-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Mehta"
                        className="w-full rounded-xl border border-[#262626] bg-[#080808] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-neutral-600 transition-colors focus:border-[#FF6A00] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-medium text-neutral-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#262626] bg-[#080808] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-neutral-600 transition-colors focus:border-[#FF6A00] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-mobile"
                        className="mb-2 block text-xs font-medium text-neutral-300"
                      >
                        Mobile Number
                      </label>
                      <div className="flex rounded-xl border border-[#262626] bg-[#080808] transition-colors focus-within:border-[#FF6A00]">
                        <select
                          id="contact-country-code"
                          aria-label="Country code"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="shrink-0 rounded-l-xl border-r border-[#262626] bg-transparent px-3 py-3 text-sm tabular-nums text-[#F5F5F5] focus:outline-none"
                        >
                          {COUNTRY_CODES.map((item) => (
                            <option
                              key={item.code}
                              value={item.code}
                              className="bg-[#171717] text-[#F5F5F5]"
                            >
                              {item.label}
                            </option>
                          ))}
                        </select>
                        <input
                          id="contact-mobile"
                          type="tel"
                          inputMode="tel"
                          required
                          value={mobileNumber}
                          onChange={(e) => setMobileNumber(e.target.value)}
                          placeholder="98765 43210"
                          className="min-w-0 flex-1 rounded-r-xl bg-transparent px-3.5 py-3 text-sm tabular-nums text-[#F5F5F5] placeholder:text-neutral-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="mb-2 block text-xs font-medium text-neutral-300"
                      >
                        Project Type
                      </label>
                      <select
                        id="contact-service"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full rounded-xl border border-[#262626] bg-[#080808] px-4 py-3 text-sm text-[#F5F5F5] transition-colors focus:border-[#FF6A00] focus:outline-none"
                      >
                        {SERVICES_LIST.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Other / Custom Collaboration">
                          Other / Custom Collaboration
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="mb-2 block text-xs font-medium text-neutral-300"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-details"
                      rows={5}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your video length, footage format, reference style, or target timeline..."
                      className="w-full resize-y rounded-xl border border-[#262626] bg-[#080808] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-neutral-600 transition-colors focus:border-[#FF6A00] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <p className="text-xs text-neutral-500">
                      Typically replies within 24 hours.
                    </p>
                    <MagneticButton>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#FF6A00] px-7 py-3 text-sm font-semibold text-[#080808] transition-all duration-200 hover:bg-[#FF8533] hover:shadow-[0_0_26px_rgba(255,106,0,0.45)] disabled:cursor-not-allowed disabled:opacity-65 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Inquiry</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </button>
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Website Outro: Final Curved Loop & Realistic Rotating 35mm Metallic Film Reel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 flex flex-col items-center justify-between gap-8 rounded-2xl border border-[#222222] bg-[#0B0B0B]/80 px-7 py-8 backdrop-blur-sm sm:flex-row lg:px-10"
        >
          <div className="max-w-xl text-center sm:text-left">
            <p className="font-mono text-xs tracking-[0.22em] text-[#FF6A00]">
              FINAL REEL // END CREDITS
            </p>
            <p className="font-display mt-2 text-3xl tracking-wide text-[#F5F2EC] sm:text-4xl">
              EVERY FRAME HAS A STORY.
            </p>
            <p className="font-display mt-0.5 text-2xl tracking-wide text-[#FF6A00] sm:text-3xl">
              LET&apos;S CREATE SOMETHING UNFORGETTABLE.
            </p>
          </div>

          {/* Realistic Brushed Metal & Orange 35mm Cinema Film Reel Object */}
          <div className="relative flex h-36 w-36 shrink-0 items-center justify-center sm:h-44 sm:w-44">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[#FF6A00]/20 blur-2xl"
            />
            <motion.svg
              viewBox="0 0 220 220"
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              className="relative z-10 h-full w-full drop-shadow-[0_14px_30px_rgba(0,0,0,0.9)]"
              aria-label="Rotating 35mm cinema film reel"
            >
              <defs>
                <radialGradient id="reel-metal-grad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#6E6E76" />
                  <stop offset="45%" stopColor="#2B2B30" />
                  <stop offset="100%" stopColor="#0E0E10" />
                </radialGradient>
                <radialGradient id="reel-film-spool" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#0A0A0B" />
                  <stop offset="70%" stopColor="#1A120B" />
                  <stop offset="100%" stopColor="#080808" />
                </radialGradient>
              </defs>

              {/* Outer Brushed Steel Flange */}
              <circle
                cx="110"
                cy="110"
                r="102"
                fill="url(#reel-metal-grad)"
                stroke="#FF6A00"
                strokeOpacity="0.55"
                strokeWidth="2"
              />
              {/* Wound Celluloid Film Roll Visible Underneath */}
              <circle cx="110" cy="110" r="88" fill="url(#reel-film-spool)" />
              <circle
                cx="110"
                cy="110"
                r="82"
                fill="none"
                stroke="#FF6A00"
                strokeOpacity="0.22"
                strokeWidth="1"
                strokeDasharray="6 6"
              />

              {/* Outer Flange Plate with 6 Cutout Holes */}
              <circle
                cx="110"
                cy="110"
                r="94"
                fill="none"
                stroke="#45454C"
                strokeWidth="10"
              />
              {[0, 60, 120, 180, 240, 300].map((deg) => {
                const rad = (deg * Math.PI) / 180;
                const cx = 110 + Math.cos(rad) * 58;
                const cy = 110 + Math.sin(rad) * 58;
                return (
                  <g key={deg}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="17"
                      fill="#0D0D0F"
                      stroke="#55555E"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r="14"
                      fill="none"
                      stroke="#FF6A00"
                      strokeOpacity="0.25"
                      strokeWidth="1"
                    />
                  </g>
                );
              })}

              {/* Center Anodized Orange Hub */}
              <circle
                cx="110"
                cy="110"
                r="26"
                fill="#17171A"
                stroke="#FF6A00"
                strokeWidth="2.5"
              />
              <circle cx="110" cy="110" r="14" fill="#FF6A00" />
              <circle cx="110" cy="110" r="5" fill="#080808" />
            </motion.svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
