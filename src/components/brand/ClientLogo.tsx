interface ClientLogoProps {
  className?: string
  height?: number
}

export function ClientLogo({ className = '', height = 72 }: ClientLogoProps) {
  return (
    <img
      src="/brand/dmc-logo.png"
      alt="DMC Real Estate"
      style={{ height }}
      className={`w-auto object-contain object-left ${className}`}
      draggable={false}
    />
  )
}
