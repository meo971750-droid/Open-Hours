import { config } from '../config';

export interface PortfolioIdentityConfig {
  fullName: string;
  firstName: string;
  lastName: string;
  headline: string;
  shortBio: string;
  location: string;
  countryCode: string;
  photo: string;
  photoWidth: number;
  photoHeight: number;
  photoAlt: string;
  siteUrl: string;
  slug: string;
  dateCreated: string;
  dateModified: string;
}

export interface PortfolioBusinessItem {
  id: string;
  name: string;
  roleLabel: string;
  description: string;
  url: string;
  external: boolean;
  accent: 'green' | 'blue';
  logo?: string;
}

export interface PortfolioExperienceItem {
  id: string;
  role: string;
  meta: string;
}

export interface PortfolioServicePreview {
  id: string;
  title: string;
  shortLabel: string;
  tint: 'emerald' | 'mint' | 'sand' | 'ink' | 'teal' | 'sage';
}

export interface PortfolioServiceDetail {
  id:
    | 'digital-marketing'
    | 'web-design'
    | 'seo'
    | 'aeo'
    | 'geo'
    | 'ai-automation';
  title: string;
  expansion?: string;
  description: string;
  note?: string;
}

export interface PortfolioStoryTimelineItem {
  year: string;
  title: string;
  text: string;
}

export interface PortfolioStoryConfig {
  intro: string;
  timeline: PortfolioStoryTimelineItem[];
  whatIGotWrong: string[];
  whatILearned: string;
  today: string;
  closing: string;
  links: {
    openHoursUrl: string;
    appsianUrl: string;
    appsianLabel: string;
  };
}

export interface PortfolioSocialItem {
  id: string;
  label: string;
  url: string;
  order: number;
}

export interface PortfolioVideoReview {
  enabled: boolean;
  reviewerName: string;
  reviewerRole: string;
  posterUrl: string;
  fallbackPosterUrl: string;
  embedUrl: string;
}

export interface PortfolioMenuItem {
  label: string;
  href: string;
  kind: 'route' | 'hash' | 'home-hash';
}

export const PORTFOLIO_SLUG = '/about-zuhayer';

const PORTFOLIO_IDENTITY: PortfolioIdentityConfig = {
  fullName: 'Zuhayer Akhtab',
  firstName: 'Zuhayer',
  lastName: 'Akhtab',
  headline: 'Digital Growth & AI Entrepreneur',
  shortBio:
    'I help businesses grow through high-performing websites, search visibility across Google and AI platforms, and intelligent automation systems. Combining web design, SEO, AEO, GEO and AI automation to build smarter digital experiences.',
  location: 'Bangladesh',
  countryCode: 'BD',
  photo: config.founderPhoto || '',
  photoWidth: 1122,
  photoHeight: 1402,
  photoAlt: 'Zuhayer Akhtab, Digital Growth and AI Entrepreneur and Co-Founder of Appsian',
  siteUrl: 'https://openhoursstudio.digital',
  slug: PORTFOLIO_SLUG,
  dateCreated: '2026-11-28',
  dateModified: '2026-11-28',
};

export const portfolioConfig = {
  slug: PORTFOLIO_IDENTITY.slug,
  identity: PORTFOLIO_IDENTITY,
  showSocialsWithoutLinks: true,
  hero: {
    greeting: "Hi, I'm",
    rolePrefix: "I'm a",
    availability: 'Open to projects',
  },
  person: {
    firstName: PORTFOLIO_IDENTITY.firstName,
    fullName: PORTFOLIO_IDENTITY.fullName,
    initials: `${PORTFOLIO_IDENTITY.firstName[0] || 'Z'}${PORTFOLIO_IDENTITY.lastName[0] || 'A'}`,
    rolePrefix: "I'm a",
    roleTitle: PORTFOLIO_IDENTITY.headline,
    availability: 'Open to projects',
    shortBio: PORTFOLIO_IDENTITY.shortBio,
  },
  businesses: [
    {
      id: 'open-hours',
      name: 'Open Hours',
      roleLabel: 'Founder of Open Hours',
      description:
        'I started Open Hours to build websites for trade businesses, help them show up in Google and AI search, and handle enquiries automatically.',
      url: '/',
      external: false,
      accent: 'green',
    },
    {
      id: 'appsian',
      name: 'Appsian',
      roleLabel: 'Co-Founder of Appsian',
      description:
        'Appsian builds AI voice agents for local businesses that answer calls, qualify leads and book meetings. The assistant always says it is an AI.',
      url: 'https://www.appsianai.digital/',
      external: true,
      accent: 'blue',
      logo: '/images/appsian-logo.jpg',
    },
  ] as PortfolioBusinessItem[],
  ctas: {
    primaryLabel: 'Explore My Work',
    primaryHref: '#services',
    secondaryLabel: "Let's Connect",
    secondaryHref: '#connect',
  },
  menuLinks: [
    { label: 'Home', href: '/', kind: 'route' },
    { label: 'Services', href: '#services', kind: 'hash' },
    { label: 'My story', href: '#story', kind: 'hash' },
    { label: 'Reviews', href: '/#reviews', kind: 'home-hash' },
    { label: "Let's connect", href: '#connect', kind: 'hash' },
  ] as PortfolioMenuItem[],
  experience: [
    {
      id: 'open-hours',
      role: 'Founder, Open Hours',
      meta: '2026 · Remote · Present',
    },
    {
      id: 'appsian',
      role: 'Co-Founder, Appsian',
      meta: '2025 · Remote · Present',
    },
    {
      id: 'impact-journey',
      role: 'Co-Founder, Impact Journey Digital',
      meta: '2023 to 2025 · Remote',
    },
    {
      id: 'freelance',
      role: 'Web designer, Freelance',
      meta: '2022 to 2023 · Remote',
    },
  ] as PortfolioExperienceItem[],
  servicesPreview: [
    {
      id: 'web-design',
      title: 'Websites Built to Convert',
      shortLabel: 'Web Design',
      tint: 'emerald',
    },
    {
      id: 'local-seo',
      title: 'Local SEO & Maps',
      shortLabel: 'Local SEO',
      tint: 'teal',
    },
    {
      id: 'aeo-geo',
      title: 'AEO & GEO Visibility',
      shortLabel: 'AEO & GEO',
      tint: 'ink',
    },
    {
      id: 'ai-automation',
      title: 'AI Enquiry Systems',
      shortLabel: 'AI Systems',
      tint: 'mint',
    },
    {
      id: 'lead-capture',
      title: 'Quote & Missed-Call Flows',
      shortLabel: 'Lead Capture',
      tint: 'sand',
    },
    {
      id: 'care-speed',
      title: 'Speed & Technical Care',
      shortLabel: 'Speed & Care',
      tint: 'sage',
    },
  ] as PortfolioServicePreview[],
  services: [
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      description:
        'Clear, simple campaigns that bring the right people to your website and your phone.',
    },
    {
      id: 'web-design',
      title: 'Web Design',
      description:
        'Fast, mobile-friendly websites built to turn visitors into calls and quote requests.',
    },
    {
      id: 'seo',
      title: 'SEO',
      expansion: 'Search Engine Optimisation',
      description:
        'Helping your business show up when people search for what you do, in the towns you serve.',
    },
    {
      id: 'aeo',
      title: 'AEO',
      expansion: 'Answer Engine Optimisation',
      description:
        'Structuring your pages and FAQs so search engines can give direct answers about your business.',
    },
    {
      id: 'geo',
      title: 'GEO',
      expansion: 'Generative Engine Optimisation',
      description:
        'Making your business easy for AI assistants to understand and describe accurately.',
    },
    {
      id: 'ai-automation',
      title: 'AI Automation',
      description:
        'Replies, reminders and follow-ups that run in the background while you work.',
      note: 'AI assistants always say they are AI.',
    },
  ] as PortfolioServiceDetail[],
  story: {
    intro:
      'I build websites for businesses, and I have made almost every mistake you can make along the way. Here is the honest timeline.',
    timeline: [
      {
        year: '2022',
        title: 'Freelance Web Design',
        text: 'Started web design and freelancing on Upwork. In my first year and three months I completed 20+ jobs with a 93% job success rate.',
      },
      {
        year: '2023',
        title: 'Impact Journey Digital',
        text: 'Co-founded Impact Journey Digital to learn outreach, lead generation and sales. It taught me how the digital world works, why people pay, and what to say to clients (and what not to say). In 2025 I stepped away to focus on my studies.',
      },
      {
        year: '2025',
        title: 'Co-Founder, Appsian',
        text: 'Co-founded Appsian with my brother as a side project. We build AI voice agents for Irish local businesses that answer calls, qualify leads and book meetings, day or night.',
      },
      {
        year: '2026',
        title: 'Founder, Open Hours',
        text: 'Started Open Hours: websites for trade businesses, help showing up in Google and AI search, and automated enquiry handling. I have worked on different projects, collected reviews and testimonials, and I am now building it into a team.',
      },
    ],
    whatIGotWrong: [
      'I lost consistency during a busy exam period. Even a minimum daily effort would have kept the momentum.',
      'I sent lots of cold emails without knowing how to communicate or give value before asking for money.',
      'Starting early meant convincing my family and fitting work around my studies. Not a mistake, but a limit.',
    ],
    whatILearned:
      'The more value I give, the more I earn. It is all about making the other person win. So I stopped random emails, DMs and posts. I picked a niche, started by giving value, collected proof, and now I am turning it into a real business.',
    today: 'I run Open Hours and co-run Appsian from Bangladesh.',
    closing:
      'If you run a roofing, building or home-improvement business and you lose jobs to missed calls, get in touch.',
    links: {
      openHoursUrl: '/',
      appsianUrl: 'https://www.appsianai.digital/',
      appsianLabel: 'Appsian: www.appsianai.digital',
    },
  } as PortfolioStoryConfig,
  socials: [
    { id: 'linkedin', label: 'LinkedIn', url: '', order: 1 },
    { id: 'github', label: 'GitHub', url: '', order: 2 },
    { id: 'behance', label: 'Behance', url: '', order: 3 },
    { id: 'dribbble', label: 'Dribbble', url: '', order: 4 },
    { id: 'codepen', label: 'CodePen', url: '', order: 5 },
    { id: 'devto', label: 'DEV Community', url: '', order: 6 },
    { id: 'hashnode', label: 'Hashnode', url: '', order: 7 },
    { id: 'producthunt', label: 'Product Hunt', url: '', order: 8 },
    { id: 'medium', label: 'Medium', url: '', order: 9 },
    { id: 'substack', label: 'Substack', url: '', order: 10 },
    { id: 'quora', label: 'Quora', url: '', order: 11 },
    { id: 'reddit', label: 'Reddit', url: '', order: 12 },
    { id: 'slideshare', label: 'Slideshare', url: '', order: 13 },
    { id: 'youtube', label: 'YouTube', url: '', order: 14 },
    { id: 'instagram', label: 'Instagram', url: '', order: 15 },
    { id: 'facebook', label: 'Facebook', url: '', order: 16 },
    { id: 'x', label: 'X', url: '', order: 17 },
    { id: 'pinterest', label: 'Pinterest', url: '', order: 18 },
    { id: 'tiktok', label: 'TikTok', url: '', order: 19 },
    { id: 'crunchbase', label: 'Crunchbase', url: '', order: 20 },
    { id: 'wellfound', label: 'Wellfound', url: '', order: 21 },
    { id: 'about-me', label: 'About.me', url: '', order: 22 },
    { id: 'gravatar', label: 'Gravatar', url: '', order: 23 },
  ] as PortfolioSocialItem[],
  videoReview: {
    enabled: true,
    reviewerName: 'Aaron Freedman',
    reviewerRole: 'Online Coach, A2Z Fitness',
    posterUrl: 'https://i.ibb.co.com/VcbcTXH9/ac6245a6-13a2-4716-bdfa-79220b85865b.png',
    fallbackPosterUrl: '/zuhayer-review-poster.jpg',
    embedUrl: 'https://streamable.com/e/36ovtq?',
  } as PortfolioVideoReview,
  location: {
    pillLabel: 'Location',
    countryLabel: PORTFOLIO_IDENTITY.location.toUpperCase(),
    workingHoursLine: 'Remote studio, working Irish and Maltese business hours',
  },
};
