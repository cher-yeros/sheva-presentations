import type { ReactNode } from 'react'

interface StripProps {
  children: ReactNode
  className?: string
}

export function Strip({ children, className = '' }: StripProps) {
  return (
    <div
      className={`rounded-card border border-border bg-panel px-8 py-5 text-center text-lg font-medium text-navy shadow-card ${className}`}
    >
      {children}
    </div>
  )
}
