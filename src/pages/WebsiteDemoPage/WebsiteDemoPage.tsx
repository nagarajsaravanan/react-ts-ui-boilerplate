import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Divider,
  Grid,
  HeroBanner,
  MainLayout,
  Section,
  Stack,
} from '@/components/layout'
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Heading,
  Input,
  Tabs,
  Text,
  type TabItem,
} from '@/components/ui'
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher'
import { env } from '@/config/env'
import { useToast } from '@/context'
import styles from './WebsiteDemoPage.module.css'

const REPO_CLONE_URL = 'https://github.com/nagarajsaravanan/react-ts-ui-boilerplate.git'
const CLI_SNIPPET = `git clone ${REPO_CLONE_URL} && cd react-ts-ui-boilerplate && npm install && npm run dev`

const PROOF_METRICS = [
  { value: '23', label: 'Accessible UI Primitives' },
  { value: '12', label: 'Responsive Layout Shells' },
  { value: '4', label: 'Built-In Color Themes' },
  { value: '< 100 kB', label: 'Gzipped Landing Chunk' },
]

const CAPABILITY_GROUPS = [
  {
    id: 'ui-kit',
    label: 'UI Kit',
    count: 3,
    cards: [
      {
        title: 'Accessible Form Controls',
        badge: 'ARIA Ready',
        description:
          'Typed Input, Select, Textarea, Checkbox, RadioGroup, and Switch components wired with matching label IDs and validation states.',
      },
      {
        title: 'Overlays & Feedback',
        badge: 'Interactive',
        description:
          'Focus-safe Modal dialogs, outside-click Dropdown menus, Toast notifications via useToast(), and hover Tooltips.',
      },
      {
        title: 'Data Display Primitives',
        badge: 'Scalable',
        description:
          'Generic typed Table rendering, Skeleton loaders, Pagination, EmptyState placeholders, and Badge variants.',
      },
    ],
  },
  {
    id: 'theming',
    label: 'Theming & Tokens',
    count: 3,
    cards: [
      {
        title: '90% Neutral Design System',
        badge: 'Obsidian Default',
        description:
          'Executive monochrome default paired with Indigo, Cobalt, and Emerald accents that stay calm across every surface.',
      },
      {
        title: 'Pure CSS Custom Properties',
        badge: 'Zero Runtime',
        description:
          'One variables.css file controls typography, 4px spacing scale, shadows, radii, and dark mode without JS overhead.',
      },
      {
        title: 'ThemeSwitcher Ready',
        badge: 'Persisted',
        description:
          'Header-ready palette and Light/Dark pill switcher automatically synced to localStorage via ThemeProvider.',
      },
    ],
  },
  {
    id: 'architecture',
    label: 'Routing & DX',
    count: 3,
    cards: [
      {
        title: 'Lazy Route Code-Splitting',
        badge: 'Vite 8',
        description:
          'Secondary routes load on demand with React.lazy() and Suspense fallbacks to keep your initial bundle fast.',
      },
      {
        title: 'Typed API & Auth Contexts',
        badge: 'Production',
        description:
          'Preconfigured apiClient fetch wrapper with ApiError handling, AuthProvider session state, and ProtectedRoute guards.',
      },
      {
        title: 'Built-In /docs Portal',
        badge: 'Markdown',
        description:
          'Interactive documentation viewer powered by react-markdown so teams onboard in minutes instead of hunting wikis.',
      },
    ],
  },
]

const INCLUDED_BLUEPRINTS = [
  {
    name: 'Marketing Shell',
    badge: 'Free',
    path: 'src/pages/WebsiteDemoPage/',
    description:
      'Full-bleed landing layout with HeroBanner, AnnouncementBanner, alternating Section bands, Tabs, and responsive Footer.',
    features: [
      'Sticky blurred Header with mobile drawer',
      'Section anchor scroll-margin clearance',
      'Interactive feature tabs & FAQ accordion',
      'Clean CSS Modules with Light & Dark support',
    ],
    ctaLabel: 'View Layout Docs',
    target: '/docs/layout-components',
    highlighted: false,
  },
  {
    name: 'Dashboard Workspace',
    badge: 'Free',
    path: 'src/pages/DashboardDemoPage/',
    description:
      'App workspace shell combining collapsible Sidebar navigation, typed Table views, Modals, Toasts, and Auth guards.',
    features: [
      'Responsive Sidebar rail + mobile drawer',
      'Data Table, Pagination, Search & Filter helpers',
      'ProtectedRoute & AuthProvider session flows',
      'Typed apiClient service with ApiError handling',
    ],
    ctaLabel: 'Open Dashboard Demo',
    target: '/demo/dashboard',
    highlighted: true,
  },
  {
    name: 'Markdown /docs',
    badge: 'Free',
    path: 'src/pages/DocsPage/',
    description:
      'Self-hosted engineering portal rendering Markdown guides for tokens, hooks, routing, and UI component props.',
    features: [
      'Powered by react-markdown & remark-gfm',
      'Sidebar registry in src/docs/docsRegistry.ts',
      'Synced props tables & code usage examples',
      'Lazy-loaded chunk so landing bundle stays fast',
    ],
    ctaLabel: 'Browse /docs Portal',
    target: '/docs',
    highlighted: false,
  },
]

const TESTIMONIALS = [
  {
    name: 'Arjun Mehta',
    role: 'Staff Frontend Engineer • FinScale',
    quote:
      'Having CSS Modules, strict TypeScript, and clean theme tokens already wired shaved two full sprints off our customer portal launch.',
  },
  {
    name: 'Elena Rostova',
    role: 'Engineering Lead • StreamOps',
    quote:
      'Finally a React starter that looks sharp out of the box without forcing a bloated CSS-in-JS runtime or 40 external dependencies.',
  },
  {
    name: 'Karthik Nair',
    role: 'Principal UI Architect • MedGrid',
    quote:
      'The built-in /docs portal and reusable layout shells made onboarding three new engineers effortless on day one.',
  },
]

const FAQS = [
  {
    question: 'Is this boilerplate completely free to use?',
    answer:
      'Yes — 100% MIT open-source and free for personal and commercial React projects with zero paywalls or external UI library lock-in.',
  },
  {
    question: 'Why CSS Modules + CSS Variables instead of Tailwind or CSS-in-JS?',
    answer:
      'Zero runtime style injection, predictable scoped class names, and instant palette switching across Obsidian, Indigo, Cobalt, and Emerald via native CSS custom properties.',
  },
  {
    question: 'Does the boilerplate support route-level code splitting?',
    answer:
      'Yes. AppRouter.tsx loads secondary pages lazily via React.lazy() and Suspense so users only download the JS needed for the route they visit.',
  },
  {
    question: 'How do I connect my backend REST API and authentication?',
    answer:
      'Configure VITE_API_BASE_URL in .env, use apiClient from @/services for typed requests, and wrap private screens with ProtectedRoute and useAuth().',
  },
]

export function WebsiteDemoPage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [emailError, setEmailError] = useState('')

  const handleNavigation = (href: string) => {
    if (href.startsWith('#')) {
      const target = document.getElementById(href.slice(1))
      target?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    navigate(href)
  }

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(CLI_SNIPPET)
      showToast({
        title: 'Setup command copied',
        message: 'Ready to paste into your terminal.',
        variant: 'success',
      })
    } catch {
      showToast({
        title: 'Unable to copy command',
        variant: 'error',
      })
    }
  }

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = newsletterEmail.trim()
    if (!trimmed || !trimmed.includes('@')) {
      setEmailError('Please enter a valid work email address.')
      return
    }
    setEmailError('')
    setNewsletterEmail('')
    showToast({
      title: 'Subscribed to release notes',
      message: `We will send boilerplate updates to ${trimmed}.`,
      variant: 'success',
    })
  }

  const capabilityTabs: TabItem[] = CAPABILITY_GROUPS.map((group) => ({
    id: group.id,
    label: group.label,
    count: group.count,
    content: (
      <Grid columns={3} gap="lg">
        {group.cards.map((card, index) => (
          <Card key={card.title} interactive elevated>
            <CardHeader>
              <Stack direction="row" align="center" gap="sm">
                <span className={styles.featureIcon} aria-hidden="true">
                  <Text as="span" size="xs" weight="bold">
                    0{index + 1}
                  </Text>
                </span>
                <Heading level={5}>{card.title}</Heading>
              </Stack>
              <Badge variant="outline">{card.badge}</Badge>
            </CardHeader>
            <CardBody>
              <Text size="sm" tone="secondary">
                {card.description}
              </Text>
            </CardBody>
          </Card>
        ))}
      </Grid>
    ),
  }))

  return (
    <MainLayout
      contained={false}
      bannerProps={{
        badge: 'Free & Open Source',
        variant: 'contrast',
        message: 'React Boilerplate — 4 adaptive themes, lazy routing & built-in /docs portal.',
        action: {
          label: 'Read Documentation →',
          href: '/docs',
          onClick: () => navigate('/docs'),
        },
      }}
      headerProps={{
        brand: env.APP_NAME,
        onNavigate: handleNavigation,
        navItems: [
          { label: 'Features', href: '#features' },
          { label: 'Blueprints', href: '#blueprints' },
          { label: 'FAQ', href: '#faq' },
          { label: 'Dashboard Demo', href: '/demo/dashboard' },
          { label: 'Docs', href: '/docs' },
        ],
        actions: (
          <Stack direction="row" gap="sm" align="center">
            <ThemeSwitcher />
            <Button
              size="sm"
              className={styles.headerCta}
              onClick={() => navigate('/docs')}
            >
              Get Started
            </Button>
          </Stack>
        ),
      }}
      footerProps={{
        brand: env.APP_NAME,
        description:
          'Free React 19 + TypeScript + Vite boilerplate with zero CSS runtime overhead and a 90% neutral design system.',
        onNavigate: handleNavigation,
        links: [
          { label: 'Features', href: '#features' },
          { label: 'Blueprints', href: '#blueprints' },
          { label: 'FAQ', href: '#faq' },
          { label: 'Demo Hub', href: '/demo' },
          { label: 'Dashboard Demo', href: '/demo/dashboard' },
          { label: 'Documentation', href: '/docs' },
        ],
        copyright: `© ${new Date().getFullYear()} ${env.APP_NAME}. Free & Open-Source Starter.`,
      }}
    >
      <HeroBanner
        variant="subtle"
        badge="100% Free • React 19 + TypeScript 6 + Vite 8"
        title="Ship production React web apps in hours, not weeks."
        subtitle="Skip rebuilding CSS resets, multi-theme tokens, form controls, modals, routing guards, and docs from scratch. Start with a free, zero-runtime foundation built for speed."
        actions={
          <>
            <Button size="lg" onClick={() => navigate('/docs')}>
              Get Started Free →
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/demo/dashboard')}
            >
              Live Dashboard Demo
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => handleNavigation('#blueprints')}
            >
              Explore Blueprints
            </Button>
          </>
        }
        aside={
          <Card elevated className={styles.terminalCard}>
            <div className={styles.terminalBar}>
              <Stack direction="row" align="center" gap="sm">
                <span className={styles.terminalDots} aria-hidden="true">
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                  <span className={styles.dot} />
                </span>
                <span className={styles.terminalTitle}>quick-start</span>
              </Stack>
              <Button variant="secondary" size="sm" onClick={() => void handleCopyCli()}>
                Copy
              </Button>
            </div>

            <div className={styles.terminalBody}>
              <div className={styles.terminalLine}>
                <span className={styles.prompt}>$</span>
                <span>git clone {REPO_CLONE_URL}</span>
              </div>
              <div className={styles.terminalLine}>
                <span className={styles.prompt}>$</span>
                <span>cd react-ts-ui-boilerplate</span>
              </div>
              <div className={styles.terminalLine}>
                <span className={styles.prompt}>$</span>
                <span>npm install &amp;&amp; npm run dev</span>
              </div>
            </div>

            <div className={styles.terminalStats}>
              <div className={styles.statTile}>
                <div className={styles.statValue}>23+</div>
                <Text size="xs" tone="secondary">
                  Accessible UI Components
                </Text>
              </div>
              <div className={styles.statTile}>
                <div className={styles.statValue}>0 kB</div>
                <Text size="xs" tone="secondary">
                  CSS-in-JS Runtime Cost
                </Text>
              </div>
            </div>
          </Card>
        }
      />

      <Section spacing="md" surface="primary">
        <div className={styles.metricsStrip}>
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className={styles.metricCell}>
              <span className={styles.metricValue}>{metric.value}</span>
              <Text size="sm" tone="secondary">
                {metric.label}
              </Text>
            </div>
          ))}
        </div>
      </Section>

      <Divider spacing="none" />

      <Section id="features" spacing="lg" surface="secondary">
        <Stack gap="lg">
          <Stack gap="xs">
            <Heading level={2}>Everything Your Frontend Team Needs</Heading>
            <Text size="sm" tone="secondary">
              Cleanly layered architecture — keep what helps you ship, extend tokens in one file, and delete what you do not need.
            </Text>
          </Stack>

          <Tabs items={capabilityTabs} defaultActiveId="ui-kit" variant="pills" />
        </Stack>
      </Section>

      <Divider spacing="none" />

      <Section id="blueprints" spacing="lg" surface="primary">
        <Stack gap="lg">
          <div className={styles.sectionHeader}>
            <Stack gap="xs">
              <Heading level={2}>Three Starter Blueprints, Free Out of the Box</Heading>
              <Text size="sm" tone="secondary">
                Every layout shell, demo workspace, and documentation route is included directly in the repository.
              </Text>
            </Stack>
            <Badge variant="success" className={styles.fitContent}>
              MIT Open Source
            </Badge>
          </div>

          <Grid columns={3} gap="lg">
            {INCLUDED_BLUEPRINTS.map((blueprint) => (
              <Card
                key={blueprint.name}
                elevated={blueprint.highlighted}
                className={
                  blueprint.highlighted
                    ? styles.blueprintCardHighlight
                    : styles.blueprintCard
                }
              >
                <CardHeader>
                  <Stack
                    direction="row"
                    justify="between"
                    align="center"
                    gap="sm"
                    className={styles.wideRow}
                  >
                    <Heading level={5}>{blueprint.name}</Heading>
                    <Badge variant={blueprint.highlighted ? 'solid' : 'outline'}>
                      {blueprint.badge}
                    </Badge>
                  </Stack>
                </CardHeader>
                <CardBody>
                  <Stack gap="md">
                    <span className={styles.pathBadge}>{blueprint.path}</span>

                    <Text size="sm" tone="secondary">
                      {blueprint.description}
                    </Text>

                    <Divider spacing="none" />

                    <ul className={styles.featureList}>
                      {blueprint.features.map((item) => (
                        <li key={item} className={styles.featureItem}>
                          <svg
                            className={styles.checkMark}
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Stack>
                </CardBody>
                <CardFooter>
                  <Button
                    variant={blueprint.highlighted ? 'primary' : 'outline'}
                    fullWidth
                    onClick={() => navigate(blueprint.target)}
                  >
                    {blueprint.ctaLabel}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </Grid>
        </Stack>
      </Section>

      <Divider spacing="none" />

      <Section spacing="lg" surface="secondary">
        <Stack gap="lg">
          <Stack gap="xs">
            <Heading level={2}>Built for Shipping Teams</Heading>
            <Text size="sm" tone="secondary">
              How product engineers use the boilerplate to launch faster with predictable CSS and clean TypeScript.
            </Text>
          </Stack>

          <Grid columns={3} gap="lg">
            {TESTIMONIALS.map((item) => (
              <Card key={item.name} elevated className={styles.testimonialCard}>
                <CardBody className={styles.testimonialInner}>
                  <Text size="sm" tone="secondary">
                    “{item.quote}”
                  </Text>
                  <Stack direction="row" gap="sm" align="center">
                    <Avatar name={item.name} size="sm" />
                    <Stack gap="none">
                      <Text size="sm" weight="semibold">
                        {item.name}
                      </Text>
                      <Text size="xs" tone="muted">
                        {item.role}
                      </Text>
                    </Stack>
                  </Stack>
                </CardBody>
              </Card>
            ))}
          </Grid>
        </Stack>
      </Section>

      <Divider spacing="none" />

      <Section id="faq" spacing="lg" surface="primary">
        <Stack gap="lg">
          <Stack gap="xs">
            <Heading level={2}>Frequently Asked Questions</Heading>
            <Text size="sm" tone="secondary">
              Key architectural decisions behind this free React + TypeScript boilerplate.
            </Text>
          </Stack>

          <div className={styles.faqLayout}>
            <div className={styles.faqList}>
              {FAQS.map((faq, index) => (
                <details key={faq.question} className={styles.faqItem} open={index === 0}>
                  <summary className={styles.faqSummary}>
                    <span>{faq.question}</span>
                    <svg
                      className={styles.faqChevron}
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
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </summary>
                  <div className={styles.faqAnswer}>
                    <Text size="sm" tone="secondary">
                      {faq.answer}
                    </Text>
                  </div>
                </details>
              ))}
            </div>

            <Card elevated className={styles.newsletterCard}>
              <CardHeader>
                <Heading level={5}>Follow Boilerplate Releases</Heading>
                <Badge variant="outline">Changelog</Badge>
              </CardHeader>
              <CardBody>
                <Stack gap="md">
                  <Text size="sm" tone="secondary">
                    Get notified when new UI primitives, dashboard templates, and Vite updates land.
                  </Text>

                  <form className={styles.newsletterForm} onSubmit={handleNewsletterSubmit} noValidate>
                    <Input
                      type="email"
                      placeholder="you@company.com"
                      value={newsletterEmail}
                      error={emailError}
                      onChange={(event) => {
                        setNewsletterEmail(event.target.value)
                        if (emailError) setEmailError('')
                      }}
                      aria-label="Work email address"
                    />
                    <Button type="submit" size="md" fullWidth>
                      Subscribe for Updates
                    </Button>
                  </form>
                </Stack>
              </CardBody>
            </Card>
          </div>
        </Stack>
      </Section>

      <HeroBanner
        variant="inverted"
        align="center"
        badge="100% Free & Open Source"
        title="Ready to launch your next React application?"
        subtitle="Explore the interactive component documentation, inspect the Dashboard Demo, or customize your own pages."
        actions={
          <>
            <Button variant="secondary" size="lg" onClick={() => navigate('/docs')}>
              Explore Documentation
            </Button>
            <Button
              variant="outline"
              size="lg"
              className={styles.invertedOutlineBtn}
              onClick={() => navigate('/demo')}
            >
              Back to Demo Hub
            </Button>
          </>
        }
      />
    </MainLayout>
  )
}
