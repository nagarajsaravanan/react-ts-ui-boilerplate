import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Divider,
  HeroBanner,
  MainLayout,
  Section,
  Stack,
} from '@/components/layout'
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Text,
} from '@/components/ui'
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher'
import { useToast } from '@/context'
import { SKILL_CATEGORY_GROUPS, portfolioData } from '@/data/portfolio'
import { AwardsSection } from './sections/AwardsSection'
import { ContactSection } from './sections/ContactSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { SkillsSection } from './sections/SkillsSection'
import styles from './HomePage.module.css'

const HERO_NAV_ITEMS = [
  { label: 'Summary', href: '#summary' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Awards', href: '#awards' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
  { label: 'Documentation', href: '/docs' },
]

const RESUME_SOURCE_FILE = 'Nagaraj_R_Senior_Software_Engineer_Resume.pdf'
const SCROLL_SPY_IDS = [
  'summary',
  'skills',
  'experience',
  'awards',
  'projects',
  'contact',
]

export function HomePage() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const sectionsRef = useRef<HTMLDivElement>(null)
  const resumeUrl = `${import.meta.env.BASE_URL}${RESUME_SOURCE_FILE}`

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setShowBackToTop(scrollY > 420)

      if (scrollY < 260) {
        setActiveSection('')
        return
      }

      const reachedBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40
      if (reachedBottom) {
        setActiveSection('#contact')
        return
      }

      let current = ''
      for (const id of SCROLL_SPY_IDS) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= 130) {
          current = `#${id}`
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const root = sectionsRef.current
    if (!root || typeof IntersectionObserver === 'undefined') return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReducedMotion) return

    const sections = Array.from(root.querySelectorAll('section[id]'))
    const viewportThreshold = window.innerHeight * 0.92

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect()
      if (rect.top > viewportThreshold) {
        section.classList.add(styles.revealPending)
      }
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            entry.target.classList.remove(styles.revealPending)
            entry.target.classList.add(styles.revealVisible)
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.04 }
    )

    sections.forEach((section) => {
      if (section.classList.contains(styles.revealPending)) {
        observer.observe(section)
      }
    })

    return () => observer.disconnect()
  }, [])

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value)
      showToast({
        title: `${label} copied`,
        message: value,
        variant: 'success',
      })
    } catch {
      showToast({
        title: `Unable to copy ${label.toLowerCase()}`,
        variant: 'error',
      })
    }
  }

  const handleViewResume = () => {
    window.open(resumeUrl, '_blank', 'noopener,noreferrer')
  }

  const handleNavigation = (href: string) => {
    if (href.startsWith('#')) {
      setActiveSection(href)
      const target = document.getElementById(href.slice(1))
      target?.scrollIntoView({ behavior: 'smooth' })
      return
    }
    navigate(href)
  }

  const contact = portfolioData.get_in_touch_and_collaborate
  const headerNavItems = HERO_NAV_ITEMS.map((item) => ({
    ...item,
    active: item.href === activeSection,
  }))

  return (
    <MainLayout
      contained={false}
      bannerProps={{
        badge: contact.tag,
        variant: 'contrast',
        message:
          'Senior Full-Stack Engineer (6+ Years) • MERN / MEAN • Microservices & OTT Platforms',
        action: {
          label: 'Let’s Connect →',
          href: '#contact',
          onClick: () => handleNavigation('#contact'),
        },
      }}
      headerProps={{
        brand: 'NAGARAJ R',
        onNavigate: handleNavigation,
        navItems: headerNavItems,
        actions: <ThemeSwitcher />,
      }}
      footerProps={{
        brand: 'NAGARAJ R',
        description:
          'Senior MERN/MEAN Stack Developer • 6+ years building scalable web applications, OTT platforms, and enterprise microservices.',
        onNavigate: handleNavigation,
        links: HERO_NAV_ITEMS,
        copyright: `© ${new Date().getFullYear()} Nagaraj R. Built with React, TypeScript & Monochrome Design System.`,
        rightSlot: (
          <Stack direction="row" gap="sm" align="center" wrap>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(contact.github, '_blank', 'noopener,noreferrer')}
            >
              GitHub
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(contact.linkedin, '_blank', 'noopener,noreferrer')}
            >
              LinkedIn
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Back to Top ↑
            </Button>
          </Stack>
        ),
      }}
    >
      <HeroBanner
        variant="subtle"
        badge="Senior Software Engineer • 6+ Years Experience"
        title="NAGARAJ R"
        subtitle="Senior MERN / MEAN Stack Developer architecting scalable web platforms, OTT streaming systems, and high-throughput microservices."
        actions={
          <>
            <Button variant="primary" size="lg" onClick={handleViewResume}>
              View Resume
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => handleNavigation('#projects')}
            >
              Explore Projects
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => handleNavigation('#contact')}
            >
              Contact Me
            </Button>
          </>
        }
        aside={
          <Card elevated>
            <CardHeader>
              <Heading level={5}>Engineering Snapshot</Heading>
              <Badge variant="solid">MERN / MEAN</Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="sm">
                <Text size="sm" tone="secondary">
                  • <strong>Current Focus:</strong> Full-Stack Architecture, Microservices &amp; Cloud
                </Text>
                <Text size="sm" tone="secondary">
                  • <strong>Experience:</strong> {portfolioData.professional_experience.length} Enterprise Roles (Philips, Contus Tech, Askan Tech)
                </Text>
                <Text size="sm" tone="secondary">
                  • <strong>Recognition:</strong> {portfolioData.awards_and_recognitions.award_name} ({portfolioData.awards_and_recognitions.technical_excellence})
                </Text>
                <Stack direction="row" gap="xs" wrap>
                  {['React.js', 'Angular', 'Node.js', 'Next.js', 'MongoDB', 'Redis', 'Kafka', 'AWS'].map(
                    (item) => (
                      <Badge key={item} variant="outline">
                        {item}
                      </Badge>
                    )
                  )}
                </Stack>
                <Stack direction="row" gap="sm" wrap>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => window.open(contact.github, '_blank', 'noopener,noreferrer')}
                  >
                    GitHub
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => window.open(contact.linkedin, '_blank', 'noopener,noreferrer')}
                  >
                    LinkedIn
                  </Button>
                </Stack>
              </Stack>
            </CardBody>
          </Card>
        }
      />

      <div ref={sectionsRef}>
        <Section id="summary" spacing="lg" surface="primary">
          <Stack gap="md">
            <Stack direction="row" justify="between" align="center" wrap gap="sm">
              <Heading level={2}>Professional Summary</Heading>
              <Badge variant="solid">6+ Years Experience</Badge>
            </Stack>

            <Card elevated className={styles.summaryCard}>
              <CardBody>
                <Text size="base" tone="secondary" className={styles.summaryText}>
                  {portfolioData.professional_summary}
                </Text>
              </CardBody>
            </Card>
          </Stack>
        </Section>

        <Divider spacing="none" />

        <SkillsSection skills={portfolioData.skills} groups={SKILL_CATEGORY_GROUPS} />

        <Divider spacing="none" />

        <ExperienceSection experiences={portfolioData.professional_experience} />

        <Divider spacing="none" />

        <AwardsSection award={portfolioData.awards_and_recognitions} />

        <Divider spacing="none" />

        <ProjectsSection projects={portfolioData.featured_enterprice_projects} />

        <Divider spacing="none" />

        <ContactSection contact={contact} onCopy={handleCopy} />
      </div>

      <HeroBanner
        variant="inverted"
        align="center"
        badge={contact.tag}
        title="Let's build reliable, high-scale systems together."
        subtitle="Senior MERN/MEAN Stack Developer • 6+ years building enterprise web apps, OTT platforms, and distributed microservices."
        actions={
          <>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => {
                window.location.href = `mailto:${contact.email}`
              }}
            >
              Get In Touch
            </Button>
            <Button
              variant="outline"
              size="lg"
              className={styles.invertedOutlineBtn}
              onClick={handleViewResume}
            >
              View Resume
            </Button>
          </>
        }
      />

      <button
        type="button"
        aria-label="Back to top"
        className={[
          styles.backToTop,
          showBackToTop ? styles.backToTopVisible : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
        <span className={styles.backToTopLabel}>Top</span>
      </button>
    </MainLayout>
  )
}
