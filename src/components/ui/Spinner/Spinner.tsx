import type { HTMLAttributes } from 'react'
import styles from './Spinner.module.css'

export type SpinnerSize = 'sm' | 'md' | 'lg'

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: SpinnerSize
  label?: string
}

export function Spinner({
  size = 'md',
  label = 'Loading',
  className = '',
  ...rest
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={[styles.spinner, styles[`size-${size}`], className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    />
  )
}
