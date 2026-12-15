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
import { getYouTubeThumbnailUrl } from '../utils/youtube';

export type PortfolioCategory =
  | 'All'
  | 'Commercial Advertisements'
  | 'Instagram Reels'
  | 'YouTube Videos'
  | 'Cinematic Edits'
  | 'Motion Graphics'
  | 'Promotional Videos';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  duration: string;
  aspectRatio: '16:9' | '9:16' | '1:1';
  aspectLabel: string;
  year: string;
  clientOrType: string;
  description: string;
  toolsUsed: string[];
  /** Replace with your own image path (e.g. "/images/my-thumb.jpg") or keep generated still */
  thumbnailUrl?: string;
  /** Optional custom visual style when no static thumbnail is used */
  visualVariant?: 'reel-kinetic' | 'reel-speedramp' | 'youtube-story' | 'promo-square';
  /** Replace with MP4 URL ("/videos/edit.mp4"), YouTube URL, Instagram Reel, or Vimeo URL */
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
  workflowStyle: 'timeline' | 'keyframes' | 'compositing' | 'editing' | 'sound' | 'color';
}

export const SITE_CONFIG = {
  brandName: 'SHUBHAM RAJBHAR',
  initials: 'SR',
  role: 'Video Editor & Motion Graphics Designer',
  tagline: 'Every frame cut with intention.',
  hero: {
    kicker: 'SHUBHAM RAJBHAR · VIDEO EDITOR',
    headline: 'SHOWREEL',
    subHeadline: 'I Turn Raw Footage Into Cinematic Stories.',
    subtitle: 'Video Editor · Motion Graphics · Sound & Color Storytelling',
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
        title: 'Personal Introduction',
        body: "I'm Shubham Rajbhar, a freelance video editor and motion graphics designer driven by rhythm, visual tension, and clean storytelling. Every cut has a purpose—whether holding a pause for emotional weight or locking a transition straight onto the beat.",
        highlight: 'Focused on narrative clarity & frame-accurate rhythm',
      },
      {
        id: 'philosophy',
        number: '02',
        label: 'Philosophy',
        title: 'Creative Philosophy',
        body: 'Great editing should feel invisible yet unforgettable. Before touching the first cut, I map the emotional arc, audience attention curve, and sound bed so every scene earns its screen time without empty filler.',
        highlight: 'Story first · Emotion over noise · Purposeful pacing',
      },
      {
        id: 'style',
        number: '03',
        label: 'Editing Style',
        title: 'My Editing Style',
        body: 'I blend rhythmic match cuts, After Effects kinetic typography, speed-ramp transitions, layered foley sound design, and warm film-inspired contrast so raw footage feels polished and studio-grade.',
        highlight: 'Premiere Pro · After Effects · Kinetic Motion & SFX',
      },
      {
        id: 'journey',
        number: '04',
        label: 'Journey',
        title: 'Current Journey',
        body: 'As an independent video editor actively expanding my portfolio, I study cinema language daily and collaborate with creators, founders, and brands ready to elevate how their stories are experienced.',
        highlight: 'Available for freelance edits & creative retainers',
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
    aspectRatio: '16:9' as const,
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
  contact: {
    heading: "LET'S CREATE SOMETHING UNFORGETTABLE.",
    subtitle: 'Have raw footage or a visual concept ready to cut? Let’s craft it frame by frame.',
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
  'Commercial Advertisements',
  'Instagram Reels',
  'YouTube Videos',
  'Cinematic Edits',
  'Motion Graphics',
  'Promotional Videos',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'realestate-cinematic-tour',
    title: 'Real Estate Showcase — Cinematic Tour',
    category: 'Cinematic Edits',
    duration: '01:00',
    aspectRatio: '16:9',
    aspectLabel: '16:9 Cinema',
    year: '2026',
    clientOrType: 'Real Estate Edit',
    description:
      'Atmospheric architectural edit combining smooth speed ramps, warm color balance, and rhythmic audio transitions.',
    toolsUsed: ['Premiere Pro', 'After Effects'],
    thumbnailUrl:
      getYouTubeThumbnailUrl('https://youtu.be/R7gIOnyH_HQ') ||
      '/src/assets/images/portfolio_cinematic_edit_1797333675687.jpg',
    videoUrl: 'https://youtu.be/R7gIOnyH_HQ',
    previewPalette: { primary: '#FF6A00', secondary: '#0F172A' },
    featured: true,
  },
  {
    id: 'motion-graphics-edit',
    title: 'Kinetic Motion — Visual Graphics Cut',
    category: 'Motion Graphics',
    duration: '00:45',
    aspectRatio: '16:9',
    aspectLabel: '16:9 Motion',
    year: '2026',
    clientOrType: 'Motion Graphics',
    description:
      'Custom After Effects keyframe compositing, smooth graph-editor easing, and clean typographic transitions synced to beat.',
    toolsUsed: ['After Effects', 'Premiere Pro'],
    thumbnailUrl:
      getYouTubeThumbnailUrl('https://youtu.be/aI_yxK0D6Q8') ||
      '/src/assets/images/portfolio_motion_graphics_1797333676406.jpg',
    videoUrl: 'https://youtu.be/aI_yxK0D6Q8',
    previewPalette: { primary: '#FF6A00', secondary: '#0A0A0A' },
  },
  {
    id: 'swasthya-agro-promo',
    title: 'Swasthya Agro — Commercial Reel',
    category: 'Commercial Advertisements',
    duration: '00:40',
    aspectRatio: '9:16',
    aspectLabel: '9:16 Vertical',
    year: '2026',
    clientOrType: 'Commercial Short',
    description:
      'High-retention vertical commercial cut built for Swasthya Agro with punchy visual hooks, clean motion callouts, and crisp SFX.',
    toolsUsed: ['Premiere Pro', 'After Effects'],
    visualVariant: 'reel-kinetic',
    thumbnailUrl:
      getYouTubeThumbnailUrl('https://youtube.com/shorts/V_PWixmIC3M') ||
      '/src/assets/images/portfolio_commercial_ad_1797333677257.jpg',
    videoUrl: 'https://youtube.com/shorts/V_PWixmIC3M',
    previewPalette: { primary: '#FF6A00', secondary: '#171717' },
  },
  {
    id: 'radhe-krishna-catering',
    title: 'Radhe Krishna Catering — Event Promo',
    category: 'Promotional Videos',
    duration: '00:45',
    aspectRatio: '9:16',
    aspectLabel: '9:16 Vertical',
    year: '2026',
    clientOrType: 'Promotional Reel',
    description:
      'Vibrant hospitality promotional edit showcasing culinary presentation, event energy, and seamless beat-synced cuts.',
    toolsUsed: ['Premiere Pro', 'After Effects'],
    visualVariant: 'promo-square',
    thumbnailUrl:
      getYouTubeThumbnailUrl('https://youtube.com/shorts/rYXSemQdoEY') ||
      '/src/assets/images/portfolio_creative_edit_1797333678363.jpg',
    videoUrl: 'https://youtube.com/shorts/rYXSemQdoEY',
    previewPalette: { primary: '#FF6A00', secondary: '#1C140E' },
  },
  {
    id: 'realestate-youtube-film',
    title: 'Real Estate Property — YouTube Film',
    category: 'YouTube Videos',
    duration: '01:15',
    aspectRatio: '16:9',
    aspectLabel: '16:9 YouTube',
    year: '2026',
    clientOrType: 'YouTube Showcase',
    description:
      'Structured YouTube walkthrough combining spatial B-roll pacing, clean ambient sound design, and balanced architectural color.',
    toolsUsed: ['Premiere Pro', 'After Effects', 'Photoshop'],
    visualVariant: 'youtube-story',
    thumbnailUrl:
      getYouTubeThumbnailUrl('https://youtu.be/XVQe8sGTziU') ||
      '/src/assets/images/portfolio_cinematic_edit_1797333675687.jpg',
    videoUrl: 'https://youtu.be/XVQe8sGTziU',
    previewPalette: { primary: '#FF6A00', secondary: '#141414' },
  },
  {
    id: 'birthday-event-highlight',
    title: 'Birthday Event — Celebration Reel',
    category: 'Instagram Reels',
    duration: '00:35',
    aspectRatio: '9:16',
    aspectLabel: '9:16 Vertical',
    year: '2026',
    clientOrType: 'Event Highlight Reel',
    description:
      'Fast-paced celebratory vertical edit capturing candid moments, warm color glow, and rhythmic music transitions.',
    toolsUsed: ['Premiere Pro', 'After Effects'],
    visualVariant: 'reel-speedramp',
    thumbnailUrl:
      getYouTubeThumbnailUrl('https://youtube.com/shorts/1uDpwWW2xEY') ||
      '/src/assets/images/portfolio_creative_edit_1797333678363.jpg',
    videoUrl: 'https://youtube.com/shorts/1uDpwWW2xEY',
    previewPalette: { primary: '#FF8533', secondary: '#141414' },
  },
  {
    id: 'creative-reel-cut',
    title: 'Creator Rhythm — Dynamic Reel Edit',
    category: 'Instagram Reels',
    duration: '00:40',
    aspectRatio: '16:9',
    aspectLabel: '16:9 Showcase',
    year: '2026',
    clientOrType: 'Reel / YouTube Cut',
    description:
      'Frame-accurate pacing and transition study pairing kinetic cuts with layered riser audio and clean visual flow.',
    toolsUsed: ['Premiere Pro', 'After Effects'],
    thumbnailUrl:
      getYouTubeThumbnailUrl('https://youtu.be/KBdXjltTbk0') ||
      '/src/assets/images/portfolio_creative_edit_1797333678363.jpg',
    videoUrl: 'https://youtu.be/KBdXjltTbk0',
    previewPalette: { primary: '#FF6A00', secondary: '#291509' },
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
    title: 'Concept',
    description:
      'Aligning on the creative goal, target audience, mood, and footage audit so every edit choice begins with intention.',
    timecode: '00:00:00:00',
  },
  {
    number: '02',
    title: 'Storyboarding',
    description:
      'Structuring narrative beats, locking music tempo, organizing selects, and mapping visual hooks before cutting.',
    timecode: '00:08:12:00',
  },
  {
    number: '03',
    title: 'Editing',
    description:
      'Assembling the rhythmic timeline, framing match cuts, and sculpting pacing for maximum flow and retention.',
    timecode: '00:22:18:08',
  },
  {
    number: '04',
    title: 'Motion Graphics',
    description:
      'Animating custom After Effects title reveals, speed ramps, clean lower thirds, and kinetic graphic accents.',
    timecode: '00:36:04:16',
  },
  {
    number: '05',
    title: 'Sound Design',
    description:
      'Layering foley, risers, whooshes, dialogue mastering, and subtle atmosphere alongside balanced cinematic color.',
    timecode: '00:48:20:10',
  },
  {
    number: '06',
    title: 'Final Delivery',
    description:
      'Polishing feedback revisions and exporting crisp masters tailored for YouTube, Reels, Cinema, and Ad placements.',
    timecode: '01:00:00:00',
  },
];

export const SOFTWARE_SKILLS: SoftwareSkill[] = [
  {
    id: 'premiere-pro',
    code: 'Pr',
    name: 'Adobe Premiere Pro',
    role: 'Primary NLE & Assembly',
    focusAreas: ['Multi-Track Narrative Pacing', 'Frame-Accurate Cutting', 'Audio & Lumetri Sync'],
    accentTint: '#9999FF',
    workflowStyle: 'timeline',
  },
  {
    id: 'after-effects',
    code: 'Ae',
    name: 'Adobe After Effects',
    role: 'Compositing & Keyframe Rigging',
    focusAreas: ['Speed Graph Transitions', 'Custom Expression Motion', 'Masking & Visual Polish'],
    accentTint: '#9999FF',
    workflowStyle: 'keyframes',
  },
  {
    id: 'motion-graphics',
    code: 'MG',
    name: 'Motion Graphics',
    role: 'Dynamic Visual Systems',
    focusAreas: ['Kinetic Typography', 'Brand Title Packs', 'UI & Callout Animation'],
    accentTint: '#FF6A00',
    workflowStyle: 'compositing',
  },
  {
    id: 'video-editing',
    code: 'VE',
    name: 'Video Editing',
    role: 'Narrative & Retention Flow',
    focusAreas: ['Hook Engineering', 'Match-Action Cuts', 'Short & Long-Form Storytelling'],
    accentTint: '#F5F2EC',
    workflowStyle: 'editing',
  },
  {
    id: 'sound-design',
    code: 'FX',
    name: 'Sound Design',
    role: 'Rhythm & Sonic Depth',
    focusAreas: ['Foley & Impact Risers', 'Dialogue Clarity Mixing', 'Beat-Locked Audio Beds'],
    accentTint: '#FF8533',
    workflowStyle: 'sound',
  },
  {
    id: 'color-grading',
    code: 'CG',
    name: 'Color Grading',
    role: 'Mood & Film Contrast',
    focusAreas: ['Shot Matching', 'Skin-Tone Balance', 'Warm Tungsten Film Looks'],
    accentTint: '#FF6A00',
    workflowStyle: 'color',
  },
];
