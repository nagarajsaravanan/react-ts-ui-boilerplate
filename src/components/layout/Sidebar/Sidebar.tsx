import { useEffect, type ReactNode } from 'react'
import styles from './Sidebar.module.css'

export interface SidebarLinkItem {
  label: string
  href: string
  icon?: ReactNode
  active?: boolean
}

export interface SidebarGroup {
  title?: string
  items: SidebarLinkItem[]
}

export interface SidebarProps {
  groups: SidebarGroup[]
  isOpen?: boolean
  collapsed?: boolean
  onClose?: () => void
  onNavigate?: (href: string) => void
  title?: ReactNode
  footer?: ReactNode
  className?: string
}

export function Sidebar({
  groups,
  isOpen = false,
  collapsed = false,
  onClose,
  onNavigate,
  title = 'Menu',
  footer,
  className = '',
}: SidebarProps) {
  useEffect(() => {
    if (!isOpen || !onClose) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const sidebarClasses = [
    styles.sidebar,
    isOpen ? styles.sidebarOpen : '',
    collapsed ? styles.collapsed : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={sidebarClasses} aria-label="Sidebar navigation">
        <div className={[styles.sidebarHeader, styles.sidebarHeaderMobileOnly].join(' ')}>
          <span style={{ fontWeight: 'var(--font-semibold)' }}>{title}</span>
          {onClose && (
            <button
              type="button"
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close sidebar"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>

        <nav className={styles.content}>
          {groups.map((group, groupIndex) => (
            <div key={group.title ?? groupIndex} className={styles.group}>
              {group.title && <div className={styles.groupTitle}>{group.title}</div>}
              {group.items.map((item) => (
                <a
                  key={item.href + item.label}
                  href={item.href}
                  onClick={(event) => {
                    if (onNavigate) {
                      event.preventDefault()
                      onNavigate(item.href)
                    }
                    onClose?.()
                  }}
                  className={[
                    styles.link,
                    item.active ? styles.linkActive : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-current={item.active ? 'page' : undefined}
                  title={collapsed ? item.label : undefined}
                >
                  {item.icon && <span className={styles.icon}>{item.icon}</span>}
                  <span className={styles.label}>{item.label}</span>
                </a>
              ))}
            </div>
          ))}
        </nav>

        {footer && <div className={styles.footer}>{footer}</div>}
      </aside>
    </>
  )
}
