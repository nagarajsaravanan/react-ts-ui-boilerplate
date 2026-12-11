import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Typography.module.css'

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode
  level?: HeadingLevel
}

export function Heading({
  children,
  level = 2,
  className = '',
  ...rest
}: HeadingProps) {
  const Tag = `h${level}` as const
  return (
    <Tag
      className={[styles.heading, styles[`h${level}`], className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export type TextSize = 'xs' | 'sm' | 'base' | 'lg'
export type TextTone = 'primary' | 'secondary' | 'muted'
export type TextWeight = 'regular' | 'medium' | 'semibold' | 'bold'

export interface TextProps extends HTMLAttributes<HTMLParagraphElement | HTMLSpanElement> {
  children: ReactNode
  as?: 'p' | 'span' | 'div'
  size?: TextSize
  tone?: TextTone
  weight?: TextWeight
}

export function Text({
  children,
  as: Component = 'p',
  size = 'base',
  tone = 'primary',
  weight = 'regular',
  className = '',
  ...rest
}: TextProps) {
  const classes = [
    styles.text,
    styles[`size-${size}`],
    styles[`tone-${tone}`],
    styles[`weight-${weight}`],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  )
}
