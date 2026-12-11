import type { ReactNode } from 'react'
import styles from './AuthLayout.module.css'

export interface AuthLayoutProps {
  children: ReactNode
  brand?: ReactNode
  title: string
  subtitle?: string
  footer?: ReactNode
  className?: string
}

export function AuthLayout({
  children,
  brand,
  title,
  subtitle,
  footer,
  className = '',
}: AuthLayoutProps) {
  return (
    <main className={[styles.wrapper, className].filter(Boolean).join(' ')}>
      <div className={styles.card}>
        <div className={styles.header}>
          {brand && <div className={styles.brand}>{brand}</div>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>

        <div className={styles.body}>{children}</div>

        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </main>
  )
}
