import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Badge.module.css'

export type BadgeVariant =
  | 'default'
  | 'solid'
  | 'outline'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode
  variant?: BadgeVariant
}

export function Badge({
  children,
  variant = 'default',
  className = '',
  ...rest
}: BadgeProps) {
  return (
    <span
      className={[styles.badge, styles[`variant-${variant}`], className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </span>
  )
}
