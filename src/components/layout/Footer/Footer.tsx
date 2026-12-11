import type { ReactNode } from 'react'
import { Container, type ContainerSize } from '../Container/Container'
import styles from './Footer.module.css'

export interface FooterLink {
  label: string
  href: string
}

export interface FooterProps {
  brand?: ReactNode
  description?: string
  links?: FooterLink[]
  copyright?: string
  rightSlot?: ReactNode
  containerSize?: ContainerSize
  onNavigate?: (href: string) => void
  className?: string
}

export function Footer({
  brand = 'Boilerplate',
  description,
  links = [],
  copyright,
  rightSlot,
  containerSize = 'xl',
  onNavigate,
  className = '',
}: FooterProps) {
  const year = new Date().getFullYear()
  const copyrightText = copyright ?? `© ${year} ${typeof brand === 'string' ? brand : 'All rights reserved'}.`

  return (
    <footer className={[styles.footer, className].filter(Boolean).join(' ')}>
      <Container size={containerSize}>
        {(brand || description || links.length > 0) && (
          <div className={styles.top}>
            <div className={styles.brandBlock}>
              <div className={styles.brandName}>{brand}</div>
              {description && <p className={styles.description}>{description}</p>}
            </div>

            {links.length > 0 && (
              <nav className={styles.links} aria-label="Footer navigation">
                {links.map((link) => (
                  <a
                    key={link.href + link.label}
                    href={link.href}
                    onClick={(event) => {
                      if (onNavigate && !link.href.startsWith('http')) {
                        event.preventDefault()
                        onNavigate(link.href)
                      }
                    }}
                    className={styles.link}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        )}

        <div className={styles.bottom}>
          <span>{copyrightText}</span>
          {rightSlot && <div>{rightSlot}</div>}
        </div>
      </Container>
    </footer>
  )
}
