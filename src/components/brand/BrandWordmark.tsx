import { ShevaLogo } from './ShevaLogo'

interface BrandWordmarkProps {
  tone?: 'light' | 'dark'
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showTagline?: boolean
}

const sizes = {
  sm: { logo: 28, text: 'text-sm', gap: 'gap-2.5' },
  md: { logo: 40, text: 'text-base', gap: 'gap-3' },
  lg: { logo: 56, text: 'text-lg', gap: 'gap-4' },
} as const

export function BrandWordmark({
  tone = 'dark',
  className = '',
  size = 'md',
  showTagline = false,
}: BrandWordmarkProps) {
  const s = sizes[size]
  const light = tone === 'light'

  return (
    <div className={`flex items-center ${s.gap} ${className}`}>
      <ShevaLogo variant={light ? 'white' : 'blue'} size={s.logo} />
      <div className="min-w-0">
        <p
          className={`font-semibold uppercase tracking-[0.18em] ${s.text} ${
            light ? 'text-white' : 'text-navy'
          }`}
        >
          Sheva Technologies
        </p>
        {showTagline && (
          <p
            className={`mt-0.5 text-xs italic ${
              light ? 'text-white/60' : 'text-slate'
            }`}
          >
            From Idea to Impact.
          </p>
        )}
      </div>
    </div>
  )
}
