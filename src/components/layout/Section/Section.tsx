import type { HTMLAttributes, ReactNode } from 'react'
import { Container, type ContainerSize } from '../Container/Container'
import styles from './Section.module.css'

export type SectionSpacing = 'none' | 'sm' | 'md' | 'lg' | 'xl'
export type SectionSurface = 'primary' | 'secondary' | 'tertiary'

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  spacing?: SectionSpacing
  surface?: SectionSurface
  bordered?: boolean
  contained?: boolean
  containerSize?: ContainerSize
}

export function Section({
  children,
  spacing = 'md',
  surface = 'primary',
  bordered = false,
  contained = true,
  containerSize = 'xl',
  className = '',
  ...rest
}: SectionProps) {
  const classes = [
    styles.section,
    styles[`spacing-${spacing}`],
    styles[`surface-${surface}`],
    bordered ? styles.bordered : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={classes} {...rest}>
      {contained ? <Container size={containerSize}>{children}</Container> : children}
    </section>
  )
}
