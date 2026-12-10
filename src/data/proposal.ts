export type SlideId =
  | "title"
  | "about"
  | "services"
  | "partners"
  | "platform"
  | "coverage"
  | "benefits"
  | "modalities"
  | "packages"
  | "oneTime"
  | "subscription"
  | "payment"
  | "cost"
  | "addons"
  | "nextSteps";

export interface SlideMeta {
  id: SlideId;
  number: number;
  title: string;
  notes?: string;
  dark?: boolean;
}

/**
 * Contact / company copy — sourced from
 * Sheva Digitals Company Profile (AfroCash Branded).
 */
export const company = {
  name: "SHEVA TECHNOLOGIES",
  brand: "Sheva Digitals",
  email: "info@shevadigitals.com",
  phone: "+251 98 551 9439",
  phoneTel: "+251985519439",
  website: "shevadigitals.com",
  websiteUrl: "https://shevadigitals.com",
  tagline: "From Idea to Impact.",
  location: "Addis Ababa, Ethiopia",
  offeringLine:
    "Digital Marketing, Advertising, Media Production & Technology Solutions",
  mission:
    "Effective digital growth requires the right combination of creativity, strategy, technology, and execution.",
  summary:
    "Sheva Digitals is a full-service digital marketing and creative solutions agency delivering end-to-end growth, advertising, media, and technology solutions for brands, businesses, and institutions.",
  summaryExtra:
    "We combine strategic marketing, creative production, advertising, and software development to help organizations strengthen their brands, expand their digital presence, improve customer engagement, and advance their digital operations.",
} as const;

/** Proposal recipient — shown on the cover */
export const client = {
  name: "DMC Real Estate",
  shortName: "DMC",
  logoSrc: "/brand/dmc-logo.png",
  presentedLabel: "Presented to",
} as const;

/** Public deck URL used for QR / phone viewing */
export const shareBaseUrl = "https://sheva-presentations.vercel.app";

export function shareUrlForSlide(slideNumber: number): string {
  return `${shareBaseUrl}/#/${slideNumber}`;
}

export const coverMeta = [
  { label: "Document", value: "Proposal and pricing" },
  { label: "Developed by", value: "Sheva Technologies" },
  { label: "Author", value: "Yerosen Diriba" },
  { label: "Date", value: "December 7, 2026" },
] as const;

export const footerLine = `${company.name} · ${company.email} · ${company.phone} · ${company.website}`;

export const aboutSheva = {
  eyebrow: "Who we are",
  title: "About Sheva",
  lead: "Full-service digital marketing and creative solutions — strategy, production, advertising, and technology under one roof.",
  stats: [
    { value: "6", label: "Service pillars" },
    { value: "4", label: "Connected disciplines" },
    { value: "1", label: "Partner for growth" },
  ],
  /** Interconnected service areas */
  pillars: [
    {
      title: "Marketing and Advertising",
      body: "Strategy, campaigns, reach, and measurable performance.",
    },
    {
      title: "Creative & production",
      body: "Visual, audio, and digital content — concept to delivery.",
    },
    {
      title: "Event organizing",
      body: "Brand experiences, launches, and on-ground activation.",
    },
    {
      title: "Technology",
      body: "Platforms and systems that run operations.",
    },
  ],
  commitment:
    "Professional delivery, transparent partnership, and solutions that grow with your business.",
  values: [
    "Creativity",
    "Strategy",
    "Technology",
    "Execution",
    "Transparency",
    "Innovation",
  ],
} as const;

/** Merged Digital Marketing + Media Production + Content Creation */
export const services = {
  eyebrow: "Services",
  title: "Marketing, production & content",
  lead: "Three capabilities. One partner.",
  pillars: [
    {
      title: "Digital Marketing",
      items: [
        "Marketing strategy",
        "Social media management",
        "Paid ads & media buying",
        "Brand presence",
      ],
    },
    {
      title: "Media & Production",
      items: [
        "Corporate & commercial film",
        "Product photography",
        "Motion graphics",
        "Podcast & studio",
      ],
    },
    {
      title: "Content & Branding",
      items: [
        "Brand identity",
        "Marketing materials",
        "Customer education",
        "Corporate communication",
      ],
    },
  ],
  strip: "Strategy → Production → Marketing → Technology",
} as const;

/** Partners featured on shevadigitals.com + additional collaborators */
export const partners = {
  eyebrow: "Trusted brands",
  title: "Our partners",
  lead: "Brands and organizations that grow with Sheva.",
  items: [
    {
      name: "Kingdom Real Estate",
      logoSrc: "/brand/partners/kingdom-real-estate.png",
    },
    { name: "Ghion Homes", logoSrc: "/brand/partners/ghion-homes.png" },
    { name: "GEM Properties", logoSrc: "/brand/partners/gem-properties.webp" },
    {
      name: "Africa Holding Group",
      logoSrc: "/brand/partners/africa-holding-group.png",
    },
    { name: "Royal Foam", logoSrc: "/brand/partners/royal-foam.png" },
    { name: "Royal Furniture", logoSrc: "/brand/partners/royal-furniture.png" },
    { name: "Eyomer Hotel", logoSrc: "/brand/partners/eyomer-hotel.png" },
    { name: "Meraki", logoSrc: "/brand/partners/meraki.png" },
    { name: "Yoyo Socks", logoSrc: "/brand/partners/yoyo-socks.png" },
    { name: "BGI Ethiopia", logoSrc: "/brand/partners/bgi-ethiopia.webp" },
    {
      name: "General Wingate",
      logoSrc: "/brand/partners/general-wingate.png",
    },
    {
      name: "Spark AH Trading",
      logoSrc: "/brand/partners/spark-ah-trading.png",
    },
  ],
} as const;

/** RESOP section opener */
export const platform = {
  eyebrow: "RESOP",
  title: "Real Estate Sales Operation Platform",
  definition:
    "A sales operations platform that unifies lead management, unit inventory, bookings, and commissions for real estate teams.",
  lead: "One system for the whole sales team — from first contact to payout.",
  principles: [
    {
      title: "One lead, one owner",
      body: "Every lead recorded once, followed by one accountable agent.",
    },
    {
      title: "Stock never sold twice",
      body: "A held or booked unit is instantly unavailable to everyone else.",
    },
    {
      title: "Price and pay need approval",
      body: "Every change logged — who asked, who approved, and why.",
    },
  ],
} as const;

/** What the platform covers — value-led selling points */
export const coverage = {
  title: "What the platform covers",
  lead: "Every module is built to protect revenue, speed the sale, and give your team clearer decisions.",
  items: [
    {
      title: "Leads and follow-up",
      body: "Every prospect has one owner, with reminders and scoring — so fewer leads slip away and buyers get followed up on time.",
    },
    {
      title: "Units and booking",
      body: "Live inventory with instant holds and bookings — your team sells with confidence and never double-sells a unit.",
    },
    {
      title: "Price control",
      body: "Price changes only move with approval and a full trail — margins stay protected and exceptions stay accountable.",
    },
    {
      title: "Commissions and claims",
      body: "Clear schemes, statements, and claims — agents trust the payout, and finance sees exactly what was earned.",
    },
    {
      title: "Data-driven campaigns",
      body: "Lead and follow-up insight shows buyer needs and intent — so marketing and sales target the right offers, not guesswork.",
    },
    {
      title: "Live management views",
      body: "Dashboards from agent to leadership — spot bottlenecks early, coach performance, and act on real-time numbers.",
    },
  ],
} as const;

/** RESOP — benefits (orig slide 4) */
export const benefits = {
  title: "What you get with Sheva",
  items: [
    {
      title: "Comprehensive reports",
      body: "Sales, stock, commission and source reports",
    },
    {
      title: "Real-time data updates",
      body: "Dashboards kept within minutes of real time",
    },
    {
      title: "Flexible payment",
      body: "One-time or subscription, paid in stages",
    },
    {
      title: "Full data ownership",
      body: "Your records, exportable at any time",
    },
    {
      title: "Client portal",
      body: "Buyers see bookings, payments and documents",
    },
  ],
  availableOn: ["Web", "Android app", "iOS app"],
  footnote:
    "Client portal is part of Enterprise and an add-on for Professional.",
} as const;

/** RESOP — modalities (orig slide 5) */
export const modalities = {
  title: "Two ways to own and run it",
  items: [
    {
      label: "Modality 1",
      title: "One-time payment",
      subtitle: "Full handover, full management",
      bullets: [
        "You own and run the platform in-house",
        "Source code, deployment, and training included",
        "Pay once — optional annual support",
        "Best with your own IT team",
      ],
      dark: false,
    },
    {
      label: "Modality 2",
      title: "Subscription",
      subtitle: "Managed by Sheva",
      bullets: [
        "Sheva hosts, updates, and supports",
        "Low setup fee, predictable monthly cost",
        "Add users and projects as you grow",
        "Best when you want to focus on selling",
      ],
      dark: true,
    },
  ],
} as const;

/** RESOP — comparison matrix (orig slide 6) */
export const packagesMatrix = {
  title: "Three packages, in both modalities",
  columns: ["Essential", "Professional", "Enterprise"] as const,
  highlightColumn: 1,
  rows: [
    {
      feature: "Leads, pipeline, holds & booking",
      values: ["✓", "✓", "✓"],
    },
    {
      feature: "Supervisor dashboards & reports",
      values: ["✓", "✓", "✓"],
    },
    {
      feature: "Commissions, statements & claims",
      values: ["✓", "✓", "✓"],
    },
    {
      feature: "Price approval & quotations",
      values: ["✓", "✓", "✓"],
    },
    {
      feature: "Materials, WhatsApp & Telegram",
      values: ["—", "✓", "✓"],
    },
    {
      feature: "Management dashboards",
      values: ["✓", "✓", "✓"],
    },
    {
      feature: "Report builder",
      values: ["—", "—", "✓"],
    },
    {
      feature: "Documents & e-signature",
      values: ["—", "—", "✓"],
    },
    {
      feature: "Client portal",
      values: ["—", "Add-on", "✓"],
    },
    {
      feature: "Payments & partner access",
      values: ["—", "—", "✓"],
    },
    {
      feature: "Targets & leaderboards",
      values: ["—", "—", "✓"],
    },
  ],
} as const;

/** Merged package includes + one-time pricing */
export const oneTimePricing = {
  eyebrow: "One-time modality",
  title: "Packages & one-time pricing",
  lead: "What each package includes — with full handover pricing.",
  packages: [
    {
      name: "Essential",
      subtitle: "Selling with control",
      price: 378000,
      priceLabel: "one-time license",
      featured: false,
      items: [
        "Lead entry, source tracking",
        "Follow-ups and pipeline",
        "Unit holds and booking",
        "Management dashboards",
      ],
    },
    {
      name: "Professional",
      subtitle: "Everything in Essential, plus",
      price: 798000,
      priceLabel: "one-time license",
      featured: true,
      items: [
        "Commissions and claims",
        "Price approval & quotations",
        "Materials, WhatsApp, Telegram",
        "Standard & management reports",
      ],
    },
    {
      name: "Enterprise",
      subtitle: "Everything in Professional, plus",
      price: 1365000,
      priceLabel: "one-time license",
      featured: false,
      items: [
        "Documents & e-signature",
        "Client portal",
        "Payments & partner access",
        "Targets & report builder",
      ],
    },
  ],
  strip:
    "Source code, deployment, training, and 12 months warranty · real-time data · web, Android, iOS",
  footnote: "ETB, incl. taxes. Indicative until discovery.",
} as const;

/** RESOP — subscription pricing (orig slide 9) */
export const subscriptionPricing = {
  title: "Subscription: managed by Sheva",
  setupFee: 20500,
  packages: [
    {
      name: "Essential",
      subtitle: "Selling with control",
      price: 33750,
      priceLabel: "per month",
      featured: false,
      items: [
        "Essential feature set",
        "Hosting, backups, updates",
        "Sheva-managed support",
      ],
    },
    {
      name: "Professional",
      subtitle: "Money and governance",
      price: 45600,
      priceLabel: "per month",
      featured: true,
      items: [
        "Professional feature set",
        "Hosting, backups, updates",
        "Priority support",
      ],
    },
    {
      name: "Enterprise",
      subtitle: "Companywide",
      price: 67200,
      priceLabel: "per month",
      featured: false,
      items: [
        "Enterprise feature set",
        "Hosting, backups, updates",
        "Account manager",
      ],
    },
  ],
  strip:
    "Hosting, upgrades, and support managed by Sheva. Annual billing −10%.",
  footnote: "ETB, excl. taxes. Indicative until discovery.",
} as const;

/**
 * RESOP — payment flow (orig slide 10)
 * TODO(content): slide 9 says annual billing saves 10%; this slide shows −20%.
 */
export const paymentFlow = {
  title: "Flexible payment, full data ownership",
  rows: [
    {
      label: "One-time payment",
      steps: [
        { label: "Signing", detail: "Agreement Signing" },
        { label: "Go live", detail: "Pilot testing and training" },
        { label: "Start", detail: "Go live and start operation" },
      ],
      caption: "Optional support and updates",
    },
    {
      label: "Subscription",
      steps: [
        { label: "Setup", detail: "Signing" },
        { label: "Monthly", detail: "Or quarterly" },
        { label: "−20%", detail: "Annual billing" },
      ],
      caption: "Cancel with 90 days’ notice and take a full data export.",
    },
  ],
  ownership: {
    title: "Full data ownership",
    body: "Your leads, records, prices, and commissions stay yours — separate, exportable anytime.",
  },
} as const;

/** RESOP — 3-year cost chart (orig slide 11) */
export const costGlance = {
  title: "Three-year cost at a glance",
  chartTitle: "Total cost over 3 years (ETB thousands)",
  categories: ["Essential", "Professional", "Enterprise"] as const,
  series: [
    {
      name: "One-time (license + support from year 2)",
      key: "oneTime",
      color: "#17304D",
      values: [514, 1085, 1856],
    },
    {
      name: "Subscription (setup + 36 months)",
      key: "subscription",
      color: "#D4A02C",
      values: [620, 1315, 2587],
    },
  ],
  insights: [
    {
      title: "One-time costs less",
      body: "When you can host and run the platform yourself.",
      dark: false,
    },
    {
      title: "Subscription removes IT burden",
      body: "Hosting, upgrades, and support stay with Sheva.",
      dark: true,
    },
  ],
  footnote: "One-time totals exclude your own hosting costs.",
} as const;

/** RESOP — add-ons (orig slide 13) */
export const addons = {
  title: "Other Projects",
  columns: ["Add-on", "One-time", "Subscription"] as const,
  rows: [
    ["Construction Management", "Quoted", "Quoted"],
    ["Property Management", "Quoted", "Quoted"],
    ["Extra project onboarding", "Quoted", "Quoted"],
    ["Digital literacy training", "Quoted", "Quoted"],
    ["Annual support & updates", "Quoted", "Included"],
    ["Custom integrations (ERP)", "Quoted", "Quoted"],
  ],
  footnote: "WhatsApp & SMS billed at cost. ETB, excl. taxes.",
} as const;

/** RESOP — next steps (orig slide 14) */
export const nextSteps = {
  title: "Next steps",
  steps: [
    {
      number: 1,
      title: "Discovery workshop",
      body: "Map your sales process, commissions, and approvals.",
    },
    {
      number: 2,
      title: "Choose modality & package",
      body: "One-time or subscription · Essential, Professional, or Enterprise.",
    },
    {
      number: 3,
      title: "Sign and start the pilot",
      body: "Pilot on one project, then go or no-go.",
    },
  ],
  contactLine: "Digital Solutions & Technology · Addis Ababa",
  footnote: "Pricing valid 30 days from December 7, 2026.",
} as const;

export function formatEtb(amount: number): string {
  return `ETB ${amount.toLocaleString("en-US")}`;
}

/**
 * Slide registry — About/services + full original 14-slide RESOP proposal.
 */
export const slides: SlideMeta[] = [
  {
    id: "title",
    number: 1,
    title: "Real Estate Sales Operation Platform (RESOP)",
    dark: true,
    notes: "Open with brand and proposal framing.",
  },
  {
    id: "about",
    number: 2,
    title: "About Sheva",
    notes: "Company introduction before services and RESOP.",
  },
  {
    id: "services",
    number: 3,
    title: "Marketing, production & content",
    notes: "",
  },
  {
    id: "partners",
    number: 4,
    title: "Our partners",
    notes: "",
  },
  {
    id: "platform",
    number: 5,
    title: "Real Estate Sales Operation Platform",
    notes: "",
  },
  {
    id: "coverage",
    number: 6,
    title: "What the platform covers",
    notes: "",
  },
  {
    id: "benefits",
    number: 7,
    title: "What you get with Sheva",
    notes: "",
  },
  {
    id: "modalities",
    number: 8,
    title: "Two ways to own and run it",
    notes: "",
  },
  {
    id: "packages",
    number: 9,
    title: "Three packages, in both modalities",
    notes: "",
  },
  {
    id: "oneTime",
    number: 10,
    title: "Packages & one-time pricing",
    notes: "",
  },
  {
    id: "subscription",
    number: 11,
    title: "Subscription: managed by Sheva",
    notes: "",
  },
  {
    id: "payment",
    number: 12,
    title: "Flexible payment, full data ownership",
    notes: "",
  },
  {
    id: "cost",
    number: 13,
    title: "Three-year cost at a glance",
    notes: "",
  },
  {
    id: "addons",
    number: 14,
    title: "Other Projects",
    notes: "",
  },
  {
    id: "nextSteps",
    number: 15,
    title: "Next steps",
    dark: true,
    notes: "",
  },
];

export const TOTAL_SLIDES = slides.length;

export function getSlide(index: number): SlideMeta {
  return slides[Math.max(0, Math.min(index, slides.length - 1))]!;
}

export function formatSlideNumber(n: number, total = TOTAL_SLIDES): string {
  return `${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}
