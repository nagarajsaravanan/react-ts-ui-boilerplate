import type { HTMLAttributes } from 'react'
import styles from './Divider.module.css'

export type DividerOrientation = 'horizontal' | 'vertical'
export type DividerSpacing = 'none' | 'sm' | 'md' | 'lg'

export interface DividerProps extends HTMLAttributes<HTMLHRElement | HTMLDivElement> {
  orientation?: DividerOrientation
  spacing?: DividerSpacing
  strong?: boolean
  label?: string
}

export function Divider({
  orientation = 'horizontal',
  spacing = 'md',
  strong = false,
  label,
  className = '',
  ...rest
}: DividerProps) {
  if (label && orientation === 'horizontal') {
    return (
      <div
        role="separator"
        className={[styles.withLabel, styles[`spacing-${spacing}`], className]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        <span>{label}</span>
      </div>
    )
  }

  const classes = [
    styles.divider,
    styles[orientation],
    styles[`spacing-${spacing}`],
    strong ? styles.strong : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <hr aria-orientation={orientation} className={classes} {...rest} />
}
