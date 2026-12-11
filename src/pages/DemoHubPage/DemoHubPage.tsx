import { useNavigate } from 'react-router-dom'
import { Grid, MainLayout, Section, Stack } from '@/components/layout'
import { Badge, Button, Card, CardBody, CardFooter, CardHeader, Heading, Text } from '@/components/ui'
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher'
import { env } from '@/config/env'

interface DemoOption {
  title: string
  badge: string
  description: string
  route: string
  cta: string
}

const DEMO_OPTIONS: DemoOption[] = [
  {
    title: 'Website Demo',
    badge: 'Frontend',
    description:
      'User-facing landing page with AnnouncementBanner, sticky Header with mobile drawer, HeroBanner, feature sections, and Footer.',
    route: '/demo/website',
    cta: 'Open Website Demo',
  },
  {
    title: 'Dashboard Demo',
    badge: 'App Portal',
    description:
      'Admin workspace with collapsible Sidebar, stat cards, search-filtered Table, Tabs, Pagination, Modal, and Toast notifications.',
    route: '/demo/dashboard',
    cta: 'Open Dashboard Demo',
  },
  {
    title: 'Documentation',
    badge: 'Markdown',
    description:
      'Complete Getting Started guide and reference docs for design tokens, layout primitives, 23 UI components, hooks, contexts, and routing.',
    route: '/docs',
    cta: 'Read Docs',
  },
]

export function DemoHubPage() {
  const navigate = useNavigate()

  return (
    <MainLayout
      headerProps={{
        brand: env.APP_NAME,
        onNavigate: (href) => navigate(href),
        navItems: [
          { label: 'Home', href: '/' },
          { label: 'Demo', href: '/demo', active: true },
          { label: 'Documentation', href: '/docs' },
        ],
        actions: <ThemeSwitcher />,
      }}
      footerProps={{
        brand: env.APP_NAME,
        description: 'Select a live demo or explore the Markdown documentation.',
        links: [
          { label: 'Website Demo', href: '/demo/website' },
          { label: 'Dashboard Demo', href: '/demo/dashboard' },
          { label: 'Docs', href: '/docs' },
        ],
      }}
    >
      <Section spacing="md" contained={false}>
        <Stack gap="lg">
          <Stack gap="xs">
            <Badge variant="solid" style={{ width: 'fit-content' }}>
              Boilerplate Showcase
            </Badge>
            <Heading level={1}>Explore Boilerplate Views</Heading>
            <Text tone="secondary">
              The root route (<code>/</code>) stays clean for your own project. Preview the built-in templates and documentation below.
            </Text>
          </Stack>

          <Grid columns={3} gap="lg">
            {DEMO_OPTIONS.map((option) => (
              <Card key={option.route} elevated interactive>
                <CardHeader>
                  <Heading level={4}>{option.title}</Heading>
                  <Badge variant="outline">{option.badge}</Badge>
                </CardHeader>
                <CardBody>
                  <Text size="sm" tone="secondary">
                    {option.description}
                  </Text>
                </CardBody>
                <CardFooter>
                  <Button fullWidth onClick={() => navigate(option.route)}>
                    {option.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </Grid>
        </Stack>
      </Section>
    </MainLayout>
  )
}
