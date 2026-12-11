import { useState, type ReactNode } from 'react'
import { AnnouncementBanner, type AnnouncementBannerProps } from '../AnnouncementBanner/AnnouncementBanner'
import { Container, type ContainerSize } from '../Container/Container'
import { Header, type HeaderProps } from '../Header/Header'
import { Sidebar, type SidebarProps } from '../Sidebar/Sidebar'
import { Footer, type FooterProps } from '../Footer/Footer'
import styles from './MainLayout.module.css'

export interface MainLayoutProps {
  children: ReactNode
  bannerProps?: AnnouncementBannerProps
  headerProps?: Omit<HeaderProps, 'showMenuButton' | 'isMenuOpen' | 'onMenuToggle'>
  sidebarProps?: Omit<SidebarProps, 'isOpen' | 'onClose'>
  footerProps?: FooterProps
  hideHeader?: boolean
  hideFooter?: boolean
  contained?: boolean
  containerSize?: ContainerSize
  className?: string
}

export function MainLayout({
  children,
  bannerProps,
  headerProps,
  sidebarProps,
  footerProps,
  hideHeader = false,
  hideFooter = false,
  contained = true,
  containerSize = 'xl',
  className = '',
}: MainLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const hasSidebar = Boolean(sidebarProps)

  return (
    <div className={[styles.shell, className].filter(Boolean).join(' ')}>
      {bannerProps && <AnnouncementBanner {...bannerProps} />}

      {!hideHeader && (
        <Header
          {...headerProps}
          showMenuButton={hasSidebar}
          isMenuOpen={isSidebarOpen}
          onMenuToggle={
            hasSidebar ? () => setIsSidebarOpen((prev) => !prev) : undefined
          }
        />
      )}

      <div className={styles.body}>
        {sidebarProps && (
          <Sidebar
            {...sidebarProps}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}

        <main
          className={[styles.main, !contained ? styles.mainFlush : '']
            .filter(Boolean)
            .join(' ')}
        >
          {contained ? (
            <Container size={containerSize}>{children}</Container>
          ) : (
            children
          )}
        </main>
      </div>

      {!hideFooter && <Footer {...footerProps} />}
    </div>
  )
}
