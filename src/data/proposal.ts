export type SlideId =
  | 'title'
  | 'about'
  | 'digitalMarketing'
  | 'production'
  | 'contentCreation'
  | 'platform'
  | 'coverage'
  | 'benefits'
  | 'modalities'
  | 'packages'
  | 'includes'
  | 'oneTime'
  | 'subscription'
  | 'payment'
  | 'cost'
  | 'rollout'
  | 'addons'
  | 'nextSteps'

export interface SlideMeta {
  id: SlideId
  number: number
  title: string
  notes?: string
  dark?: boolean
}

/**
 * Contact / company copy — sourced from
 * Sheva Digitals Company Profile (AfroCash Branded).
 */
export const company = {
  name: 'SHEVA TECHNOLOGIES',
  brand: 'Sheva Digitals',
  email: 'info@shevadigitals.com',
  phone: '+251 98 551 9439',
  phoneTel: '+251985519439',
  website: 'shevadigitals.com',
  websiteUrl: 'https://shevadigitals.com',
  tagline: 'From Idea to Impact.',
  location: 'Addis Ababa, Ethiopia',
  offeringLine:
    'Digital Marketing, Advertising, Media Production & Technology Solutions',
  mission:
    'Effective digital growth requires the right combination of creativity, strategy, technology, and execution.',
  summary:
    'Sheva Digitals is a full-service digital marketing and creative solutions agency delivering end-to-end growth, advertising, media, and technology solutions for brands, businesses, and institutions.',
  summaryExtra:
    'We combine strategic marketing, creative production, advertising, and software development to help organizations strengthen their brands, expand their digital presence, improve customer engagement, and advance their digital operations.',
} as const

/** Proposal recipient — shown on the cover */
export const client = {
  name: 'DMC Real Estate',
  shortName: 'DMC',
  logoSrc: '/brand/dmc-logo.png',
  presentedLabel: 'Presented to',
} as const

/** Public deck URL used for QR / phone viewing */
export const shareBaseUrl = 'https://sheva-presentations.vercel.app'

export function shareUrlForSlide(slideNumber: number): string {
  return `${shareBaseUrl}/#/${slideNumber}`
}

export const coverMeta = [
  { label: 'Document', value: 'Proposal and pricing' },
  { label: 'Developed by', value: 'Sheva Technologies' },
  { label: 'Author', value: 'Yerosen Diriba' },
  { label: 'Date', value: 'December 7, 2026' },
] as const

export const footerLine = `${company.name} · ${company.email} · ${company.phone} · ${company.website}`

export const aboutSheva = {
  eyebrow: 'Who we are',
  title: 'About Sheva',
  lead: company.summary,
  support: company.summaryExtra,
  stats: [
    { value: '6', label: 'Service pillars' },
    { value: '4', label: 'Connected disciplines' },
    { value: '1', label: 'Partner for growth' },
  ],
  /** Profile §5 — four interconnected areas */
  pillars: [
    {
      title: 'Strategy',
      body: 'Understanding business objectives, audiences, market positioning, and digital opportunities.',
    },
    {
      title: 'Creative & production',
      body: 'Transforming ideas and strategies into professional visual, audio, and digital content.',
    },
    {
      title: 'Marketing & advertising',
      body: 'Distributing content, reaching audiences, managing campaigns, and measuring performance.',
    },
    {
      title: 'Technology',
      body: 'Developing digital platforms, enterprise applications, and systems that support operations.',
    },
  ],
  commitment:
    'We are committed to delivering professional services, maintaining transparent working relationships, embracing innovation, and developing solutions that respond to the evolving needs of businesses and institutions.',
  values: [
    'Creativity',
    'Strategy',
    'Technology',
    'Execution',
    'Transparency',
    'Innovation',
  ],
} as const

export const digitalMarketing = {
  eyebrow: 'Services',
  title: 'Digital Marketing',
  lead: 'Strategic marketing, social, and paid campaigns that strengthen brand presence, educate customers, and drive acquisition.',
  offerings: [
    {
      title: 'Digital marketing strategy',
      body: 'Business objectives, audience insight, market positioning, and campaign planning.',
    },
    {
      title: 'Social media management',
      body: 'Always-on presence across channels with content calendars, posting, and performance tracking.',
    },
    {
      title: 'Paid advertising',
      body: 'Digital campaigns, media buying, performance marketing, and brand-awareness programs.',
    },
    {
      title: 'Brand & market presence',
      body: 'A recognizable, consistent brand across digital and traditional media.',
    },
  ],
  strip: 'Strategy → Creative & production → Marketing & advertising → Technology',
} as const

export const productionService = {
  eyebrow: 'Services',
  title: 'Media & Production',
  lead: 'Corporate, commercial, and social production — from concept through studio delivery — under one roof.',
  stages: [
    {
      label: '01',
      title: 'Corporate & commercial',
      items: [
        'Corporate profile videos',
        'Commercial & promotional film',
        'Interviews & executive features',
      ],
    },
    {
      label: '02',
      title: 'Brand & product',
      items: [
        'Product & brand photography',
        'Corporate documentaries',
        'Event & conference coverage',
      ],
    },
    {
      label: '03',
      title: 'Studio & post',
      items: [
        'Social media video production',
        'Motion graphics & animation',
        'Podcast & studio production',
      ],
    },
  ],
  strip: 'Transforming ideas and strategies into professional visual, audio, and digital content.',
} as const

export const contentCreation = {
  eyebrow: 'Services',
  title: 'Content & Branding',
  lead: 'Brand identity, campaign creatives, and educational content that communicate products and services clearly.',
  formats: [
    {
      title: 'Brand identity',
      body: 'Brand identity development, corporate branding assets, and consistent visual systems.',
    },
    {
      title: 'Marketing materials',
      body: 'Campaign visual design and marketing collateral built for awareness and conversion.',
    },
    {
      title: 'Customer education',
      body: 'Educational content that explains products, services, and digital platforms clearly.',
    },
    {
      title: 'Corporate communication',
      body: 'Institutional videos, company profiles, and stakeholder communication materials.',
    },
  ],
  strip: 'Creativity, strategy, technology, and execution — working as one.',
} as const

/**
 * Slide registry. RESOP package slides continue in step 2.
 */
export const slides: SlideMeta[] = [
  {
    id: 'title',
    number: 1,
    title: 'Real Estate Sales Operation Platform (RESOP)',
    dark: true,
    notes: 'Open with brand and proposal framing.',
  },
  {
    id: 'about',
    number: 2,
    title: 'About Sheva',
    notes: 'Company introduction before services and RESOP.',
  },
  {
    id: 'digitalMarketing',
    number: 3,
    title: 'Digital Marketing',
    notes: '',
  },
  {
    id: 'production',
    number: 4,
    title: 'Production',
    notes: '',
  },
  {
    id: 'contentCreation',
    number: 5,
    title: 'Content Creation',
    notes: '',
  },
  {
    id: 'platform',
    number: 6,
    title: 'One platform for the whole sales team',
    notes: '',
  },
  {
    id: 'coverage',
    number: 7,
    title: 'What the platform covers',
    notes: '',
  },
]

export const TOTAL_SLIDES = slides.length

export function getSlide(index: number): SlideMeta {
  return slides[Math.max(0, Math.min(index, slides.length - 1))]!
}

export function formatSlideNumber(n: number, total = TOTAL_SLIDES): string {
  return `${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
}
