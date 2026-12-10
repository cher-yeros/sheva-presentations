export type SlideId =
  | 'title'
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

/** Contact / footer constants used across the deck */
export const company = {
  name: 'SHEVA TECHNOLOGIES',
  email: 'info@shevadigitals.com',
  phone: '+251 98 551 9439',
  phoneTel: '+251985519439',
  website: 'shevadigitals.com',
  websiteUrl: 'https://shevadigitals.com',
  tagline: 'From Idea to Impact.',
  location: 'Digital Solutions & Technology | Addis Ababa, Ethiopia',
} as const

export const footerLine = `${company.name} · ${company.email} · ${company.phone} · ${company.website}`

/**
 * Slide registry — full copy lands in step 2.
 * Step 1 ships three placeholders so the deck engine can be verified.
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
    id: 'platform',
    number: 2,
    title: 'One platform for the whole sales team',
    notes: '',
  },
  {
    id: 'coverage',
    number: 3,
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
