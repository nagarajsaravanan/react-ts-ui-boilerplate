import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Container.module.css'

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  size?: ContainerSize
  noPadding?: boolean
}

const SIZE_CLASS_MAP: Record<ContainerSize, string> = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
  xl: styles.xl,
  '2xl': styles.twoXl,
  full: styles.full,
}

export function Container({
  children,
  size = 'xl',
  noPadding = false,
  className = '',
  ...rest
}: ContainerProps) {
  const classes = [
    styles.container,
    SIZE_CLASS_MAP[size],
    noPadding ? styles.noPadding : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  )
}
