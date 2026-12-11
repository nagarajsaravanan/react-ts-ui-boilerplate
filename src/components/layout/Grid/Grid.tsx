import type { CSSProperties, HTMLAttributes, ReactNode } from 'react'
import styles from './Grid.module.css'

export type GridColumns = 1 | 2 | 3 | 4 | 'auto'
export type GridGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  columns?: GridColumns
  gap?: GridGap
  minItemWidth?: string
}

export function Grid({
  children,
  columns = 3,
  gap = 'md',
  minItemWidth,
  className = '',
  style,
  ...rest
}: GridProps) {
  const classes = [
    styles.grid,
    styles[`cols-${columns}`],
    styles[`gap-${gap}`],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const customStyle: CSSProperties | undefined =
    columns === 'auto' && minItemWidth
      ? {
          ...style,
          gridTemplateColumns: `repeat(auto-fit, minmax(${minItemWidth}, 1fr))`,
        }
      : style

  return (
    <div className={classes} style={customStyle} {...rest}>
      {children}
    </div>
  )
}
