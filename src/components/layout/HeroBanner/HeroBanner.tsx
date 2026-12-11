import type { ReactNode } from 'react'
import { Container, type ContainerSize } from '../Container/Container'
import styles from './HeroBanner.module.css'

export type HeroBannerVariant = 'default' | 'subtle' | 'inverted'
export type HeroBannerAlign = 'left' | 'center'

export interface HeroBannerProps {
  title: string
  subtitle?: string
  badge?: string
  actions?: ReactNode
  aside?: ReactNode
  variant?: HeroBannerVariant
  align?: HeroBannerAlign
  containerSize?: ContainerSize
  className?: string
}

export function HeroBanner({
  title,
  subtitle,
  badge,
  actions,
  aside,
  variant = 'subtle',
  align = 'left',
  containerSize = 'xl',
  className = '',
}: HeroBannerProps) {
  const hasAside = Boolean(aside)
  const resolvedAlign: HeroBannerAlign = hasAside ? 'left' : align

  return (
    <section
      className={[styles.hero, styles[`variant-${variant}`], className]
        .filter(Boolean)
        .join(' ')}
    >
      <Container size={containerSize}>
        <div
          className={[styles.layout, hasAside ? styles.withAside : '']
            .filter(Boolean)
            .join(' ')}
        >
          <div
            className={[styles.content, styles[`align-${resolvedAlign}`]].join(' ')}
          >
            {badge && <span className={styles.badge}>{badge}</span>}
            <h1 className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            {actions && <div className={styles.actions}>{actions}</div>}
          </div>

          {aside && <div className={styles.aside}>{aside}</div>}
        </div>
      </Container>
    </section>
  )
}
