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

/** RESOP — benefits (orig slide 4) */
export const benefits = {
  title: 'What you get with Sheva',
  items: [
    {
      title: 'Comprehensive reports',
      body: 'Sales, stock, commission and source reports',
    },
    {
      title: 'Real-time data updates',
      body: 'Dashboards kept within minutes of real time',
    },
    {
      title: 'Flexible payment',
      body: 'One-time or subscription, paid in stages',
    },
    {
      title: 'Full data ownership',
      body: 'Your records, exportable at any time',
    },
    {
      title: 'Client portal',
      body: 'Buyers see bookings, payments and documents',
    },
  ],
  availableOn: ['Web', 'Android app', 'iOS app'],
  footnote:
    'Client portal is part of Enterprise and an add-on for Professional.',
} as const

/** RESOP — modalities (orig slide 5) */
export const modalities = {
  title: 'Two ways to own and run it',
  items: [
    {
      label: 'Modality 1',
      title: 'One-time payment',
      subtitle: 'Full handover, full management',
      bullets: [
        'You own the platform and run it in-house',
        'Source code, deployment and training handed over',
        'Pay once, with optional annual support',
        'Best for developers with their own IT team',
      ],
      dark: false,
    },
    {
      label: 'Modality 2',
      title: 'Subscription',
      subtitle: 'Managed by Sheva',
      bullets: [
        'Sheva hosts, updates, monitors and supports',
        'Low setup fee and a predictable monthly cost',
        'Add users and projects as you grow',
        'Best for teams that want to focus on selling',
      ],
      dark: true,
    },
  ],
} as const

/** RESOP — comparison matrix (orig slide 6) */
export const packagesMatrix = {
  title: 'Three packages, in both modalities',
  columns: ['Essential', 'Professional', 'Enterprise'] as const,
  highlightColumn: 1,
  rows: [
    {
      feature: 'Leads, follow-up, pipeline, holds and booking',
      values: ['✓', '✓', '✓'],
    },
    {
      feature: 'Supervisor dashboards and standard reports',
      values: ['✓', '✓', '✓'],
    },
    {
      feature: 'Commissions, statements and claims',
      values: ['✓', '✓', '✓'],
    },
    {
      feature: 'Price-change approval and quotations',
      values: ['✓', '✓', '✓'],
    },
    {
      feature: 'Material library, WhatsApp and Telegram',
      values: ['—', '✓', '✓'],
    },
    {
      feature: 'Management dashboards and report builder',
      values: ['—', 'Dashboards', 'Dashboards + builder'],
    },
    {
      feature: 'Customer documents and e-signature',
      values: ['—', '—', '✓'],
    },
    {
      feature: 'Client portal',
      values: ['—', 'Add-on', '✓'],
    },
    {
      feature: 'Payment tracking and channel-partner access',
      values: ['—', '—', '✓'],
    },
    {
      feature: 'Targets and leaderboards',
      values: ['—', '—', '✓'],
    },
  ],
} as const

/** RESOP — package includes (orig slide 7) */
export const packageIncludes = {
  title: 'What each package includes',
  packages: [
    {
      name: 'Essential',
      subtitle: 'Selling with control',
      items: [
        'Lead entry, source tracking',
        'Assignment, duplicate control',
        'Follow-ups and Today screen',
        'Pipeline and site visits',
        'Unit holds and booking',
        'Dashboards, standard reports',
      ],
    },
    {
      name: 'Professional',
      subtitle: 'Everything in Essential, plus',
      items: [
        'Commissions and claims',
        'Price approval, quotations',
        'Material library',
        'WhatsApp and Telegram alerts',
        'Management dashboards',
      ],
    },
    {
      name: 'Enterprise',
      subtitle: 'Everything in Professional, plus',
      items: [
        'Documents, e-signature',
        'Client portal',
        'Payment tracking',
        'Partner and broker access',
        'Targets and report builder',
      ],
    },
  ],
  strip:
    'All packages: real-time data · comprehensive reports · full data ownership · web, Android, iOS',
} as const

/** RESOP — one-time pricing (orig slide 8) */
export const oneTimePricing = {
  title: 'One-time payment: full handover',
  packages: [
    {
      name: 'Essential',
      subtitle: 'Selling with control',
      price: 378000,
      priceLabel: 'one-time license',
      featured: false,
      items: [
        'Leads, pipeline, follow-up',
        'Unit holds and booking',
        'Supervisor dashboards',
        'Standard reports',
      ],
    },
    {
      name: 'Professional',
      subtitle: 'Money and governance',
      price: 798000,
      priceLabel: 'one-time license',
      featured: true,
      items: [
        'Everything in Essential',
        'Commissions and claims',
        'Price approval, quotations',
        'WhatsApp and Telegram',
        'Management dashboards',
      ],
    },
    {
      name: 'Enterprise',
      subtitle: 'Companywide',
      price: 1365000,
      priceLabel: 'one-time license',
      featured: false,
      items: [
        'Everything in Professional',
        'Client portal, e-signature',
        'Payments, partner access',
        'Targets and report builder',
      ],
    },
  ],
  strip:
    'Every package includes full source code handover, deployment, training and 12 months of warranty support.',
  footnote:
    'ETB, including applicable taxes. Indicative until discovery is complete.',
} as const

/** RESOP — subscription pricing (orig slide 9) */
export const subscriptionPricing = {
  title: 'Subscription: managed by Sheva',
  setupFee: 20500,
  packages: [
    {
      name: 'Essential',
      subtitle: 'Selling with control',
      price: 33750,
      priceLabel: 'per month',
      featured: false,
      items: [
        'Essential feature set',
        'Hosting, backups, updates',
        'Sheva-managed support',
      ],
    },
    {
      name: 'Professional',
      subtitle: 'Money and governance',
      price: 45600,
      priceLabel: 'per month',
      featured: true,
      items: [
        'Professional feature set',
        'Hosting, backups, updates',
        'Priority support',
      ],
    },
    {
      name: 'Enterprise',
      subtitle: 'Companywide',
      price: 67200,
      priceLabel: 'per month',
      featured: false,
      items: [
        'Enterprise feature set',
        'Hosting, backups, updates',
        'Account manager',
      ],
    },
  ],
  strip:
    'Hosting, monitoring, upgrades and support are all managed by Sheva. Annual billing saves 10%.',
  footnote:
    'ETB, excluding applicable taxes. Indicative until discovery is complete. Minimum term and notice period set in the agreement.',
} as const

/**
 * RESOP — payment flow (orig slide 10)
 * TODO(content): slide 9 says annual billing saves 10%; this slide shows −20%.
 */
export const paymentFlow = {
  title: 'Flexible payment, full data ownership',
  rows: [
    {
      label: 'One-time payment',
      steps: [
        { label: 'Signing', detail: 'Agreement Signing' },
        { label: 'Go live', detail: 'Pilot testing and training' },
        { label: 'Start', detail: 'Go live and start operation' },
      ],
      caption: 'Optional support and updates',
    },
    {
      label: 'Subscription',
      steps: [
        { label: 'Setup', detail: 'Signing' },
        { label: 'Monthly', detail: 'Or quarterly' },
        { label: '−20%', detail: 'Annual billing' },
      ],
      caption:
        'Cancel with 90 days’ notice and take a full data export.',
    },
  ],
  ownership: {
    title: 'Full data ownership',
    body: 'Your leads, client records, documents, prices and commissions belong to you. They are kept separate from every other customer and can be exported at any time.',
  },
} as const

/** RESOP — 3-year cost chart (orig slide 11) */
export const costGlance = {
  title: 'Three-year cost at a glance',
  chartTitle: 'Total cost over 3 years (ETB thousands)',
  categories: ['Essential', 'Professional', 'Enterprise'] as const,
  series: [
    {
      name: 'One-time (license + support from year 2)',
      key: 'oneTime',
      color: '#17304D',
      values: [514, 1085, 1856],
    },
    {
      name: 'Subscription (setup + 36 months)',
      key: 'subscription',
      color: '#D4A02C',
      values: [620, 1315, 2587],
    },
  ],
  insights: [
    {
      title: 'One-time costs less',
      body: 'when you have the team to host and run the platform yourself.',
      dark: false,
    },
    {
      title: 'Subscription removes IT burden',
      body: 'Hosting, upgrades, monitoring and support stay with Sheva.',
      dark: true,
    },
  ],
  footnote:
    'One-time totals exclude your own hosting and admin costs.',
} as const

/** RESOP — rollout (orig slide 12) */
export const rollout = {
  title: 'Rollout and what each package unlocks',
  stages: [
    {
      timing: 'Weeks 1–4',
      title: 'Discovery',
      body: 'Map how you sell and agree the rules',
      dark: true,
    },
    {
      timing: 'Months 2–5',
      title: '1 · Selling with control',
      body: 'Leads, pipeline, holds and booking',
      dark: false,
    },
    {
      timing: 'Months 6–8',
      title: '2 · Money and governance',
      body: 'Commissions, claims and price approvals',
      dark: false,
    },
    {
      timing: 'Months 9–12',
      title: '3 · Companywide',
      body: 'All teams, portal and e-signature',
      dark: false,
    },
    {
      timing: 'From month 13',
      title: '4 · Improvement',
      body: 'Predictive scoring and forecasting',
      dark: false,
    },
  ],
  packageBars: [
    { name: 'Essential', coverage: 'Stage 1' },
    { name: 'Professional', coverage: 'Stages 1–2' },
    { name: 'Enterprise', coverage: 'Stages 1–3, then improvement' },
  ],
  footnote:
    'Each stage starts with a 2–4 week pilot on one project. Timings are indicative and confirmed after discovery.',
} as const

/** RESOP — add-ons (orig slide 13) */
export const addons = {
  title: 'Other Projects',
  columns: ['Add-on', 'One-time modality', 'Subscription modality'] as const,
  rows: [
    ['Construction Management', 'Quoted', 'Quoted'],
    ['Property Management', 'Quoted', 'Quoted'],
    ['Additional project onboarding', 'Quoted', 'Quoted'],
    ['Extra training on Digital Literacy', 'Quoted', 'Quoted'],
    ['Annual support and updates', 'Quoted', 'Included'],
    ['Custom integrations (accounting, ERP)', 'Quoted', 'Quoted'],
  ],
  footnote:
    'WhatsApp Business and SMS message fees are billed at cost. ETB, excluding applicable taxes.',
} as const

/** RESOP — next steps (orig slide 14) */
export const nextSteps = {
  title: 'Next steps',
  steps: [
    {
      number: 1,
      title: 'Discovery workshop',
      body: 'We map your sales process, commission and approval rules.',
    },
    {
      number: 2,
      title: 'Choose modality and package',
      body: 'One-time or subscription, Essential, Professional or Enterprise.',
    },
    {
      number: 3,
      title: 'Sign and start the pilot',
      body: 'Pilot on one project, then go or no-go before wider rollout.',
    },
  ],
  contactLine: 'Digital Solutions & Technology | Addis Ababa, Ethiopia',
  footnote: 'Pricing valid for 30 days from December 7, 2026.',
} as const

export function formatEtb(amount: number): string {
  return `ETB ${amount.toLocaleString('en-US')}`
}

/**
 * Slide registry — About/services + full original 14-slide RESOP proposal.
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
    title: 'Media & Production',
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
  {
    id: 'benefits',
    number: 8,
    title: 'What you get with Sheva',
    notes: '',
  },
  {
    id: 'modalities',
    number: 9,
    title: 'Two ways to own and run it',
    notes: '',
  },
  {
    id: 'packages',
    number: 10,
    title: 'Three packages, in both modalities',
    notes: '',
  },
  {
    id: 'includes',
    number: 11,
    title: 'What each package includes',
    notes: '',
  },
  {
    id: 'oneTime',
    number: 12,
    title: 'One-time payment: full handover',
    notes: '',
  },
  {
    id: 'subscription',
    number: 13,
    title: 'Subscription: managed by Sheva',
    notes: '',
  },
  {
    id: 'payment',
    number: 14,
    title: 'Flexible payment, full data ownership',
    notes: '',
  },
  {
    id: 'cost',
    number: 15,
    title: 'Three-year cost at a glance',
    notes: '',
  },
  {
    id: 'rollout',
    number: 16,
    title: 'Rollout and what each package unlocks',
    notes: '',
  },
  {
    id: 'addons',
    number: 17,
    title: 'Other Projects',
    notes: '',
  },
  {
    id: 'nextSteps',
    number: 18,
    title: 'Next steps',
    dark: true,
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
