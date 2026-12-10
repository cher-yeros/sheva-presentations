interface SlideHeaderProps {
  eyebrow?: string
  title: string
  subtitle?: string
  dark?: boolean
}

/** Consistent PPT-style title block used on content slides */
export function SlideHeader({
  eyebrow,
  title,
  subtitle,
  dark = false,
}: SlideHeaderProps) {
  return (
    <header className="shrink-0">
      {eyebrow && (
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-bold leading-[1.12] tracking-tight text-slide-title ${
          eyebrow ? 'mt-2' : ''
        } ${dark ? 'text-white' : 'text-navy'}`}
      >
        {title}
      </h2>
      <div className="mt-4 h-[3px] w-14 bg-gold" aria-hidden />
      {subtitle && (
        <p
          className={`mt-5 max-w-[1200px] text-body leading-snug ${
            dark ? 'text-white/75' : 'text-slate'
          }`}
        >
          {subtitle}
        </p>
      )}
    </header>
  )
}
