import type { ReactNode } from 'react'
import { company, formatSlideNumber, TOTAL_SLIDES } from '../data/proposal'

interface SlideFrameProps {
  children: ReactNode
  slideNumber: number
  title?: string
  dark?: boolean
  showFooter?: boolean
  className?: string
}

export function SlideFrame({
  children,
  slideNumber,
  title,
  dark = false,
  showFooter = slideNumber > 1,
  className = '',
}: SlideFrameProps) {
  return (
    <section
      className={`relative flex h-full w-full flex-col overflow-hidden ${
        dark ? 'bg-navy text-white' : 'bg-white text-navy'
      } ${className}`}
      aria-label={title ? `Slide ${slideNumber}: ${title}` : `Slide ${slideNumber}`}
    >
      <div className="relative z-10 flex min-h-0 flex-1 flex-col px-24 pb-16 pt-16">
        {children}
      </div>

      {showFooter && (
        <footer
          className={`absolute inset-x-0 bottom-0 z-20 flex items-center justify-between px-24 pb-7 text-sm ${
            dark ? 'text-white/50' : 'text-muted'
          }`}
        >
          <p className="truncate">
            {company.name} · {company.email} · {company.phone} · {company.website}
          </p>
          <p className="shrink-0 tabular-nums font-medium">
            {formatSlideNumber(slideNumber, TOTAL_SLIDES)}
          </p>
        </footer>
      )}
    </section>
  )
}
