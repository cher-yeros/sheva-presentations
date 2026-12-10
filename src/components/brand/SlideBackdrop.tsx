interface SlideBackdropProps {
  variant?: 'navy' | 'light'
}

/**
 * Subtle slide atmosphere — restrained so slides read like PowerPoint,
 * not a marketing landing page.
 */
export function SlideBackdrop({ variant = 'light' }: SlideBackdropProps) {
  if (variant === 'navy') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-0 bg-[#12263F]" />
        {/* Soft right vignette */}
        <div className="absolute inset-y-0 right-0 w-[42%] bg-gradient-to-l from-black/25 to-transparent" />
        {/* Thin gold edge accent */}
        <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gold" />
        <img
          src="/brand/sheva-logo-white.png"
          alt=""
          className="absolute -bottom-24 -right-16 h-[480px] w-[480px] object-contain opacity-[0.06]"
          draggable={false}
        />
      </div>
    )
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-white" />
      {/* Top accent bar — classic deck chrome */}
      <div className="absolute inset-x-0 top-0 h-1.5 bg-navy" />
      <div className="absolute left-0 top-0 h-1.5 w-40 bg-gold" />
      {/* Quiet watermark */}
      <img
        src="/brand/sheva-logo-blue.png"
        alt=""
        className="absolute -bottom-20 -right-14 h-[380px] w-[380px] object-contain opacity-[0.035]"
        draggable={false}
      />
    </div>
  )
}
