import { useState, type ReactNode } from 'react'
import { storage } from '@/utils'
import { Container, type ContainerSize } from '../Container/Container'
import styles from './AnnouncementBanner.module.css'

export type AnnouncementBannerVariant = 'contrast' | 'subtle' | 'info' | 'warning'

export interface AnnouncementAction {
  label: string
  href?: string
  onClick?: () => void
}

export interface AnnouncementBannerProps {
  message: ReactNode
  badge?: string
  action?: AnnouncementAction
  variant?: AnnouncementBannerVariant
  dismissible?: boolean
  storageKey?: string
  containerSize?: ContainerSize
  onDismiss?: () => void
  className?: string
}

export function AnnouncementBanner({
  message,
  badge,
  action,
  variant = 'contrast',
  dismissible = true,
  storageKey,
  containerSize = 'xl',
  onDismiss,
  className = '',
}: AnnouncementBannerProps) {
  const [dismissed, setDismissed] = useState(() =>
    storageKey ? storage.get<boolean>(storageKey, false) : false
  )

  if (dismissed) return null

  const handleDismiss = () => {
    if (storageKey) {
      storage.set(storageKey, true)
    }
    setDismissed(true)
    onDismiss?.()
  }

  return (
    <div
      role="region"
      aria-label="Announcement"
      className={[styles.banner, styles[`variant-${variant}`], className]
        .filter(Boolean)
        .join(' ')}
    >
      <Container size={containerSize} className={styles.inner}>
        <div className={styles.content}>
          {badge && <span className={styles.badge}>{badge}</span>}
          <span className={styles.message}>{message}</span>
          {action &&
            (action.href ? (
              <a
                href={action.href}
                className={styles.action}
                onClick={(event) => {
                  if (action.onClick) {
                    event.preventDefault()
                    action.onClick()
                  }
                }}
              >
                {action.label}
              </a>
            ) : (
              <button
                type="button"
                className={styles.action}
                onClick={action.onClick}
              >
                {action.label}
              </button>
            ))}
        </div>

        {dismissible && (
          <button
            type="button"
            className={styles.closeButton}
            onClick={handleDismiss}
            aria-label="Dismiss announcement"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </Container>
    </div>
  )
}
