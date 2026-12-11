import { useState, type ReactNode } from 'react'
import { Container, type ContainerSize } from '../Container/Container'
import styles from './Header.module.css'

export interface NavItem {
  label: string
  href: string
  active?: boolean
}

export interface HeaderProps {
  brand?: ReactNode
  navItems?: NavItem[]
  actions?: ReactNode
  sticky?: boolean
  containerSize?: ContainerSize
  showMenuButton?: boolean
  isMenuOpen?: boolean
  onMenuToggle?: () => void
  onNavigate?: (href: string) => void
  className?: string
}

export function Header({
  brand = 'Boilerplate',
  navItems = [],
  actions,
  sticky = true,
  containerSize = 'xl',
  showMenuButton = false,
  isMenuOpen = false,
  onMenuToggle,
  onNavigate,
  className = '',
}: HeaderProps) {
  const [internalNavOpen, setInternalNavOpen] = useState(false)

  // If Header has navItems and no external sidebar toggle controls it, manage mobile nav drawer internally
  const usesInternalDrawer = !onMenuToggle && navItems.length > 0
  const shouldShowButton = showMenuButton || usesInternalDrawer
  const isButtonOpen = usesInternalDrawer ? internalNavOpen : isMenuOpen

  const handleToggle = () => {
    if (usesInternalDrawer) {
      setInternalNavOpen((prev) => !prev)
    } else {
      onMenuToggle?.()
    }
  }

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (onNavigate) {
      event.preventDefault()
      onNavigate(href)
    }
    setInternalNavOpen(false)
  }

  const headerClasses = [
    styles.header,
    sticky ? styles.sticky : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header className={headerClasses}>
        <Container size={containerSize} className={styles.inner}>
          <div className={styles.left}>
            {shouldShowButton && (
              <button
                type="button"
                className={[
                  styles.menuButton,
                  usesInternalDrawer ? styles.menuButtonNav : styles.menuButtonSidebar,
                ].join(' ')}
                onClick={handleToggle}
                aria-label={isButtonOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isButtonOpen}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {isButtonOpen ? (
                    <>
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </>
                  ) : (
                    <>
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </>
                  )}
                </svg>
              </button>
            )}
            <div className={styles.brand}>{brand}</div>
          </div>

          {navItems.length > 0 && (
            <nav className={styles.nav} aria-label="Primary navigation">
              {navItems.map((item) => (
                <a
                  key={item.href + item.label}
                  href={item.href}
                  onClick={(event) => handleLinkClick(event, item.href)}
                  className={[
                    styles.navLink,
                    item.active ? styles.navLinkActive : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-current={item.active ? 'page' : undefined}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          {actions && <div className={styles.actions}>{actions}</div>}
        </Container>
      </header>

      {usesInternalDrawer && internalNavOpen && (
        <nav className={styles.mobileDrawer} aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href + item.label}
              href={item.href}
              onClick={(event) => handleLinkClick(event, item.href)}
              className={[
                styles.navLink,
                item.active ? styles.navLinkActive : '',
              ]
                .filter(Boolean)
                .join(' ')}
              aria-current={item.active ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </>
  )
}
