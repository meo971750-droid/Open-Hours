import { resolvePricingFaqs } from './lib/faqTemplate';

export interface HeroProofAvatar {
  src: string;
  localSrc?: string;
  name: string;
  business: string;
  consent: boolean;
}

export interface HeroProofConfig {
  avatars: HeroProofAvatar[];
  line: string;
  line1?: string;
  line2?: string;
  linkText: string;
  showStars: boolean;
  ratingSourceUrl: string;
  ratingLabel: string;
  rating?: number | string;
  source?: string;
  count?: number;
  photoNote?: string;
}

export interface HeroConfig {
  title: string;
  accentWord?: string;
  subtitle: string;
  ctaLabel: string;
}

export interface HeroCardConfig {
  id: string;
  variant: 'dark' | 'teal-tint' | 'peach-tint' | 'white' | 'dark-pill';
  label: string;
  subtitle?: string;
  meta?: string;
  tag: string;
  weekdays?: string[];
  activeDays?: number[];
  avatarMonogram?: string;
  requiresFlag?: keyof AppFeaturesConfig;
}

export interface HeroToolConfig {
  id: string;
  name: string;
  icon: string;
}

export interface AppFeaturesConfig {
  missedCallTextBack: boolean;
  sourceBreakdown: boolean;
  autoTextSeconds: number;
  voiceAgent: boolean;
  afterHoursAutoReply: boolean;
  enquiryTracking: boolean;
  serviceAreaPages: boolean;
  reviewRequests: boolean;
  googleBusinessProfile: boolean;
  enquiryInbox?: boolean;
  heroTools: boolean;
  localSeo: boolean;
  citations: boolean;
  aiLeadCapture: boolean;
  autoBooking: boolean;
  ownerAlerts: boolean;
  quoteFollowUp: boolean;
  photoEstimate: boolean;
  aeoFaq: boolean;
  oldClientReactivation: boolean;
  reviewEngine: boolean;
  geo: boolean;
  googleAds: boolean;
  premiumWebsite: boolean;
  hostingMaintenance: boolean;
  geoAeoFoundation: boolean;
  monthlyReporting: boolean;
  autoReply: boolean;
  emailWhatsappAutomation: boolean;
  leadQualification: boolean;
  bookingAutomation: boolean;
  photoQuote: boolean;
  crmPipeline: boolean;
  monthlyOptimisation: boolean;
  reputationManagement: boolean;
  reactivation: boolean;
  referralAutomation: boolean;
  geoMonitoring: boolean;
  googleAdsManagement: boolean;
  gbpPosting: boolean;
  growthOptimisation: boolean;
  strategyReview: boolean;
  revenueReporting: boolean;
  pricingBuilder: boolean;
}

export interface FrictionPair {
  problem: string;
  fix: string;
  requiresFlag: string | null;
}

export interface WayOfWorkingPaletteItem {
  bg: string;
  bg2: string;
  ink: string;
  accent: string;
  accent2: string;
  [key: string]: any;
}

export interface WayOfWorkingPalette {
  searches: WayOfWorkingPaletteItem;
  journey: WayOfWorkingPaletteItem;
  solve: WayOfWorkingPaletteItem;
  build: WayOfWorkingPaletteItem;
  findable: WayOfWorkingPaletteItem;
  rank: WayOfWorkingPaletteItem;
  alwaysOn: WayOfWorkingPaletteItem;
  talk: WayOfWorkingPaletteItem;
  [key: string]: WayOfWorkingPaletteItem;
}

export interface WayOfWorkingPace {
  sceneSeconds: number;
  holdAfterBeat: number;
  sceneTransition: number;
  stagger: number;
  lineDraw: number;
  captionDwellPerWord: number;
  scrollVhPerScene: number;
  [key: string]: any;
}

export interface WayOfWorkingSceneItem {
  id: string;
  title: string;
  accentWord: string;
  captions: string[];
  enabledWhen?: string;
  [key: string]: any;
}

export type WayOfWorkingScene = WayOfWorkingSceneItem;

export interface WayOfWorkingConfig {
  title: string;
  studioVoice: string; // "we" or "I", not decided; leave empty, do not guess
  sampleTown: string;
  sampleTrade: string;
  voiceAgentTag: string;
  storyLabel: string;
  palette: WayOfWorkingPalette;
  pace: WayOfWorkingPace;
  scenes: WayOfWorkingSceneItem[];
  [key: string]: any;
}

export interface BentoTileA {
  heading: string;
  text: string;
}

export interface BentoTileB {
  inboxLabel: string;
  inboxHeading: string;
  inboxText: string;
  fallbackHeading: string;
  tag: string;
  businessName: string;
}

export interface BentoTileC {
  heading: string;
  text: string;
  tag: string;
}

export interface BentoTimeline {
  eyebrow: string;
  conceptDays: number;
  goLiveDays: number;
  footnote: string;
}

export interface BentoOwnershipItem {
  label: string;
  chip: string;
}

export interface BentoOwnership {
  eyebrow: string;
  heading: string;
  noLockIn: boolean;
  items: BentoOwnershipItem[];
  footer: string;
}

export interface BentoFixedPrice {
  eyebrow: string;
  heading: string;
  footer: string;
}

export interface BentoSupport {
  eyebrow: string;
  heading: string;
  text: string;
  chip: string;
  linkText: string;
  terms?: string;
}

export interface BentoConfig {
  title: string;
  subtitle: string;
  pill: string;
  tileA: BentoTileA;
  tileB: BentoTileB;
  tileC: BentoTileC;
  timeline: BentoTimeline;
  ownership: BentoOwnership;
  fixedPrice: BentoFixedPrice;
  support: BentoSupport;
}

export interface CoreEssentialItem {
  title: string;
  icon: string;
}

export interface WhoForPaletteItem {
  gradient: string;
  bgEnd: string;
}

export interface WhoForCard {
  stage: string;
  title: string;
  text: string;
  packageKey: string;
  secondaryLink?: string;
}

export interface WhoForConfig {
  pill: string;
  title: string;
  footer: string;
  palette: {
    stage1: WhoForPaletteItem;
    stage2: WhoForPaletteItem;
    stage3: WhoForPaletteItem;
  };
  cards: WhoForCard[];
}

export interface TestimonialItem {
  id: string;
  fullName: string;
  role: string;
  location: string;
  country?: string;
  rating: number;
  text: string;
  photo: string;
  sourceLabel: string;
  sourceUrl: string;
  date: string;
  isTrade: boolean;
  highlight?: string;
  featured?: boolean;
  service?: string;
  logo?: string;
}

export interface PortfolioItem {
  id: string;
  name: string;
  trade: string;
  image: string;
  domain?: string;
}

export interface ProofBadgeConfig {
  label?: string;
  titleLine1?: string;
  titleLine2?: string;
  stars?: number;
  sourceIcon?: 'g2' | 'google' | 'senja' | 'link';
}

export interface ProofConfig {
  note: string;
  rating?: number | string;
  sourceLabel?: string;
  sourceUrl?: string;
  badge?: ProofBadgeConfig;
}

export interface GrowthCardsConfig {
  pages: {
    title: string;
    text: string;
  };
  profile: {
    title: string;
    text: string;
  };
  list: {
    title: string;
  };
}

export interface GrowthConfig {
  theme: 'dark' | 'light';
  pill: string;
  title: string;
  titleAccent: string;
  cards: GrowthCardsConfig;
}

export interface WhyChooseUsItem {
  number: string;
  question: string;
  answer: string;
}

export interface WhyChooseUsBannerConfig {
  headlinePrefix: string;
  headlineAccent: string;
  headlineSuffix: string;
  buttonText: string;
}

export interface WhyChooseUsConfig {
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  items: WhyChooseUsItem[];
  banner?: WhyChooseUsBannerConfig;
}

export interface PricingFeatureConfig {
  id: string;
  text: string;
  flag?: keyof AppFeaturesConfig;
  note?: string;
  aiDisclosure?: boolean;
}

export interface PricingTierConfig {
  id: string;
  name: string;
  tagline: string;
  audience: string;
  outcome: string;
  monthly: number;
  includesLine?: string;
  cta: string;
  note: string;
  features: PricingFeatureConfig[];
  days?: number;
  deliveryDays?: number;
  tag?: string;
  highlighted?: boolean;
}

export interface PricingFaqItem {
  question: string;
  answer: string;
}

export interface FaqVarsConfig {
  cancelTerms: string;
  enquiryDelivery: string;
  changesAfterLaunch: string;
  paymentTerms: string;
}

export interface FaqItemConfig {
  id: string;
  q: string;
  a: string;
  showIf?: boolean | ((cfg: AppConfig) => boolean);
}

export interface PricingConfig {
  pill: string;
  title: string;
  titleAccent: string;
  subtext?: string;
  currency: 'EUR';
  billing: 'monthly';
  minTermMonths: number;
  noSetupFeeNote: string;
  minTermNote: string;
  afterMinTerm: string;
  thirdPartyNote: string;
  extrasNote?: string;
  tiers: PricingTierConfig[];
  estimateNote?: string;
  termNote?: string;
  vatNote?: string;
  deliveryNote?: string;
  smallPrint?: string;
}

export type BuilderFeatureGroup = 'Website' | 'Get found on Google' | 'Handle enquiries' | 'Ongoing';

export interface BuilderFeatureConfig {
  id: string;
  name: string;
  description?: string;
  price: number;
  billing: 'one-time' | 'monthly';
  icon: string;
  group: BuilderFeatureGroup;
  flag?: string;
  includedInTiers: Array<'starter' | 'standard' | 'growth'>;
}

export interface BuilderConfig {
  title: string;
  subtext?: string;
  basePrice?: number;
  includedPages: number;
  pricePerExtraPage: number;
  minPages: number;
  maxPages: number;
  pageExamples: string[];
  features: BuilderFeatureConfig[];
  alwaysIncluded: string[];
  estimateNote: string;
}

export interface VideoTestimonialConfig {
  rating?: number;
  disclosure?: string;
  highlight?: string;
  logo?: string;
}

export interface WorkItemConfig {
  id: string;
  title: string;
  trade?: string;
  embedCode?: string;
  embedUrl?: string;
  poster?: string;
  aspectPaddingBottom?: string;
  isClient?: boolean;
  clientName?: string;
  clientPermission?: boolean;
  liveUrl?: string;
}

export interface WorkRowConfig {
  id: string;
  title: string;
  direction: 'rtl' | 'ltr';
  items: WorkItemConfig[];
}

export interface WorkConfig {
  subtitle: string;
  conceptFooterNote?: string;
  rows: WorkRowConfig[];
}

export interface ProcessStepConfig {
  id: string;
  stepLabel: string;
  title: string;
  description: string;
  timing?: string;
  visualType: 'intro' | 'quote' | 'build' | 'live';
}

export interface SocialsConfig {
  whatsapp?: string;
  instagram?: string;
  linkedin?: string;
  facebook?: string;
  youtube?: string;
  x?: string;
}

export interface LegalLinksConfig {
  terms?: string;
  privacy?: string;
  cookies?: string;
}

export interface UiConfig {
  demoLabels: boolean;
}

export interface AppConfig {
  ui: UiConfig;
  studioName: string;
  legalName: string;
  registrationNumber?: string;
  companyRegNumber?: string;
  email: string;
  phone: string;
  companyAddress: string;
  workingModelLine: string;
  contactSubtitle: string;
  responseTime: string;
  formEndpoint: string;
  bookingUrl: string;
  liveDemoUrl: string;
  socials: SocialsConfig;
  legalLinks: LegalLinksConfig;
  trades: string[];
  portfolio: PortfolioItem[];
  work: WorkConfig;
  processSubtitle: string;
  process: ProcessStepConfig[];
  proof: ProofConfig;
  features: AppFeaturesConfig;
  hero: HeroConfig;
  heroProof: HeroProofConfig;
  heroCards: HeroCardConfig[];
  heroTools: HeroToolConfig[];
  founderPhoto?: string;
  socialImage?: string;
  floatingCtaLabel?: string;
  missedCallText?: string;
  whatsapp?: string;
  wayOfWorking: WayOfWorkingConfig;
  bento: BentoConfig;
  whoFor: WhoForConfig;
  growth: GrowthConfig;
  whyChooseUs: WhyChooseUsConfig;
  pricing: PricingConfig;
  pricingFaqs: PricingFaqItem[];
  faqVars: FaqVarsConfig;
  faqs: FaqItemConfig[];
  builder: BuilderConfig;
  promises: string[];
  coreEssentials: CoreEssentialItem[];
  testimonials: TestimonialItem[];
  videoTestimonial?: VideoTestimonialConfig;
  cta?: {
    text?: string;
    signature?: string;
  };
  compare?: CompareConfig;
  help?: HelpConfig;
  footer?: FooterConfig;
  whiteLabel: WhiteLabelConfig;
}

export interface FooterLinkConfig {
  label: string;
  href: string;
  subTargetSelector?: string;
  trade?: string;
  requiresFlag?: keyof AppFeaturesConfig;
  requiresAnyFlag?: Array<keyof AppFeaturesConfig>;
}

export interface FooterColumnConfig {
  id: string;
  title: string;
  links: FooterLinkConfig[];
}

export interface FooterConfig {
  columns: FooterColumnConfig[];
}

export interface HelpCardConfig {
  id?: string;
  title: string;
  text: string;
  optionalTag?: string;
}

export interface HelpConfig {
  heading: {
    line1: string;
    line2: string;
  };
  cards: HelpCardConfig[];
}

export type CompareIconKind = 'website' | 'google' | 'enquiries' | 'care';

export interface CompareSendItemConfig {
  label: string;
  detail: string;
  tone?: 'green' | 'peach';
  icon?: 'map' | 'photo' | 'phone' | 'details' | 'profile' | 'chat' | 'reply' | 'filter' | 'camera' | 'clock' | 'wrench';
}

export interface CompareTabConfig {
  id: string;
  label: string;
  icon?: CompareIconKind;
  sendLead: string;
  sendItems: [CompareSendItemConfig, CompareSendItemConfig, CompareSendItemConfig];
  dropExample: string;
  headline: string;
  support: string;
  proof: string;
  demoMockup?: boolean;
  requiresFlag?: keyof AppFeaturesConfig;
  requiresAnyFlag?: Array<keyof AppFeaturesConfig>;
  requiresMonthlyPackageData?: boolean;
  fallbackHeadline?: string;
  fallbackSupport?: string;
  fallbackProof?: string;
  aiDisclosure?: string;
}

export interface CompareConfig {
  title?:
    | {
        line1: string;
        line2: string;
      }
    | string;
  subtitle?: string;
  tabs: CompareTabConfig[];
}

export interface WhiteLabelStepConfig {
  step: number;
  title: string;
  you: string;
  openHours: string;
  leadLane: 'you' | 'openHours';
}

export interface WhiteLabelConfig {
  headingLead: string;
  headingAccent: string;
  cardTitle: string;
  cardSubtitle: string;
  ctaLabel: string;
  image?: string;
  modalTitle: string;
  modalSubtitle: string;
  steps: WhiteLabelStepConfig[];
  whatYouGet: string[];
  whatWeAsk: string[];
  modalCtaLabel: string;
}

export const config: AppConfig = {
  ui: {
    demoLabels: true,
  },
  studioName: 'Open Hours',
  legalName: 'Open Hours Studio',
  registrationNumber: '',
  email: 'hello@openhours.studio',
  phone: '',
  companyAddress: '',
  workingModelLine: 'Direct with the founder. No account managers.',
  contactSubtitle: 'Tell us about your business and we will reply in writing.',
  responseTime: '24 hours',
  formEndpoint: '/api/enquiry',
  bookingUrl: '',
  liveDemoUrl: '',
  founderPhoto: 'https://i.ibb.co.com/6cJH7T24/Profile-Pic.png',
  socialImage: '/roofing-sites/1-xyz-roofing.png',
  floatingCtaLabel: 'Any question?',
  missedCallText:
    "Sorry we missed you. We're on a job. Send your details and we'll reply today.",
  whatsapp: '',
  socials: {
    whatsapp: '',
    instagram: '',
    linkedin: '',
    facebook: '',
    youtube: '',
    x: '',
  },
  legalLinks: {
    terms: '#terms',
    privacy: '#privacy',
    cookies: '#cookies',
  },
  trades: [
    'Roofers',
    'Kitchen fitters',
    'Extension builders',
    'Windows & doors',
    'Landscapers',
    'Heating installers',
    'Electricians',
    'Plumbers',
  ],
  portfolio: [
    {
      id: 'xyz-roofing',
      name: 'XYZ Roofing',
      trade: 'Roofers',
      image: '/roofing-sites/1-xyz-roofing.png',
      domain: 'xyzroofing.com',
    },
    {
      id: 'alex-roofing',
      name: 'Alex Roofing',
      trade: 'Roofers',
      image: '/roofing-sites/3-alex-roofing.png',
      domain: 'alexroofing.com',
    },
    {
      id: 'roofen',
      name: 'Roofen',
      trade: 'Roofers',
      image: '/roofing-sites/4-roofen.png',
      domain: 'roofen.com',
    },
    {
      id: 'atlantic-slate-roofing',
      name: 'Atlantic Slate Roofing',
      trade: 'Roofers',
      image: '/roofing-sites/5-atlantic-slate-roofing.png',
      domain: 'atlanticslateroofing.com',
    },
  ],
  work: {
    subtitle:
      'Local trade websites and search layouts designed for builders and home-improvement trades across Ireland and Malta.',
    conceptFooterNote: '',
    rows: [
      {
        id: 'trade-websites',
        title: 'Websites built to catch inquiries',
        direction: 'rtl',
        items: [
          {
            id: 'work-video-1',
            title: 'Project video 1',
            poster: '/work-posters/f71s1j-first.jpg',
            aspectPaddingBottom: '52.812%',
            embedUrl: 'https://streamable.com/e/f71s1j?',
            isClient: false,
          },
          {
            id: 'work-video-2',
            title: 'Project video 2',
            poster: '/work-posters/m3d1tv-first.jpg',
            aspectPaddingBottom: '52.812%',
            embedUrl: 'https://streamable.com/e/m3d1tv?',
            isClient: false,
          },
          {
            id: 'work-video-3',
            title: 'Project video 3',
            poster: '/work-posters/bgicak-first.jpg',
            aspectPaddingBottom: '52.812%',
            embedUrl: 'https://streamable.com/e/bgicak?',
            isClient: false,
          },
        ],
      },
      {
        id: 'trade-websites-row-2',
        title: '',
        direction: 'ltr',
        items: [
          {
            id: 'work-video-4',
            title: 'Project video 4',
            poster: '/work-posters/jtrirj-first.jpg',
            aspectPaddingBottom: '52.812%',
            embedUrl: 'https://streamable.com/e/jtrirj?',
            isClient: false,
          },
          {
            id: 'work-video-5',
            title: 'Project video 5',
            poster: '/work-posters/kpc5l8-first.jpg',
            aspectPaddingBottom: '52.812%',
            embedUrl: 'https://streamable.com/e/kpc5l8?',
            isClient: false,
          },
          {
            id: 'work-video-6',
            title: 'Project video 6',
            poster: '/work-posters/mk8ej8-first.jpg',
            aspectPaddingBottom: '52.828%',
            embedUrl: 'https://streamable.com/e/mk8ej8?',
            isClient: false,
          },
        ],
      },
    ],
  },
  processSubtitle: 'What we do, how we do it, and why it matters for your trade.',
  process: [
    {
      id: 'intro-call',
      stepLabel: 'STEP 01',
      title: 'Free intro call',
      description:
        'Tell us your trade, your area and the jobs you want more of. We check what local customers currently find when they search for you.',
      timing: '',
      visualType: 'intro',
    },
    {
      id: 'written-quote',
      stepLabel: 'STEP 02',
      title: 'Written quote',
      description:
        'You receive a clear, fixed-price written quote and page structure agreed upfront before any work begins.',
      timing: '',
      visualType: 'quote',
    },
    {
      id: 'build-and-review',
      stepLabel: 'STEP 03',
      title: 'Build and review',
      description:
        'We build your homepage concept, full pages and Google Business Profile, then review everything with you for any edits.',
      timing: 'Concept in ~3 working days',
      visualType: 'build',
    },
    {
      id: 'go-live',
      stepLabel: 'STEP 04',
      title: 'Go live',
      description:
        'Your site, domain, quote form and call buttons go live together, with full ownership of every file and login.',
      timing: 'Live in ~10 working days',
      visualType: 'live',
    },
  ],
  proof: {
    note: 'Reviews from past clients of the founder, shared via Senja with permission.',
    rating: '',
    sourceLabel: '',
    sourceUrl: '',
    badge: undefined,
  },
  cta: {
    text: "Let's see what customers find when they look for your trade.",
    signature: 'Open Hours Studio',
  },
  videoTestimonial: {
    rating: 5,
    disclosure: '',
    highlight: 'Quick, clear build from start to finish',
  },
  testimonials: [
    {
      id: '73bd21c3-1c2b-41bf-b4b4-33d3104d10d3',
      fullName: 'Melbah Ndhlovu',
      role: 'Travel Agent',
      location: '',
      rating: 5,
      text: 'Great website! It is accurate, straight to the point, and I love it.',
      photo: 'https://senja-io.s3.us-west-1.amazonaws.com/public/avatar/bb7d457e-fcd6-44d4-9ea7-73f0ad946f09_Screenshot%202026-03-17%20021800.png',
      sourceLabel: 'Senja',
      sourceUrl: 'https://widget.senja.io/widget/f0f56735-a5f3-4083-8724-772691699647',
      date: '2026-03-16',
      isTrade: false,
    },
    {
      id: '051497ef-6557-4b0e-96e9-46ff1658f479',
      fullName: 'Aaron Freedman',
      role: 'Online Fitness Coach',
      location: '',
      rating: 5,
      text: 'Zuhayer has been a fantastic partner in building this website. From the get go, he’s been really good at turning my idea into a physical copy and progressing that into the fundamentals of what the website needs to represent.\n\nIn terms of just working together, he is absolutely outstanding. As for how the website actually looks it’s impeccable. It’s brilliant from start to finish, top to bottom; absolutely outstanding.\n\nIt has all the ins and outs that are needed, including a fun aspect that brings a bit more fitness fun to the site, which potentially draws more clients in and is laid out brilliantly. The usage of photos and coloration is brilliant. I can’t fault it whatsoever.\n\nSo definitely check him out and get your website looking top tier like mine!',
      photo: 'https://senja-io.s3.us-west-1.amazonaws.com/public/avatar/f88983ee-9bb7-48cc-9717-707810658a41_615259119_18554770060028654_1231039578777541797_n.jpg',
      sourceLabel: 'Senja',
      sourceUrl: 'https://widget.senja.io/widget/f0f56735-a5f3-4083-8724-772691699647',
      date: '2026-03-16',
      isTrade: false,
    },
    {
      id: '7be8dc3c-4fd4-4af9-98d7-a463b0488829',
      fullName: 'Rami Sam',
      role: 'Business Owner',
      location: '',
      rating: 5,
      text: 'A reliable partner for high-end web development. Great job, my friend. thank you!',
      photo: 'https://senja-io.s3.us-west-1.amazonaws.com/public/avatar/4e081c92-8a77-4a6f-b2c0-f4b0d76e7b25_586343696_10163383230189265_8923886729029917855_n.jpg',
      sourceLabel: 'Senja',
      sourceUrl: 'https://widget.senja.io/widget/f0f56735-a5f3-4083-8724-772691699647',
      date: '2026-03-16',
      isTrade: false,
    },
    {
      id: '264f0d5c-5f89-474f-a833-d9958a73a405',
      fullName: 'Jeanne M',
      role: 'Acting President',
      location: '',
      rating: 5,
      text: "Zuhayer was very attentive and asked questions to ensure he understood what I needed. He was very prompt and patient with my needed changes and my questions. The communication was probably the best I have had with website builders as he was always prompt and ready to make needed updates. Work was done on time, had to extend time because I was delayed in getting the information in a timely manner. I will definitely keep him on my list of go-to's.",
      photo: 'https://senja-io.s3.us-west-1.amazonaws.com/public/avatar/454e4e70-b56b-4de0-8e0a-2f1266182cb0_c47462ce-ab6b-458a-9737-254717831603.webp',
      sourceLabel: 'Senja',
      sourceUrl: 'https://widget.senja.io/widget/f0f56735-a5f3-4083-8724-772691699647',
      date: '2026-03-16',
      isTrade: false,
    },
    {
      id: '6cef374c-5bcd-4de4-905f-8efff44df2cc',
      fullName: 'Miclans Ivan',
      role: 'Travel Agent',
      location: '',
      rating: 5,
      text: 'I am very happy to have worked with Zuhayer on my website design. He is a true professional, and therefore, I recommend him highly! 🙏',
      photo: 'https://senja-io.s3.us-west-1.amazonaws.com/public/avatar/3098100c-108b-4f2a-8b72-0141a73a9261_472681867_1615349752417574_6177691725433224195_n.jpg',
      sourceLabel: 'Senja',
      sourceUrl: 'https://widget.senja.io/widget/f0f56735-a5f3-4083-8724-772691699647',
      date: '2026-03-15',
      isTrade: false,
    },
    {
      id: 'fba587a6-d218-4844-97a0-f6d11eff33e2',
      fullName: 'Samia Noman',
      role: 'Fitness trainer',
      location: '',
      rating: 0,
      text: 'My experience working with Zuhayer Anjum to build my website was excellent. They guided me through everything and explained each step in detail. I really appreciate their support and professionalism.⭐',
      photo: 'https://senja-io.s3.us-west-1.amazonaws.com/public/avatar/7afb3abc-92ea-4b52-b4ca-6b3bafc02fb8_481894813_9768690369816745_8458194433648554305_n.jpg',
      sourceLabel: 'Senja',
      sourceUrl: 'https://widget.senja.io/widget/f0f56735-a5f3-4083-8724-772691699647',
      date: '2026-03-15',
      isTrade: false,
    },
    {
      id: 'ab4ece8c-ee1a-4400-a305-fae48fc6bcc0',
      fullName: 'Nastasia Luca',
      role: 'Life Coach',
      location: '',
      rating: 5,
      text: 'I was pleasantly surprised by how quickly Zuhayer built and adjusted my website draft, which totally exceeded my expectations in terms of a smooth interface and he first-try even nailed the colours without me even picking a palette. I’ll just call that serendipitous 🌝. The design is clean, way to navigate, and professional. He also surprised me with how he filled it with content that gave me some new ideas for my niche, whilst I’m still working on defining it. He’s super helpful in providing ideas as well and is smooth to collaborate with. Definitely recommend 💯. Warmly, Nastasia',
      photo: 'https://senja-io.s3.us-west-1.amazonaws.com/public/avatar/7fcdb1d4-6c52-4722-9a22-1ba1e04d0803_461122624_8409118065798539_2975271779075124656_n.jpg',
      sourceLabel: 'Senja',
      sourceUrl: 'https://widget.senja.io/widget/f0f56735-a5f3-4083-8724-772691699647',
      date: '2026-03-11',
      isTrade: false,
    },
  ],
  features: {
    missedCallTextBack: true,
    sourceBreakdown: true,
    autoTextSeconds: 60,
    voiceAgent: true,
    afterHoursAutoReply: true,
    enquiryTracking: true,
    serviceAreaPages: true,
    reviewRequests: true,
    googleBusinessProfile: true,
    enquiryInbox: true,
    heroTools: false,
    localSeo: true,
    citations: true,
    aiLeadCapture: true,
    autoBooking: true,
    ownerAlerts: true,
    quoteFollowUp: true,
    photoEstimate: true,
    aeoFaq: true,
    oldClientReactivation: true,
    reviewEngine: true,
    geo: true,
    googleAds: true,
    premiumWebsite: true,
    hostingMaintenance: false,
    geoAeoFoundation: true,
    monthlyReporting: true,
    autoReply: true,
    emailWhatsappAutomation: true,
    leadQualification: false,
    bookingAutomation: true,
    photoQuote: true,
    crmPipeline: false,
    monthlyOptimisation: true,
    reputationManagement: true,
    reactivation: true,
    referralAutomation: false,
    geoMonitoring: false,
    googleAdsManagement: false,
    gbpPosting: true,
    growthOptimisation: false,
    strategyReview: true,
    revenueReporting: false,
    pricingBuilder: false,
  },
  hero: {
    title: "The website that answers while you're on the job",
    accentWord: 'answers',
    subtitle:
      "Your website replies to quote requests, texts back missed calls and tracks incoming enquiries, so nothing slips while you're on the job.",
    ctaLabel: 'Talk to Us',
  },
  bento: {
    title: 'All in One Digital Growth Solution',
    subtitle:
      'The essentials your trade business needs to get found and turn visits into enquiries, in one fixed-price build.',
    pill: 'Included in every build',
    tileA: {
      heading: 'Your online presence, simplified in one build.',
      text: 'Website, Google profile and enquiry handling, set up to work together.',
    },
    tileB: {
      inboxLabel: 'Enquiry inbox',
      inboxHeading: 'Incoming enquiries in one place.',
      inboxText: 'Quote requests and messages from your site, listed in one simple inbox.',
      fallbackHeading: 'A website built to catch enquiries.',
      tag: 'Illustrative example',
      businessName: 'Sample Roofing Co.',
    },
    tileC: {
      heading: 'Quote requests confirmed, nothing gets lost in a pile.',
      text: 'Your customer gets a confirmation and you get the details straight away.',
      tag: 'Illustrative example',
    },
    timeline: {
      eyebrow: 'Speed and timeline',
      conceptDays: 3,
      goLiveDays: 10,
      footnote: 'Timelines start once we have your photos and details.',
    },
    ownership: {
      eyebrow: 'Ownership',
      heading: 'You own it.',
      noLockIn: true,
      items: [
        { label: 'Your domain', chip: 'Yours' },
        { label: 'Your website', chip: 'Yours' },
        { label: 'Your content', chip: 'Yours' },
      ],
      footer: 'No lock-in. If you leave, you take your files.',
    },
    fixedPrice: {
      eyebrow: 'Fixed price',
      heading: 'A written quote, no surprises.',
      footer: 'Everything spelled out in writing before you spend a cent.',
    },
    support: {
      eyebrow: 'Support',
      heading: 'Support after you go live.',
      text: "Fixes to what we build are covered while you're on a care plan.",
      chip: 'Care plan (optional)',
      linkText: 'See care plan',
    },
  },
  whoFor: {
    pill: 'Find your starting point',
    title: 'Who is this for?',
    footer: "Not sure where you fit? Talk to us and we'll tell you honestly.",
    palette: {
      stage1: {
        gradient: 'from-white to-[#CDE6EC]',
        bgEnd: '#CDE6EC',
      },
      stage2: {
        gradient: 'from-white to-[#F5DCCB]',
        bgEnd: '#F5DCCB',
      },
      stage3: {
        gradient: 'from-white to-[#D3EBDD]',
        bgEnd: '#D3EBDD',
      },
    },
    cards: [
      {
        stage: 'Stage 1',
        title: 'Found on Google, but no clear website',
        text: 'For trades that want a strong online foundation so local customers can find them.',
        packageKey: 'starter',
      },
      {
        stage: 'Stage 2',
        title: 'Getting enquiries, but missing calls on site',
        text: 'For businesses that want more than visibility and need help turning enquiries into jobs.',
        packageKey: 'standard',
      },
      {
        stage: 'Stage 3',
        title: 'Established team, ready for steady growth',
        text: 'For businesses ready to grow across more acquisition channels.',
        packageKey: 'growth',
      },
    ],
  },
  growth: {
    theme: 'light',
    pill: 'DOMINATE',
    title: 'Go Further',
    titleAccent: 'DOMINATE',
    cards: {
      pages: {
        title: 'Pages for every service and area',
        text: 'Clear, dedicated pages that help you show up when local customers search.',
      },
      profile: {
        title: 'Responsive & Google Setup',
        text: 'Our responsive approach ensures your website and Google profile adapt to every screen and search.',
      },
      list: {
        title: 'Everything in DOMINATE',
      },
    },
  },
  whyChooseUs: {
    titlePrefix: 'Why',
    titleAccent: 'Choose Us?',
    subtitle:
      "Every trade and local business journey is unique, so our approach is never one-size-fits-all. We tailor our entire build process to the specifics of your trade and goals.",
    items: [
      {
        number: '01',
        question: 'What Does Maximising Value Mean for You?',
        answer:
          'We focus on real enquiries rather than vanity metrics, agreeing on a clear written fixed price before work starts so there are never surprises.',
      },
      {
        number: '02',
        question: 'Control Your Future Involvement',
        answer:
          'You own your domain, code, design and assets from day one. No locked proprietary builders and complete freedom to take your site anywhere.',
      },
      {
        number: '03',
        question: 'Direct Access, No Middlemen',
        answer:
          'You work directly with the founder on video walkthroughs and WhatsApp. No endless ticket queues, junior hand-offs, or confusing tech jargon.',
      },
      {
        number: '04',
        question: 'How Do You Protect Your Reputation?',
        answer:
          "Your website honors your company's hard-earned reputation, ensuring it continues to win high-value jobs with lifetime support while hosted with us.",
      },
    ],
    banner: {
      headlinePrefix: 'Walk away',
      headlineAccent: 'with the highest return and',
      headlineSuffix: 'peace of mind.',
      buttonText: "Let's Talk About Your Business",
    },
  },
  pricing: {
    pill: 'Pricing',
    title: 'Simple pricing,',
    titleAccent: 'fixed in writing',
    subtext: 'Clear monthly scope confirmed in writing before work starts.',
    currency: 'EUR',
    billing: 'monthly',
    minTermMonths: 3,
    noSetupFeeNote: 'No set-up fee. Set-up and implementation are included in the monthly price.',
    minTermNote: 'Minimum commitment: 3 months.',
    afterMinTerm: '',
    thirdPartyNote:
      'Google Ads spend, third-party software subscriptions and usage-based charges (such as AI voice calls) are not included in the monthly price, where they apply.',
    extrasNote: '',
    tiers: [
      {
        id: 'starter',
        name: 'ATTRACT',
        tagline: 'Get discovered by more local customers.',
        audience: 'For trades that want a strong online foundation so local customers can find them.',
        outcome: 'Build a strong online foundation so more local customers can find your business.',
        monthly: 300,
        cta: 'Get started',
        note: '',
        features: [
          { id: 'premiumWebsite', text: 'Premium business website', flag: 'premiumWebsite' },
          { id: 'hostingMaintenance', text: 'Website hosting and ongoing maintenance', flag: 'hostingMaintenance' },
          { id: 'localSeo', text: 'Local SEO foundation', flag: 'localSeo' },
          { id: 'googleBusinessProfile', text: 'Google Business Profile optimisation', flag: 'googleBusinessProfile' },
          { id: 'serviceAreaPages', text: 'Service and location pages', flag: 'serviceAreaPages' },
          { id: 'geoAeoFoundation', text: 'AI search readiness: GEO and AEO foundations', flag: 'geoAeoFoundation' },
          { id: 'reviewRequests', text: 'Review collection support', flag: 'reviewRequests' },
          { id: 'missedCallTextBack', text: 'Basic missed-call recovery', flag: 'missedCallTextBack' },
          { id: 'monthlyReporting', text: 'Visibility and performance reporting', flag: 'monthlyReporting' },
        ],
      },
      {
        id: 'standard',
        name: 'CONVERT',
        tag: 'Recommended',
        highlighted: true,
        tagline: 'Turn enquiries into booked jobs.',
        audience: 'For businesses that want more than visibility and need help turning enquiries into jobs.',
        outcome:
          "Don't just attract potential customers. Respond faster, follow up consistently and turn more enquiries into booked jobs.",
        includesLine: 'Everything in ATTRACT, plus:',
        monthly: 600,
        cta: 'Get started',
        note: '',
        features: [
          { id: 'aiLeadCapture', text: 'AI-powered enquiry capture', flag: 'aiLeadCapture' },
          {
            id: 'autoReply',
            text: 'Fast automatic replies to new enquiries, usually within about a minute, on supported channels',
            flag: 'autoReply',
          },
          { id: 'emailWhatsappAutomation', text: 'Email and WhatsApp automation, where supported', flag: 'emailWhatsappAutomation' },
          { id: 'missedCallTextBack', text: 'Missed-call recovery and follow-up', flag: 'missedCallTextBack' },
          { id: 'leadQualification', text: 'Lead qualification', flag: 'leadQualification' },
          { id: 'bookingAutomation', text: 'Appointment and booking automation', flag: 'bookingAutomation' },
          { id: 'ownerAlerts', text: 'Owner notifications', flag: 'ownerAlerts' },
          { id: 'quoteFollowUp', text: 'Quote follow-up automation', flag: 'quoteFollowUp' },
          { id: 'photoQuote', text: 'Photo-based quote enquiries', flag: 'photoQuote' },
          { id: 'crmPipeline', text: 'CRM or lead pipeline', flag: 'crmPipeline' },
          { id: 'monthlyOptimisation', text: 'Monthly performance reporting and optimisation', flag: 'monthlyOptimisation' },
        ],
      },
      {
        id: 'growth',
        name: 'DOMINATE',
        tagline: 'Grow across your main customer acquisition channels.',
        audience: 'For businesses ready to grow across more acquisition channels.',
        outcome:
          'Build a connected growth system that helps your business get discovered, respond to potential customers, convert enquiries and create more opportunities for growth.',
        includesLine: 'Everything in CONVERT, plus:',
        monthly: 1200,
        cta: 'Book a strategy call',
        note: '',
        features: [
          {
            id: 'voiceAgent',
            text: 'AI voice assistant for customer enquiries',
            note: 'The assistant always says it is an AI.',
            flag: 'voiceAgent',
            aiDisclosure: true,
          },
          { id: 'reputationManagement', text: 'Advanced reputation and review management', flag: 'reputationManagement' },
          { id: 'reactivation', text: 'Previous customer reactivation campaigns', flag: 'reactivation' },
          { id: 'referralAutomation', text: 'Referral campaign automation', flag: 'referralAutomation' },
          { id: 'geoMonitoring', text: 'Ongoing GEO and AI search visibility monitoring', flag: 'geoMonitoring' },
          {
            id: 'googleAdsManagement',
            text: 'Google Ads management, where included in the agreed scope',
            note: 'Ad spend is paid separately.',
            flag: 'googleAdsManagement',
          },
          { id: 'gbpPosting', text: 'Google Business Profile content and posting', flag: 'gbpPosting' },
          { id: 'growthOptimisation', text: 'Additional content and growth optimisation', flag: 'growthOptimisation' },
          { id: 'strategyReview', text: 'Strategy and performance review', flag: 'strategyReview' },
          { id: 'revenueReporting', text: 'Booking and revenue reporting', flag: 'revenueReporting' },
        ],
      },
    ],
    estimateNote: 'Prices are per month in euro. The scope is confirmed in writing before work starts.',
    termNote: '',
    vatNote: '',
    deliveryNote: '',
    smallPrint: '',
  },
  get pricingFaqs(): PricingFaqItem[] {
    return resolvePricingFaqs(config).map((item) => ({
      question: item.q,
      answer: item.a,
    }));
  },
  faqVars: {
    cancelTerms: '',
    enquiryDelivery: '',
    changesAfterLaunch: '',
    paymentTerms: '',
  },
  faqs: [
    {
      id: 'cost',
      q: 'How much does a website cost?',
      a: 'Each package is a monthly price with no separate set-up fee: {{tiersList}}. The set-up and implementation work are included. The minimum commitment is 3 months.',
    },
    {
      id: 'monthly',
      q: 'What do I get for the monthly price?',
      a: 'The monthly price covers the set-up and implementation work as well as the ongoing work in your package, as listed on each package card.',
    },
    {
      id: 'cancel',
      q: 'Can I cancel the monthly plan?',
      a: '{{faqVars.cancelTerms}}',
    },
    {
      id: 'time',
      q: 'How long does it take?',
      a: 'Most builds take around {{deliveryMin}} to {{deliveryMax}} working days once we have your photos and business details.',
    },
    {
      id: 'need',
      q: 'What do I need to send you to get started?',
      a: 'Send photos of your recent work, a list of your services, the towns or counties you cover, and your contact details. Please do not send customer personal details.',
    },
    {
      id: 'existing',
      q: 'What if I already have a website?',
      a: 'We rebuild it cleanly, move your usable content across and set up redirects for old page links so existing visitors and search links still land in the right place.',
    },
    {
      id: 'google',
      q: 'Can you help me show up on Google?',
      a: 'Yes. We structure your site with local service and area pages and tidy up your Google Business Profile so local customers can find the trades and towns you cover. No honest agency can promise a specific ranking.',
      showIf: (cfg) => Boolean(cfg.features.googleBusinessProfile || cfg.features.serviceAreaPages),
    },
    {
      id: 'enquiries',
      q: 'How do enquiries reach me?',
      a: '{{faqVars.enquiryDelivery}}',
    },
    {
      id: 'ai',
      q: 'How do the AI reply and voice options work?',
      a: 'Optional AI tools can reply to incoming messages within about a minute on supported channels, collect job details, and answer missed calls with a voice agent so you can follow up once you are off the job. Where an automated system responds, customers are told clearly.',
      showIf: (cfg) =>
        Boolean(
          cfg.features.voiceAgent ||
            cfg.features.aiLeadCapture ||
            cfg.features.afterHoursAutoReply
        ),
    },
    {
      id: 'ownership',
      q: 'Do I own my website and domain?',
      a: 'Yes. Your domain, website files and content stay in your name, with no lock-in. If you decide to move elsewhere later, you take everything with you.',
    },
    {
      id: 'changes',
      q: 'How do changes work after my website goes live?',
      a: '{{faqVars.changesAfterLaunch}}',
    },
    {
      id: 'payments',
      q: 'How do payments work?',
      a: '{{faqVars.paymentTerms}}',
    },
    {
      id: 'vat',
      q: 'Are prices shown with or without VAT?',
      a: '{{pricing.vatNote}}',
    },
    {
      id: 'remote',
      q: 'How do we work together and stay in touch?',
      a: '{{workingModelLine}} We talk by {{contactChannels}}, and we confirm every decision in writing.',
    },
    {
      id: 'custom',
      q: 'Can you build something custom or outside the standard packages?',
      a: 'Yes. Use the custom builder in the pricing section or tell us what you need on the intro call. We scope the work and give you a fixed written quote before anything begins.',
      showIf: (cfg) => Boolean(cfg.features.pricingBuilder),
    },
  ],
  builder: {
    title: 'Need something different?',
    subtext: 'Choose the pages and features you want. The estimate updates as you go.',
    basePrice: 790,
    includedPages: 1,
    pricePerExtraPage: 0, // OWNER: set your real price per extra page, hidden if 0
    minPages: 1,
    maxPages: 15,
    pageExamples: ['Home', 'Services', 'About', 'Contact', 'Service areas'],
    features: [
      // PROPOSED - owner to confirm: set-up and monthly prices calibrated to ~110% of each package price (rounded to €5 set-up / €1 monthly)

      // Group: Website
      {
        id: 'premiumWebsite',
        name: 'Premium website',
        description: 'Custom mobile-first website built to turn local visitors into enquiries',
        price: 100, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'globe',
        group: 'Website',
        includedInTiers: ['starter', 'standard', 'growth'],
      },

      // Group: Get found on Google
      {
        id: 'googleBusinessProfileSetup',
        name: 'Google Business Profile set-up',
        description: 'Profile set-up, categories and verification tidy-up for local Maps',
        price: 50, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'map-pin',
        group: 'Get found on Google',
        flag: 'googleBusinessProfile',
        includedInTiers: ['starter', 'standard', 'growth'],
      },
      {
        id: 'localSeo',
        name: 'Local SEO',
        description: 'Clean local page structure and town signals so Google knows where you work',
        price: 55, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'target',
        group: 'Get found on Google',
        flag: 'localSeo',
        includedInTiers: ['starter', 'standard', 'growth'],
      },
      {
        id: 'citations',
        name: 'Citations',
        description: 'Consistent name, address and phone details across key Irish and Maltese directories',
        price: 30, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'layers',
        group: 'Get found on Google',
        flag: 'citations',
        includedInTiers: ['starter', 'standard', 'growth'],
      },
      {
        id: 'reviewLink',
        name: 'Review link',
        description: 'Short direct Google review link you can send after finishing a job',
        price: 25, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'star',
        group: 'Get found on Google',
        flag: 'reviewRequests',
        includedInTiers: ['starter', 'standard', 'growth'],
      },
      {
        id: 'aeoFaq',
        name: 'AEO FAQ',
        description: 'Structured question-and-answer blocks built for answer engines and local search',
        price: 120, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'file-text',
        group: 'Get found on Google',
        flag: 'aeoFaq',
        includedInTiers: ['standard', 'growth'],
      },
      {
        id: 'reviewEngine',
        name: 'Review engine',
        description: 'Automated post-job follow-up sequence to grow steady Google reviews',
        price: 180, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'star',
        group: 'Get found on Google',
        flag: 'reviewEngine',
        includedInTiers: ['growth'],
      },
      {
        id: 'geo',
        name: 'GEO',
        description: 'Generative Engine Optimisation structure for AI search and assistant citations',
        price: 200, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'sparkles',
        group: 'Get found on Google',
        flag: 'geo',
        includedInTiers: ['growth'],
      },
      {
        id: 'googleAds',
        name: 'Google Ads set-up',
        description: 'Targeted local search campaign structure (ad spend paid directly to Google)',
        price: 280, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'target',
        group: 'Get found on Google',
        flag: 'googleAds',
        includedInTiers: ['growth'],
      },

      // Group: Handle enquiries
      {
        id: 'missedCallTextBack',
        name: 'Missed-call text-back',
        description: 'Automatic text sent shortly after an unanswered call so callers do not move on',
        price: 40, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'phone',
        group: 'Handle enquiries',
        flag: 'missedCallTextBack',
        includedInTiers: ['starter', 'standard', 'growth'],
      },
      {
        id: 'aiLeadCapture',
        name: 'AI lead capture (email and WhatsApp)',
        description: 'Automated reply within about a minute on email and WhatsApp; always says it is an AI',
        price: 250, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'message',
        group: 'Handle enquiries',
        flag: 'aiLeadCapture',
        includedInTiers: ['standard', 'growth'],
      },
      {
        id: 'autoBooking',
        name: 'Automatic booking',
        description: 'Qualified leads book available call or visit slots straight into your calendar',
        price: 150, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'calendar',
        group: 'Handle enquiries',
        flag: 'autoBooking',
        includedInTiers: ['standard', 'growth'],
      },
      {
        id: 'ownerAlerts',
        name: 'Owner alerts',
        description: 'Summary alerts sent to you when a new lead shares job details or books a slot',
        price: 80, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'bell',
        group: 'Handle enquiries',
        flag: 'ownerAlerts',
        includedInTiers: ['standard', 'growth'],
      },
      {
        id: 'quoteFollowUp',
        name: 'Quote follow-up',
        description: 'Polite scheduled check-ins sent after a quote so warm jobs do not go quiet',
        price: 150, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'clock',
        group: 'Handle enquiries',
        flag: 'quoteFollowUp',
        includedInTiers: ['standard', 'growth'],
      },
      {
        id: 'photoQuote',
        name: 'Photo quote',
        description: 'Lets customers attach photos of the job when requesting an estimate',
        price: 130, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'camera',
        group: 'Handle enquiries',
        flag: 'photoEstimate',
        includedInTiers: ['standard', 'growth'],
      },
      {
        id: 'voiceAgent',
        name: 'Voice agent',
        description: 'AI phone assistant that answers calls and logs details; always says it is an AI. Call costs charged separately.',
        price: 350, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'mic',
        group: 'Handle enquiries',
        flag: 'voiceAgent',
        includedInTiers: ['growth'],
      },
      {
        id: 'oldClientReactivation',
        name: 'Old-client reactivation',
        description: 'Tasteful check-in campaigns to re-engage past customers for repeat work',
        price: 210, // PROPOSED - owner to confirm
        billing: 'one-time',
        icon: 'refresh',
        group: 'Handle enquiries',
        flag: 'oldClientReactivation',
        includedInTiers: ['growth'],
      },

      // Group: Ongoing
      {
        id: 'gbpUpdates',
        name: 'Google Business Profile updates',
        description: 'Regular updates, photos and service checks to keep your profile active',
        price: 49, // PROPOSED - owner to confirm
        billing: 'monthly',
        icon: 'map-pin',
        group: 'Ongoing',
        flag: 'googleBusinessProfile',
        includedInTiers: ['starter', 'standard', 'growth'],
      },
      {
        id: 'monthlyReport',
        name: 'Monthly report',
        description: 'Clear monthly summary of calls, form enquiries and local visibility',
        price: 38, // PROPOSED - owner to confirm
        billing: 'monthly',
        icon: 'bar-chart',
        group: 'Ongoing',
        flag: 'enquiryTracking',
        includedInTiers: ['starter', 'standard', 'growth'],
      },
      {
        id: 'monthlyEnquirySummary',
        name: 'Monthly enquiry summary',
        description: 'Detailed breakdown of enquiry sources, reply speeds and booked slots',
        price: 37, // PROPOSED - owner to confirm
        billing: 'monthly',
        icon: 'file-text',
        group: 'Ongoing',
        flag: 'enquiryTracking',
        includedInTiers: ['standard', 'growth'],
      },
      {
        id: 'followUpTuning',
        name: 'Follow-up tuning',
        description: 'Monthly refinements to AI reply wording and quote follow-up timing',
        price: 40, // PROPOSED - owner to confirm
        billing: 'monthly',
        icon: 'refresh',
        group: 'Ongoing',
        flag: 'quoteFollowUp',
        includedInTiers: ['standard', 'growth'],
      },
      {
        id: 'contentAndGbpPosts',
        name: 'Content and Google Business Profile posts',
        description: 'Fresh project updates and regular Google Business Profile posts published for you',
        price: 65, // PROPOSED - owner to confirm
        billing: 'monthly',
        icon: 'images',
        group: 'Ongoing',
        flag: 'googleBusinessProfile',
        includedInTiers: ['growth'],
      },
      {
        id: 'monthlyStrategyCall',
        name: 'Monthly strategy call',
        description: 'Focused monthly review call covering leads, rankings and next priorities',
        price: 60, // PROPOSED - owner to confirm
        billing: 'monthly',
        icon: 'phone',
        group: 'Ongoing',
        includedInTiers: ['growth'],
      },
      {
        id: 'reportingDashboard',
        name: 'Reporting dashboard',
        description: 'Live view of enquiry activity, sources and campaign performance',
        price: 40, // PROPOSED - owner to confirm
        billing: 'monthly',
        icon: 'bar-chart',
        group: 'Ongoing',
        flag: 'enquiryTracking',
        includedInTiers: ['growth'],
      },
    ],
    alwaysIncluded: [
      'Fixed price agreed in writing before we start',
      'Domain and website owned outright by you',
      'Fast, mobile-friendly design',
      'HTTPS security and spam protection',
    ],
    estimateNote: 'This is an estimate. We confirm a fixed price in writing before we start.',
  },
  promises: [
    'Quote before we start',
    'Price stays the same unless the scope changes',
    'Deposit only after you approve the concept',
  ],
  coreEssentials: [
    { title: 'Google Business Profile tidy-up', icon: 'MapPin' },
    { title: 'Local search foundations', icon: 'Globe' },
    { title: 'Speed and mobile checks', icon: 'Zap' },
    { title: 'Enquiry tracking', icon: 'TrendingUp' },
    { title: 'Privacy and cookie basics', icon: 'ShieldCheck' },
    { title: 'Support after you go live', icon: 'Award' },
  ],
  heroProof: {
    avatars: [
      {
        src: 'https://i.ibb.co.com/KjqvTgXf/f88983ee-9bb7-48cc-9717-707810658a41-615259119-18554770060028654-1231039578777541797-n.webp',
        localSrc: '/clients/1.webp',
        name: '',
        business: '',
        consent: true,
      },
      {
        src: 'https://i.ibb.co.com/73Qk9w0/4e081c92-8a77-4a6f-b2c0-f4b0d76e7b25-586343696-10163383230189265-8923886729029917855-n.webp',
        localSrc: '/clients/2.webp',
        name: '',
        business: '',
        consent: true,
      },
      {
        src: 'https://i.ibb.co.com/7JK84cq1/7afb3abc-92ea-4b52-b4ca-6b3bafc02fb8-481894813-9768690369816745-8458194433648554305-n.webp',
        localSrc: '/clients/3.webp',
        name: '',
        business: '',
        consent: true,
      },
      {
        src: 'https://i.ibb.co.com/N2DDpWjD/454e4e70-b56b-4de0-8e0a-2f1266182cb0-c47462ce-ab6b-458a-9737-254717831603.webp',
        localSrc: '/clients/4.webp',
        name: '',
        business: '',
        consent: true,
      },
      {
        src: 'https://i.ibb.co.com/ZpYSS02t/7fcdb1d4-6c52-4722-9a22-1ba1e04d0803-461122624-8409118065798539-2975271779075124656-n.webp',
        localSrc: '/clients/5.webp',
        name: '',
        business: '',
        consent: true,
      },
    ],
    line: 'Trusted by Professionals Like You',
    line1: 'Trusted by Professionals Like You',
    line2: '',
    linkText: 'See what they say',
    showStars: false,
    ratingSourceUrl: '',
    ratingLabel: '',
    rating: '',
    source: '',
    count: undefined,
    photoNote: '',
  },
  heroCards: [
    {
      id: 'new-enquiry',
      variant: 'dark',
      label: 'New enquiry',
      subtitle: 'Roof repair, Cork',
      meta: '2 min ago',
      tag: 'Sample data',
    },
    {
      id: 'weekly-enquiries',
      variant: 'teal-tint',
      label: 'Enquiries this week',
      tag: 'Sample data',
    },
    {
      id: 'call-taps',
      variant: 'peach-tint',
      label: 'Call button taps',
      tag: 'Sample data',
    },
    {
      id: 'missed-call',
      variant: 'white',
      label: 'Missed call, text sent',
      weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
      activeDays: [1, 3, 5],
      requiresFlag: 'missedCallTextBack',
      tag: 'Sample data',
    },
    {
      id: 'google-enquiry',
      variant: 'dark-pill',
      label: 'Enquiry from Google',
      avatarMonogram: 'G',
      tag: 'Sample data',
    },
  ],
  heroTools: [
    { id: 'gemini', name: 'Gemini', icon: 'gemini' },
    { id: 'claude', name: 'Claude', icon: 'claude' },
    { id: 'chatgpt', name: 'ChatGPT', icon: 'chatgpt' },
    { id: 'figma', name: 'Figma', icon: 'figma' },
    { id: 'lovable', name: 'Lovable', icon: 'lovable' },
    { id: 'whatsapp', name: 'WhatsApp', icon: 'whatsapp' },
    { id: 'gbp', name: 'Google Business Profile', icon: 'gbp' },
    { id: 'vercel', name: 'Vercel', icon: 'vercel' },
    { id: 'github', name: 'GitHub', icon: 'github' },
  ],
  wayOfWorking: {
    title: 'The way we deliver',
    studioVoice: '', // "we" or "I", not decided; leave empty, do not guess
    sampleTown: 'Sampletown',
    sampleTrade: 'roofer',
    voiceAgentTag: 'Optional add-on',
    storyLabel: 'Illustrative story',
    sampleAreas: ['North District', 'West End', 'Harbour View'],
    palette: {
      searches: { bg: '#050E0D', bg2: '#0F2F2B', ink: '#F3F6F8', accent: '#E8B08F', accent2: '#C8642E' },
      journey:  { bg: '#FBF6EE', bg2: '#F3E9DA', ink: '#12303D', accent: '#C8642E', accent2: '#E8B08F' },
      solve:    { bg: '#EEF8F3', bg2: '#DDF1E7', ink: '#0F2F2B', accent: '#1E9E6A', accent2: '#A8EBD3' },
      build:    { bg: '#0B1B22', bg2: '#0F2F2B', ink: '#EAF1F6', accent: '#E8B08F', accent2: '#3FD1A5' },
      findable: { bg: '#EDF6F2', bg2: '#D8ECE3', ink: '#0F2F2B', accent: '#14574C', accent2: '#A8EBD3' },
      rank:     { bg: '#0B1B22', bg2: '#14574C', ink: '#FFF7EE', accent: '#E8B08F', accent2: '#A8EBD3' },
      alwaysOn: { bg: '#050E0D', bg2: '#0F2F2B', ink: '#E8EEF4', accent: '#3FD1A5', accent2: '#E8B08F' },
      talk:     { bg: '#0F2F2B', bg2: '#050E0D', ink: '#FFFFFF', accent: '#E8B08F', accent2: '#C8642E' },
    },
    pace: {
      sceneSeconds: 2.2,
      holdAfterBeat: 1.0,
      sceneTransition: 0.25,
      stagger: 0.1,
      lineDraw: 1.5,
      captionDwellPerWord: 0.3,
      scrollVhPerScene: 45,
    },
    scenes: [
      {
        id: 'searches',
        title: "Your customers are searching. They just can't find you.",
        accentWord: 'searching.',
        captions: ["A homeowner searches 'roofer near me'"],
      },
      {
        id: 'journey',
        title: 'We map your customer journey and find where it breaks.',
        accentWord: 'journey',
        captions: ['Clicks drop where contact gets hard'],
      },
      {
        id: 'solve',
        title: 'This is what we actually solve.',
        accentWord: 'solve.',
        captions: ['Each gap turns into a clear step'],
      },
      {
        id: 'build',
        title: 'We build a website made to catch enquiries.',
        accentWord: 'enquiries.',
        captions: ['Tap to call or request a quote'],
      },
      {
        id: 'findable',
        title: 'We make it easy for Google to understand you.',
        accentWord: 'Google',
        captions: ['Maps, areas and reviews work together'],
      },
      {
        id: 'rank',
        title: 'Ranking takes months, not days.',
        accentWord: 'days.',
        captions: ['Steady local signals build month by month'],
      },
      {
        id: 'alwaysOn',
        title: 'Enquiries get handled around the clock.',
        accentWord: 'around',
        captions: ['Night calls answered, job logged for morning'],
        enabledWhen: 'voiceAgent',
      },
      {
        id: 'talk',
        title: 'Want us to do this exact process with your business?',
        accentWord: 'process',
        subline: "Tell us your trade and your area, and we'll show you what your customers see today.",
        captions: ['Ready to see what customers see today?'],
      },
    ],
  },
  whiteLabel: {
    headingLead: 'Your white-label build partner',
    headingAccent: 'for agencies',
    cardTitle: 'Are you an agency that needs a white-label website partner?',
    cardSubtitle: 'We can help you with that.',
    ctaLabel: 'See full process',
    image: '',
    modalTitle: 'How white-label works',
    modalSubtitle:
      'You keep the client and the brand. We build the website behind the scenes, to a fixed price agreed in writing before work starts.',
    steps: [
      {
        step: 1,
        title: 'Intro call',
        you: 'Tell us about your agency, your clients and the websites you sell.',
        openHours: 'Listen, explain how we work, and say honestly whether we are a good fit.',
        leadLane: 'you',
      },
      {
        step: 2,
        title: 'Simple agreement',
        you: 'Confirm the scope and ground rules.',
        openHours:
          'Confirm in writing that your clients will not see the Open Hours name, and sign an NDA if you ask.',
        leadLane: 'you',
      },
      {
        step: 3,
        title: 'Project brief',
        you: "Send your client's brand, content and goals using our short brief form.",
        openHours: 'Check it and ask only for what is missing.',
        leadLane: 'you',
      },
      {
        step: 4,
        title: 'Fixed quote',
        you: 'Approve it.',
        openHours:
          'Send the price and delivery date in writing for each project before work starts.',
        leadLane: 'openHours',
      },
      {
        step: 5,
        title: 'Build under your brand',
        you: "Review it and send us your client's feedback in one go (rounds of changes are set in the quote).",
        openHours:
          'Design and build the site with no Open Hours branding, and share progress at agreed checkpoints.',
        leadLane: 'openHours',
      },
      {
        step: 6,
        title: 'Handover and launch',
        you: 'Present it to your client as your work. Your client owns the domain, code, design and assets from day one.',
        openHours:
          "Put the site live on your client's domain and hosting and hand over the files and logins.",
        leadLane: 'openHours',
      },
      {
        step: 7,
        title: 'Aftercare',
        you: 'Stay the single point of contact for your client.',
        openHours: 'Fix issues during the support period agreed in the quote; monthly care is optional.',
        leadLane: 'openHours',
      },
    ],
    whatYouGet: [
      'Your brand, not ours',
      'A fixed price in writing',
      'Sites your clients own',
    ],
    whatWeAsk: ['A clear brief', 'Feedback sent in one go'],
    modalCtaLabel: 'Talk about a white-label project',
  },
  compare: {
    title: {
      line1: 'You bring the trade.',
      line2: 'We build the rest.',
    },
    subtitle: 'Four parts of the job. What you send us, and what you get back.',
    tabs: [
      {
        id: 'website',
        label: 'Website',
        icon: 'website',
        sendLead: 'A few details and some photos are enough to start.',
        sendItems: [
          {
            label: 'Your trade and the towns you cover',
            detail: 'So visitors see straight away what you do and where you work.',
            tone: 'green',
            icon: 'map',
          },
          {
            label: 'Your logo and photos of your work',
            detail: 'Phone photos of finished jobs work well.',
            tone: 'peach',
            icon: 'photo',
          },
          {
            label: 'Your phone number and opening hours',
            detail: 'Where calls and quote requests should land.',
            tone: 'green',
            icon: 'phone',
          },
        ],
        dropExample: 'Photos of your work',
        headline: 'A website built around one thing: a tap to call or ask for a quote.',
        support: 'On your own domain, built for phones.',
        proof: 'Your domain, your code',
        demoMockup: false,
      },
      {
        id: 'google',
        label: 'Get found on Google',
        icon: 'google',
        sendLead: 'Tell us where you work and how customers reach you.',
        sendItems: [
          {
            label: 'The towns you work in',
            detail: 'Your main base and the areas around it.',
            tone: 'peach',
            icon: 'map',
          },
          {
            label: 'Your business details',
            detail: 'Exact trading name, number and hours.',
            tone: 'green',
            icon: 'details',
          },
          {
            label: 'Access to your Google profile, if you have one',
            detail: 'Or we set up a clean profile from scratch.',
            tone: 'peach',
            icon: 'profile',
          },
        ],
        dropExample: 'Your business details',
        headline: 'A Google Business Profile and a local page for each town.',
        support: 'With the same details everywhere.',
        proof: 'Set up and matched',
        demoMockup: true,
        requiresAnyFlag: ['googleBusinessProfile', 'serviceAreaPages'],
        fallbackHeadline: 'Clear local pages built around the towns you cover.',
        fallbackSupport: 'With matching business details across your site.',
      },
      {
        id: 'enquiries',
        label: 'Handle enquiries',
        icon: 'enquiries',
        sendLead: 'Tell us what customers ask and how you like to reply.',
        sendItems: [
          {
            label: 'The questions you hear most',
            detail: 'Common call-outs, jobs and pricing questions.',
            tone: 'green',
            icon: 'chat',
          },
          {
            label: 'Your usual reply to a quote request',
            detail: 'Plain wording in the way you already speak.',
            tone: 'peach',
            icon: 'reply',
          },
          {
            label: 'The jobs you take, and the ones you do not',
            detail: 'So enquiries match the work you actually want.',
            tone: 'green',
            icon: 'filter',
          },
        ],
        dropExample: 'Your usual reply',
        headline: 'Enquiries get a reply on supported channels, with the job details in one place.',
        support: 'You see what came in when you are off the job.',
        proof: 'Details collected for you',
        demoMockup: true,
        requiresAnyFlag: ['missedCallTextBack', 'afterHoursAutoReply', 'aiLeadCapture', 'enquiryTracking'],
        aiDisclosure: 'The assistant always says it is an AI.',
      },
      {
        id: 'care',
        label: 'Ongoing care',
        icon: 'care',
        sendLead: 'Tell us what changes and we keep the site current.',
        sendItems: [
          {
            label: 'New photos and finished jobs',
            detail: 'Send them over whenever a job wraps up.',
            tone: 'peach',
            icon: 'camera',
          },
          {
            label: 'New services or changed hours',
            detail: 'Updated seasonal hours, towns or services.',
            tone: 'green',
            icon: 'clock',
          },
          {
            label: 'Anything you want fixed or added',
            detail: 'Updates handled without back-and-forth.',
            tone: 'peach',
            icon: 'wrench',
          },
        ],
        dropExample: 'New photos',
        headline: 'Monthly updates to your profile and pages, and a short report.',
        support: 'So the site keeps working after launch.',
        proof: 'Monthly report',
        demoMockup: true,
        requiresMonthlyPackageData: true,
        fallbackHeadline: 'Monthly updates to your website pages, and a short report.',
      },
    ],
  },
  help: {
    heading: {
      line1: 'From a new website to',
      line2: 'a system that handles enquiries.',
    },
    cards: [
      {
        id: 'build-website',
        title: 'Build your website',
        text: 'A fast, mobile-friendly website for your trade, set up with your Google Business Profile, at a fixed price in writing.',
      },
      {
        id: 'get-found',
        title: 'Get found and get enquiries',
        text: 'Local pages, your Google profile and an easy way to ask for a quote help the right people find you and get in touch.',
      },
      {
        id: 'ai-enquiry-system',
        title: 'An AI-powered enquiry system',
        text: 'Optional AI add-ons reply to enquiries, collect the job details and alert you, so follow-ups do not wait until you are off the job.',
        optionalTag: 'Optional add-on',
      },
    ],
  },
  footer: {
    columns: [
      {
        id: 'services',
        title: 'Services',
        links: [
          { label: 'Website design', href: '#services' },
          {
            label: 'Google Business Profile',
            href: '#services',
            requiresFlag: 'googleBusinessProfile',
          },
          {
            label: 'Local SEO',
            href: '#best-in',
            requiresFlag: 'localSeo',
          },
          {
            label: 'Enquiry handling',
            href: '#compare',
            requiresAnyFlag: ['missedCallTextBack', 'afterHoursAutoReply', 'aiLeadCapture', 'enquiryInbox'],
          },
          {
            label: 'Advanced AI integration',
            href: '#best-in',
            requiresAnyFlag: ['aiLeadCapture', 'voiceAgent', 'afterHoursAutoReply'],
          },
        ],
      },
      {
        id: 'packages',
        title: 'Packages',
        links: [
          {
            label: 'ATTRACT',
            href: '#pricing',
            subTargetSelector: 'article[data-tier-id="starter"]',
          },
          {
            label: 'CONVERT',
            href: '#pricing',
            subTargetSelector: 'article[data-tier-id="standard"]',
          },
          {
            label: 'DOMINATE',
            href: '#pricing',
            subTargetSelector: 'article[data-tier-id="growth"]',
          },
          {
            label: 'Build your own',
            href: '#pricing',
            subTargetSelector: '[role="tablist"][aria-label="Starting package selector"]',
            requiresFlag: 'pricingBuilder',
          },
          { label: 'Pricing', href: '#pricing' },
        ],
      },
      {
        id: 'work',
        title: 'Work',
        links: [
          { label: 'Our Work', href: '#work' },
          { label: 'Concept designs', href: '#best-in' },
          { label: 'Client feedback', href: '#reviews' },
          { label: 'The Framework', href: '#framework' },
        ],
      },
      {
        id: 'trades',
        title: 'Trades',
        links: [
          { label: 'Roofers', href: '#contact', trade: 'Roofers' },
          { label: 'Kitchen fitters', href: '#contact', trade: 'Kitchen fitters' },
          { label: 'Extension builders', href: '#contact', trade: 'Extension builders' },
          { label: 'Windows & doors', href: '#contact', trade: 'Windows & doors' },
          { label: 'Landscapers', href: '#contact', trade: 'Landscapers' },
          { label: 'Heating installers', href: '#contact', trade: 'Heating installers' },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { label: 'How we deliver', href: '#deliver' },
          { label: 'White label', href: '#white-label' },
          { label: 'Contact', href: '#contact' },
          { label: 'FAQ', href: '#faq' },
        ],
      },
    ],
  },
};

export const CONFIG = config;
export default config;
