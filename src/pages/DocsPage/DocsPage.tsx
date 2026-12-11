import { useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import { useNavigate, useParams } from 'react-router-dom'
import remarkGfm from 'remark-gfm'
import { MainLayout, Stack, type SidebarGroup } from '@/components/layout'
import { Breadcrumb, Button } from '@/components/ui'
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher'
import { env } from '@/config/env'
import { DOC_PAGES, getDocBySlug } from '@/docs/docsRegistry'
import styles from './DocsPage.module.css'

export function DocsPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()

  const activeDoc = getDocBySlug(slug)
  const currentIndex = DOC_PAGES.findIndex((doc) => doc.slug === activeDoc.slug)
  const prevDoc = currentIndex > 0 ? DOC_PAGES[currentIndex - 1] : null
  const nextDoc = currentIndex < DOC_PAGES.length - 1 ? DOC_PAGES[currentIndex + 1] : null

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [activeDoc.slug])

  const groupedDocs = DOC_PAGES.reduce<Record<string, typeof DOC_PAGES>>((acc, doc) => {
    if (!acc[doc.category]) acc[doc.category] = []
    acc[doc.category].push(doc)
    return acc
  }, {})

  const sidebarGroups: SidebarGroup[] = Object.entries(groupedDocs).map(
    ([category, docs]) => ({
      title: category,
      items: docs.map((doc) => ({
        label: doc.title,
        href: `/docs/${doc.slug}`,
        active: doc.slug === activeDoc.slug,
      })),
    })
  )

  return (
    <MainLayout
      headerProps={{
        brand: env.APP_NAME,
        onNavigate: (href) => navigate(href),
        navItems: [
          { label: 'Home', href: '/' },
          { label: 'Demo', href: '/demo' },
          { label: 'Documentation', href: '/docs', active: true },
          { label: 'Login', href: '/login' },
        ],
        actions: (
          <Stack direction="row" gap="sm" align="center">
            <ThemeSwitcher />
            <Button size="sm" onClick={() => navigate('/demo')}>
              Demo Hub
            </Button>
          </Stack>
        ),
      }}
      sidebarProps={{
        title: 'Documentation',
        groups: sidebarGroups,
        onNavigate: (href) => navigate(href),
      }}
      footerProps={{
        brand: env.APP_NAME,
        description: 'Getting Started & Component Reference Documentation.',
        links: [
          { label: 'Overview', href: '/' },
          { label: 'Docs', href: '/docs' },
        ],
      }}
    >
      <div className={styles.wrapper}>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: activeDoc.title },
          ]}
        />

        <article className={styles.markdown}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              table: ({ children }) => (
                <div className={styles.tableWrapper}>
                  <table>{children}</table>
                </div>
              ),
            }}
          >
            {activeDoc.content}
          </ReactMarkdown>
        </article>

        <div className={styles.pager}>
          {prevDoc ? (
            <Button
              variant="outline"
              onClick={() => navigate(`/docs/${prevDoc.slug}`)}
            >
              ← {prevDoc.title}
            </Button>
          ) : (
            <span />
          )}

          {nextDoc && (
            <Button
              variant="primary"
              onClick={() => navigate(`/docs/${nextDoc.slug}`)}
            >
              {nextDoc.title} →
            </Button>
          )}
        </div>
      </div>
    </MainLayout>
  )
}
