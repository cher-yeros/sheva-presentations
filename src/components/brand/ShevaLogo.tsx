type ShevaLogoVariant = 'blue' | 'white' | 'color'

interface ShevaLogoProps {
  variant?: ShevaLogoVariant
  className?: string
  size?: number
  alt?: string
}

const SRC: Record<ShevaLogoVariant, string> = {
  blue: '/brand/sheva-logo-blue.png',
  white: '/brand/sheva-logo-white.png',
  color: '/brand/sheva-logo.png',
}

export function ShevaLogo({
  variant = 'blue',
  className = '',
  size = 48,
  alt = 'Sheva',
}: ShevaLogoProps) {
  return (
    <img
      src={SRC[variant]}
      alt={alt}
      width={size}
      height={size}
      className={`shrink-0 object-contain ${className}`}
      draggable={false}
    />
  )
}
