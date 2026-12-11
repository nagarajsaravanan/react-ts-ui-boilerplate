import { Section, Stack } from '@/components/layout'
import {
  Badge,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Text,
} from '@/components/ui'
import type { ExperienceItem } from '@/data/portfolio'
import styles from '../HomePage.module.css'

export interface ExperienceSectionProps {
  experiences: ExperienceItem[]
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  return (
    <Section id="experience" spacing="lg" surface="primary">
      <Stack gap="lg">
        <Stack gap="xs">
          <Heading level={2}>Professional Experience</Heading>
          <Text size="sm" tone="secondary">
            Career progression across enterprise web applications, OTT streaming platforms, and full-stack engineering.
          </Text>
        </Stack>

        <div className={styles.timeline}>
          {experiences.map((exp) => (
            <div key={`${exp.company}-${exp.start}`} className={styles.timelineItem}>
              <span className={styles.timelineDot} aria-hidden="true" />
              <Card elevated interactive className={styles.experienceCard}>
                <CardHeader>
                  <Stack
                    direction="row"
                    justify="between"
                    align="start"
                    wrap
                    gap="sm"
                    className={styles.wideRow}
                  >
                    <Stack gap="xs">
                      <Heading level={4}>{exp.role}</Heading>
                      <Text size="sm" weight="medium" tone="secondary">
                        {exp.company}
                      </Text>
                    </Stack>
                    <Badge variant="solid">
                      {exp.start} – {exp.end}
                    </Badge>
                  </Stack>
                </CardHeader>
                <CardBody>
                  <Stack gap="md">
                    <ul className={styles.bulletList}>
                      {exp.points.map((point) => (
                        <li key={point}>
                          <Text as="span" size="sm" tone="secondary">
                            {point}
                          </Text>
                        </li>
                      ))}
                    </ul>
                    <Stack direction="row" gap="sm" wrap>
                      {exp.tech_used.map((tech) => (
                        <Badge key={tech} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </Stack>
                  </Stack>
                </CardBody>
              </Card>
            </div>
          ))}
        </div>
      </Stack>
    </Section>
  )
}
