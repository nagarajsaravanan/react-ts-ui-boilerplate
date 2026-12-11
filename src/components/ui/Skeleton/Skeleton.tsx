import type { CSSProperties, HTMLAttributes } from 'react'
import styles from './Skeleton.module.css'

export type SkeletonVariant = 'text' | 'circle' | 'rect'

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: SkeletonVariant
  width?: string | number
  height?: string | number
}

export function Skeleton({
  variant = 'text',
  width,
  height,
  className = '',
  style,
  ...rest
}: SkeletonProps) {
  const inlineStyle: CSSProperties = {
    ...style,
    ...(width !== undefined ? { width } : {}),
    ...(height !== undefined ? { height } : {}),
  }

  return (
    <span
      aria-hidden="true"
      className={[styles.skeleton, styles[variant], className]
        .filter(Boolean)
        .join(' ')}
      style={inlineStyle}
      {...rest}
    />
  )
}
