import gettingStartedMd from './getting-started.md?raw'
import designTokensMd from './design-tokens.md?raw'
import layoutComponentsMd from './layout-components.md?raw'
import uiComponentsMd from './ui-components.md?raw'
import hooksAndContextsMd from './hooks-and-contexts.md?raw'
import servicesAndRoutingMd from './services-and-routing.md?raw'

export interface DocPageEntry {
  slug: string
  title: string
  category: string
  content: string
}

export const DOC_PAGES: DocPageEntry[] = [
  {
    slug: 'getting-started',
    title: 'Getting Started',
    category: 'Introduction',
    content: gettingStartedMd,
  },
  {
    slug: 'design-tokens',
    title: 'Design Tokens & Theming',
    category: 'Foundation',
    content: designTokensMd,
  },
  {
    slug: 'layout-components',
    title: 'Layout Components',
    category: 'Components',
    content: layoutComponentsMd,
  },
  {
    slug: 'ui-components',
    title: 'UI Components',
    category: 'Components',
    content: uiComponentsMd,
  },
  {
    slug: 'hooks-and-contexts',
    title: 'Hooks & Contexts',
    category: 'Architecture',
    content: hooksAndContextsMd,
  },
  {
    slug: 'services-and-routing',
    title: 'Services, Utils & Routing',
    category: 'Architecture',
    content: servicesAndRoutingMd,
  },
]

export function getDocBySlug(slug?: string): DocPageEntry {
  if (!slug) return DOC_PAGES[0]
  return DOC_PAGES.find((doc) => doc.slug === slug) ?? DOC_PAGES[0]
}
