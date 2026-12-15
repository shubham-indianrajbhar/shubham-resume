/**
 * ============================================================================
 * PORTFOLIO & CONTACT CONFIGURATION — SHUBHAM RAJBHAR
 * ============================================================================
 * HOW TO REPLACE PLACEHOLDER CONTENT WITH YOUR REAL WORK:
 * 1. Contact Details: Edit `SITE_CONFIG.contact` below with your real email,
 *    WhatsApp number (international format without +), Instagram, and LinkedIn.
 * 2. Showreel Video: Update `SITE_CONFIG.showreel.videoUrl` with your MP4 path
 *    (e.g., "/videos/showreel.mp4") or YouTube/Vimeo link.
 * 3. Portfolio Projects: Inside `PORTFOLIO_PROJECTS`, replace `thumbnailUrl`
 *    with your image path and `videoUrl` with your MP4, YouTube, or Vimeo URL.
 *    When `videoUrl` is left empty (""), clicking a card plays an interactive
 *    cinematic preview reel inside the player modal.
 * ============================================================================
 */

export type PortfolioCategory =
  | 'All'
  | 'Cinematic Edits'
  | 'Commercial Ads'
  | 'Reels'
  | 'YouTube'
  | 'Motion Graphics';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  duration: string;
  aspectLabel: string;
  year: string;
  clientOrType: string;
  description: string;
  toolsUsed: string[];
  /** Replace with your own image path (e.g. "/images/my-thumb.jpg") or keep generated still */
  thumbnailUrl?: string;
  /** Optional custom visual style when no static thumbnail is used */
  visualVariant?: 'reel-kinetic' | 'reel-speedramp' | 'youtube-story';
  /** Replace with MP4 URL ("/videos/edit.mp4"), YouTube URL, or Vimeo URL */
  videoUrl: string;
  /** Accent tint for the built-in interactive preview canvas */
  previewPalette: {
    primary: string;
    secondary: string;
  };
  featured?: boolean;
}

export interface AboutChapter {
  id: string;
  number: string;
  label: string;
  title: string;
  body: string;
  highlight: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  deliverables: string;
  iconName: 'film' | 'smartphone' | 'play-square' | 'sparkles' | 'megaphone' | 'sliders';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  timecode: string;
}

export interface SoftwareSkill {
  id: string;
  code: string;
  name: string;
  role: string;
  focusAreas: string[];
  accentTint: string;
  workflowStyle: 'timeline' | 'keyframes' | 'compositing' | 'vector';
}

export const SITE_CONFIG = {
  brandName: 'SHUBHAM RAJBHAR',
  initials: 'SR',
  role: 'Video Editor & Motion Graphics Designer',
  tagline: 'Crafting stories, one frame at a time.',
  hero: {
    kicker: 'Shubham Rajbhar · Video Editor & Motion Graphics Designer',
    headline: 'I Turn Raw Footage Into Cinematic Stories.',
    subtitle: 'Video Editor | Motion Graphics | Creative Storytelling',
    primaryCta: 'View My Work',
    secondaryCta: 'Contact Me',
  },
  about: {
    heading: 'BEHIND THE EDIT',
    portraitUrl: '/assets/aistudio/shubham_portrait.jpg',
    chapters: [
      {
        id: 'intro',
        number: '01',
        label: 'Introduction',
        title: 'Story-First Video Editor',
        body: "I'm Shubham Rajbhar, a freelance video editor and motion graphics designer driven by rhythm, visual tension, and clean storytelling. Every cut has a purpose—whether it is holding a pause for emotional weight or locking a kinetic transition straight onto the downbeat.",
        highlight: 'Focused on narrative clarity & frame-accurate rhythm',
      },
      {
        id: 'approach',
        number: '02',
        label: 'Creative Approach',
        title: 'Pacing, Sound & Visual Flow',
        body: 'I treat every timeline—from fast-paced vertical reels to atmospheric short edits—as a studio-grade production. Layering subtle foley, risers, clean dialogue balance, and moody color contrast makes raw footage feel cohesive and unforgettable.',
        highlight: 'Sound design + color mood built directly into the cut',
      },
      {
        id: 'interests',
        number: '03',
        label: 'Editing Interests',
        title: 'Motion Design & Spec Cuts',
        body: 'Outside client edits, I love experimenting with kinetic typography in After Effects, speed-ramp transitions, product commercial pacing, and high-retention YouTube storytelling structures.',
        highlight: 'Premiere Pro · After Effects · Kinetic Motion',
      },
      {
        id: 'journey',
        number: '04',
        label: 'Current Journey',
        title: 'Building & Collaborating',
        body: 'As an emerging editor actively building my portfolio, I am continuously refining my craft, studying cinema language daily, and partnering with creators, founders, and brands who value attention to detail.',
        highlight: 'Open for freelance projects & creator retainers',
      },
    ] as AboutChapter[],
    paragraphs: [
      "I'm Shubham Rajbhar, a freelance video editor and motion graphics designer driven by rhythm, visual tension, and clean storytelling. Every cut has a purpose—whether it is holding a pause for emotional weight or locking a kinetic transition straight onto the downbeat.",
      'Starting out and actively building my creative portfolio, I treat every project—from fast-paced social reels to atmospheric short films—as a studio-grade production. I spend hours refining pacing, custom sound design, and color balance so raw clips feel cohesive, deliberate, and memorable.',
      'I am continuously learning new workflows across Premiere Pro and After Effects, studying cinema language, and collaborating with creators, founders, and emerging brands ready to elevate how their story is seen.',
    ],
  },
  showreel: {
    title: '2026 Editing & Motion Showreel',
    category: 'Cinematic Edits' as const,
    duration: '01:12',
    aspectLabel: '2.39:1 Anamorphic',
    year: '2026',
    clientOrType: 'Personal Showreel',
    description:
      'A curated sequence of rhythmic cuts, custom After Effects transitions, sound-designed pacing, and moody color grades.',
    toolsUsed: ['Adobe Premiere Pro', 'Adobe After Effects'],
    thumbnailUrl: '/src/assets/images/hero_showreel_studio_1797333676635.jpg',
    // Replace with your real showreel MP4 / YouTube / Vimeo URL when ready:
    videoUrl: '',
    previewPalette: {
      primary: '#FF6A00',
      secondary: '#1C1917',
    },
  },
  // Replace placeholder handles below whenever needed
  contact: {
    heading: "LET'S CREATE SOMETHING TOGETHER.",
    subtitle: 'Have a raw concept or footage ready to cut? Let’s turn it into a story.',
    web3formsAccessKey: '98c81623-92f1-43ad-a747-f49c0173392b',
    email: 'Shubh.raj.3470@gmail.com',
    whatsappNumber: '919867673470',
    whatsappDisplay: '+91 9867673470',
    instagramUrl: 'https://instagram.com/shubhamrajbhar.edits',
    instagramHandle: '@shubhamrajbhar.edits',
    linkedinUrl: 'https://linkedin.com/in/shubham-rajbhar-edits',
    linkedinHandle: 'linkedin.com/in/shubham-rajbhar-edits',
    location: 'India · Available Worldwide (Remote)',
  },
};

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Commercial Ads',
  'Reels',
  'YouTube',
  'Motion Graphics',
  'Cinematic Edits',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'midnight-apex',
    title: 'Midnight Apex — Automotive Spec Film',
    category: 'Cinematic Edits',
    duration: '01:45',
    aspectLabel: '16:9 Cinema',
    year: '2026',
    clientOrType: 'Spec Concept Cut',
    description:
      'Atmospheric night-drive narrative combining engine foley layering, speed-ramped tunnel sequences, and warm tungsten color grading.',
    toolsUsed: ['Premiere Pro', 'After Effects'],
    thumbnailUrl: '/src/assets/images/portfolio_cinematic_edit_1797333675687.jpg',
    videoUrl: '', // Paste MP4, YouTube, or Vimeo URL here
    previewPalette: { primary: '#FF6A00', secondary: '#0F172A' },
    featured: true,
  },
  {
    id: 'chronograph-noir',
    title: 'Obsidian Chrono — Product Launch Ad',
    category: 'Commercial Ads',
    duration: '00:30',
    aspectLabel: '16:9 Commercial',
    year: '2026',
    clientOrType: 'Brand Spec Spot',
    description:
      'High-contrast 30-second commercial edit highlighting precision macro shots, crisp typography reveals, and tactile sound hits.',
    toolsUsed: ['Premiere Pro', 'After Effects', 'Photoshop'],
    thumbnailUrl: '/src/assets/images/portfolio_commercial_ad_1797333677257.jpg',
    videoUrl: '', // Paste MP4, YouTube, or Vimeo URL here
    previewPalette: { primary: '#FF6A00', secondary: '#171717' },
  },
  {
    id: 'kinetic-brand-reel',
    title: 'Kinetic Hook — Creator Retention Reel',
    category: 'Reels',
    duration: '00:38',
    aspectLabel: '9:16 Vertical',
    year: '2026',
    clientOrType: 'Instagram Reel / Short',
    description:
      'High-retention vertical edit engineered around a 1.5-second visual hook, animated captions, and crisp whip-pan sound transitions.',
    toolsUsed: ['Premiere Pro', 'After Effects'],
    visualVariant: 'reel-kinetic',
    videoUrl: '', // Paste MP4, YouTube, or Vimeo URL here
    previewPalette: { primary: '#FF6A00', secondary: '#262626' },
  },
  {
    id: 'obsidian-ribbons',
    title: 'Monolith Identity — Motion Title Pack',
    category: 'Motion Graphics',
    duration: '00:42',
    aspectLabel: '16:9 Motion',
    year: '2026',
    clientOrType: 'Motion Design Study',
    description:
      'Clean geometric title system, custom easing curves, and matte-obsidian animated lower thirds built in After Effects.',
    toolsUsed: ['After Effects', 'Illustrator'],
    thumbnailUrl: '/src/assets/images/portfolio_motion_graphics_1797333676406.jpg',
    videoUrl: '', // Paste MP4, YouTube, or Vimeo URL here
    previewPalette: { primary: '#FF6A00', secondary: '#0A0A0A' },
  },
  {
    id: 'amber-pulse',
    title: 'Amber Pulse — Performance Music Cut',
    category: 'Cinematic Edits',
    duration: '02:10',
    aspectLabel: '16:9 Music Cut',
    year: '2026',
    clientOrType: 'Cinematic Edit',
    description:
      'Beat-locked rhythmic montage pairing silhouette lighting, match-action cuts, and analog film texture overlays.',
    toolsUsed: ['Premiere Pro', 'After Effects'],
    thumbnailUrl: '/src/assets/images/portfolio_creative_edit_1797333678363.jpg',
    videoUrl: '', // Paste MP4, YouTube, or Vimeo URL here
    previewPalette: { primary: '#FF6A00', secondary: '#291509' },
  },
  {
    id: 'youtube-creator-doc',
    title: 'Behind The Lens — YouTube Story Cut',
    category: 'YouTube',
    duration: '08:24',
    aspectLabel: '16:9 YouTube',
    year: '2026',
    clientOrType: 'Long-Form YouTube Edit',
    description:
      'Retention-focused YouTube narrative combining A-roll pacing, B-roll layering, chapter motion cards, and clean dialogue mastering.',
    toolsUsed: ['Premiere Pro', 'After Effects', 'Photoshop'],
    visualVariant: 'youtube-story',
    videoUrl: '', // Paste MP4, YouTube, or Vimeo URL here
    previewPalette: { primary: '#FF6A00', secondary: '#141414' },
  },
  {
    id: 'urban-sprint-short',
    title: 'Velocity Cut — Speed-Ramp Lifestyle Short',
    category: 'Reels',
    duration: '00:24',
    aspectLabel: '9:16 Vertical',
    year: '2026',
    clientOrType: 'YouTube Short / Reel',
    description:
      'Frame-accurate speed ramping, optical flow transitions, and punchy riser audio designed for mobile-first engagement.',
    toolsUsed: ['Premiere Pro', 'After Effects'],
    visualVariant: 'reel-speedramp',
    videoUrl: '', // Paste MP4, YouTube, or Vimeo URL here
    previewPalette: { primary: '#FF8533', secondary: '#141414' },
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'cinematic-editing',
    number: '01',
    title: 'Cinematic Video Editing',
    shortDesc:
      'Narrative-driven cuts built around pacing, emotional arcs, and seamless scene continuity for short films and brand stories.',
    deliverables: 'Narrative Flow · Match Cuts · Final Master',
    iconName: 'film',
  },
  {
    id: 'reels-shorts',
    number: '02',
    title: 'Instagram Reels & Shorts',
    shortDesc:
      'Scroll-stopping vertical edits with strong opening hooks, dynamic captions, and beat-matched transitions.',
    deliverables: '9:16 Framing · Kinetic Subtitles · Sound Hits',
    iconName: 'smartphone',
  },
  {
    id: 'youtube-editing',
    number: '03',
    title: 'YouTube Video Editing',
    shortDesc:
      'Clean long-form storytelling, retention-focused B-roll integration, clean audio leveling, and custom callouts.',
    deliverables: 'Story Structure · B-Roll Pacing · Motion Callouts',
    iconName: 'play-square',
  },
  {
    id: 'motion-graphics',
    number: '04',
    title: 'Motion Graphics',
    shortDesc:
      'Custom animated titles, lower thirds, logo reveals, and sleek kinetic typography crafted in After Effects.',
    deliverables: 'Title Sequences · Animated Icons · UI Motion',
    iconName: 'sparkles',
  },
  {
    id: 'commercial-ads',
    number: '05',
    title: 'Promotional & Commercial Ads',
    shortDesc:
      'Sharp, conversion-minded product spots and social ad creatives built to showcase products with clarity and impact.',
    deliverables: 'Product Spotlights · Multi-Ratio Exports · Ad Hooks',
    iconName: 'megaphone',
  },
  {
    id: 'color-sound',
    number: '06',
    title: 'Color Grading & Sound Design',
    shortDesc:
      'Consistent mood-driven color balancing paired with layered SFX, risers, ambience, and crisp dialogue mixing.',
    deliverables: 'Color Matching · Film Look · SFX Layering',
    iconName: 'sliders',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Understanding the Vision',
    description:
      'Reviewing your raw footage, target audience, brand tone, and reference style so every creative choice has clear direction.',
    timecode: '00:00:00:00',
  },
  {
    number: '02',
    title: 'Planning the Edit',
    description:
      'Organizing selects, building the story spine, locking music tempo, and mapping key visual hooks before cutting.',
    timecode: '00:08:14:00',
  },
  {
    number: '03',
    title: 'Editing & Motion Design',
    description:
      'Assembling the rhythmic cut, crafting seamless transitions, and animating custom After Effects titles and overlays.',
    timecode: '00:24:09:12',
  },
  {
    number: '04',
    title: 'Color Grading & Sound',
    description:
      'Shaping cinematic contrast and skin-tone balance while layering foley, risers, and clean broadcast-ready audio.',
    timecode: '00:42:18:20',
  },
  {
    number: '05',
    title: 'Final Delivery',
    description:
      'Refining feedback rounds and exporting crisp, platform-optimized masters ready for YouTube, Reels, or commercial release.',
    timecode: '01:00:00:00',
  },
];

export const SOFTWARE_SKILLS: SoftwareSkill[] = [
  {
    id: 'premiere-pro',
    code: 'Pr',
    name: 'Adobe Premiere Pro',
    role: 'Primary NLE & Assembly',
    focusAreas: ['Narrative Pacing', 'Multi-Track Audio Sync', 'Lumetri Color Workflows'],
    accentTint: '#9999FF',
    workflowStyle: 'timeline',
  },
  {
    id: 'after-effects',
    code: 'Ae',
    name: 'Adobe After Effects',
    role: 'Motion Graphics & Compositing',
    focusAreas: ['Kinetic Typography', 'Speed Ramps & Graph Editor', 'Custom Transitions'],
    accentTint: '#9999FF',
    workflowStyle: 'keyframes',
  },
  {
    id: 'photoshop',
    code: 'Ps',
    name: 'Adobe Photoshop',
    role: 'Asset Prep & Thumbnails',
    focusAreas: ['Layer Separation', 'Plate Cleanup', 'High-Contrast Thumbnails'],
    accentTint: '#31A8FF',
    workflowStyle: 'compositing',
  },
  {
    id: 'illustrator',
    code: 'Ai',
    name: 'Adobe Illustrator',
    role: 'Vector Graphics & Brand Shapes',
    focusAreas: ['Clean Vector Logos', 'Motion-Ready Paths', 'Minimalist Icons'],
    accentTint: '#FF9A00',
    workflowStyle: 'vector',
  },
];
