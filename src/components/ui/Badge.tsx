import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  className?: string
}

export function Badge({ children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-gold px-4 py-1.5 text-sm font-semibold uppercase tracking-eyebrow text-navy ${className}`}
    >
      {children}
    </span>
  )
}
