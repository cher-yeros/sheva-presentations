import type { IconType } from 'react-icons'
import type { ReactNode } from 'react'

interface IconCircleProps {
  icon?: IconType
  children?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizes = {
  sm: 'h-12 w-12 text-xl',
  md: 'h-16 w-16 text-2xl',
  lg: 'h-20 w-20 text-3xl',
} as const

export function IconCircle({
  icon: Icon,
  children,
  size = 'md',
  className = '',
}: IconCircleProps) {
  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gold-soft text-navy ${sizes[size]} ${className}`}
      aria-hidden={Icon || children ? true : undefined}
    >
      {Icon ? <Icon /> : children}
    </div>
  )
}
