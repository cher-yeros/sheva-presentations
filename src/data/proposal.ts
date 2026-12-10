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
  | "includes"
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
    { value: "5", label: "Connected disciplines" },
    { value: "1", label: "Partner for growth" },
  ],
  /** Interconnected service areas */
  pillars: [
    {
      title: "Marketing Strategy",
      body: "Objectives, audiences, and digital opportunities.",
    },
    {
      title: "Creative & production",
      body: "Visual, audio, and digital content — concept to delivery.",
    },
    {
      title: "Marketing & advertising",
      body: "Campaigns, reach, and measurable performance.",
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
    { name: "Royal Foam", logoSrc: "/brand/partners/royal-foam.png" },
    { name: "Royal Furniture", logoSrc: "/brand/partners/royal-furniture.png" },
    { name: "Eyomer Hotel", logoSrc: "/brand/partners/eyomer-hotel.png" },
    {
      name: "Kingdom Real Estate",
      logoSrc: "/brand/partners/kingdom-real-estate.png",
    },
    { name: "Meraki", logoSrc: "/brand/partners/meraki.png" },
    { name: "Emyona Signage", logoSrc: "/brand/partners/emyona-signage.png" },
    { name: "Yoyo Socks", logoSrc: "/brand/partners/yoyo-socks.png" },
    { name: "Ghion Homes", logoSrc: "/brand/partners/ghion-homes.png" },
    { name: "BGI Ethiopia", logoSrc: "/brand/partners/bgi-ethiopia.webp" },
    {
      name: "General Wingate",
      logoSrc: "/brand/partners/general-wingate.png",
    },
    {
      name: "Spark AH Trading",
      logoSrc: "/brand/partners/spark-ah-trading.png",
    },
    {
      name: "Africa Holding Group",
      logoSrc: "/brand/partners/africa-holding-group.png",
    },
  ],
} as const;

/** RESOP section opener */
export const platform = {
  eyebrow: "RESOP",
  title: "Real Estate Sales Operation Platform",
  lead: "One platform for leads, stock, and commissions — built for the whole sales team.",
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
      feature: "Management dashboards & builder",
      values: ["—", "Dashboards", "Dashboards + builder"],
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

/** RESOP — package includes (orig slide 7) */
export const packageIncludes = {
  title: "What each package includes",
  packages: [
    {
      name: "Essential",
      subtitle: "Selling with control",
      items: [
        "Lead entry, source tracking",
        "Assignment, duplicate control",
        "Follow-ups and Today screen",
        "Pipeline and site visits",
        "Unit holds and booking",
        "Dashboards, standard reports",
      ],
    },
    {
      name: "Professional",
      subtitle: "Everything in Essential, plus",
      items: [
        "Commissions and claims",
        "Price approval, quotations",
        "Material library",
        "WhatsApp and Telegram alerts",
        "Management dashboards",
      ],
    },
    {
      name: "Enterprise",
      subtitle: "Everything in Professional, plus",
      items: [
        "Documents, e-signature",
        "Client portal",
        "Payment tracking",
        "Partner and broker access",
        "Targets and report builder",
      ],
    },
  ],
  strip: "All packages: real-time data · full ownership · web, Android, iOS",
} as const;

/** RESOP — one-time pricing (orig slide 8) */
export const oneTimePricing = {
  title: "One-time payment: full handover",
  packages: [
    {
      name: "Essential",
      subtitle: "Selling with control",
      price: 378000,
      priceLabel: "one-time license",
      featured: false,
      items: [
        "Leads, pipeline, follow-up",
        "Unit holds and booking",
        "Supervisor dashboards",
        "Standard reports",
      ],
    },
    {
      name: "Professional",
      subtitle: "Money and governance",
      price: 798000,
      priceLabel: "one-time license",
      featured: true,
      items: [
        "Everything in Essential",
        "Commissions and claims",
        "Price approval, quotations",
        "WhatsApp and Telegram",
        "Management dashboards",
      ],
    },
    {
      name: "Enterprise",
      subtitle: "Companywide",
      price: 1365000,
      priceLabel: "one-time license",
      featured: false,
      items: [
        "Everything in Professional",
        "Client portal, e-signature",
        "Payments, partner access",
        "Targets and report builder",
      ],
    },
  ],
  strip: "Includes source code, deployment, training, and 12 months warranty.",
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
    id: "includes",
    number: 10,
    title: "What each package includes",
    notes: "",
  },
  {
    id: "oneTime",
    number: 11,
    title: "One-time payment: full handover",
    notes: "",
  },
  {
    id: "subscription",
    number: 12,
    title: "Subscription: managed by Sheva",
    notes: "",
  },
  {
    id: "payment",
    number: 13,
    title: "Flexible payment, full data ownership",
    notes: "",
  },
  {
    id: "cost",
    number: 14,
    title: "Three-year cost at a glance",
    notes: "",
  },
  {
    id: "addons",
    number: 15,
    title: "Other Projects",
    notes: "",
  },
  {
    id: "nextSteps",
    number: 16,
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
