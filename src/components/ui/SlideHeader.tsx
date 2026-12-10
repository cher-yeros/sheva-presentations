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
        <p className="text-eyebrow font-semibold uppercase tracking-eyebrow text-gold">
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
      <div className="mt-3 h-[3px] w-14 bg-gold" aria-hidden />
      {subtitle && (
        <p
          className={`mt-4 max-w-[1100px] text-body font-medium leading-snug ${
            dark ? 'text-white/75' : 'text-slate'
          }`}
        >
          {subtitle}
        </p>
      )}
    </header>
  )
}
