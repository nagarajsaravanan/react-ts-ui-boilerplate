import { useNavigate } from 'react-router-dom'
import { MainLayout, Section, Stack } from '@/components/layout'
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  Heading,
  Text,
} from '@/components/ui'
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher'
import { env } from '@/config/env'
import styles from './HomePage.module.css'

export function HomePage() {
  const navigate = useNavigate()

  return (
    <MainLayout
      headerProps={{
        brand: env.APP_NAME,
        onNavigate: (href) => navigate(href),
        navItems: [
          { label: 'Home', href: '/', active: true },
          { label: 'Demos', href: '/demo' },
          { label: 'Documentation', href: '/docs' },
        ],
        actions: <ThemeSwitcher />,
      }}
      footerProps={{
        brand: env.APP_NAME,
        description:
          'React 19 + TypeScript + Vite boilerplate with pure CSS tokens, layout shells, UI primitives, and Markdown /docs.',
        onNavigate: (href) => navigate(href),
        links: [
          { label: 'Demo Hub', href: '/demo' },
          { label: 'Website Demo', href: '/demo/website' },
          { label: 'Dashboard Demo', href: '/demo/dashboard' },
          { label: 'Documentation', href: '/docs' },
        ],
      }}
    >
      <Section spacing="none" contained={false} className={styles.wrapper}>
        <Card elevated className={styles.card}>
          <CardBody>
            <Stack gap="md">
              <Badge variant="solid" className={styles.badge}>
                Clean Root Canvas
              </Badge>
              <Heading level={1}>Start building your app.</Heading>
              <Text size="base" tone="secondary">
                This root route (<code>/</code>) in{' '}
                <code>src/pages/HomePage/HomePage.tsx</code> is intentionally minimal so
                you can build your own project directly—while demos and component
                documentation stay ready for reference.
              </Text>
            </Stack>
          </CardBody>
          <CardFooter>
            <Stack direction="row" gap="sm" wrap>
              <Button onClick={() => navigate('/demo')}>Explore Demos</Button>
              <Button variant="outline" onClick={() => navigate('/docs')}>
                Read Documentation
              </Button>
            </Stack>
          </CardFooter>
        </Card>
      </Section>
      {/*  */}    </MainLayout>
  )
}
