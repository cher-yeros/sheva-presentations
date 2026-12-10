import type { ReactNode } from 'react'

interface StatCardProps {
  value: ReactNode
  label: string
  variant?: 'dark' | 'light'
  className?: string
}

export function StatCard({
  value,
  label,
  variant = 'light',
  className = '',
}: StatCardProps) {
  const dark = variant === 'dark'
  return (
    <div
      className={`rounded-card border border-border p-8 shadow-card ${
        dark ? 'bg-navy text-white' : 'bg-panel text-navy'
      } ${className}`}
    >
      <div
        className={`text-5xl font-bold tabular-nums ${dark ? 'text-gold' : 'text-navy'}`}
      >
        {value}
      </div>
      <div className="mt-3 text-eyebrow font-medium uppercase tracking-eyebrow text-muted">
        {label}
      </div>
    </div>
  )
}
