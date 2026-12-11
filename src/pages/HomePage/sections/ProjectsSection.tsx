import { Grid, Section, Stack } from '@/components/layout'
import {
  Badge,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Text,
} from '@/components/ui'
import type { ProjectItem } from '@/data/portfolio'
import styles from '../HomePage.module.css'

export interface ProjectsSectionProps {
  projects: ProjectItem[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <Section id="projects" spacing="lg" surface="primary">
      <Stack gap="lg">
        <Stack gap="xs">
          <Heading level={2}>Featured Enterprise Projects</Heading>
          <Text size="sm" tone="secondary">
            Production OTT streaming platforms, healthcare analytics dashboards, and enterprise SaaS solutions.
          </Text>
        </Stack>

        <Grid columns={2} gap="lg">
          {projects.map((project) => (
            <Card key={project.name} interactive elevated>
              <CardHeader>
                <Stack
                  direction="row"
                  justify="between"
                  align="start"
                  wrap
                  gap="sm"
                  className={styles.wideRow}
                >
                  <Heading level={4}>{project.name}</Heading>
                  <Badge variant="solid">{project.company}</Badge>
                </Stack>
              </CardHeader>
              <CardBody>
                <Stack gap="md">
                  <Text size="sm" tone="secondary">
                    {project.description}
                  </Text>

                  <Stack gap="xs">
                    <Text size="xs" weight="semibold" tone="primary">
                      Key Engineering Contributions
                    </Text>
                    <ul className={styles.bulletList}>
                      {project.key_engineering_contributions.map((point) => (
                        <li key={point}>
                          <Text as="span" size="sm" tone="secondary">
                            {point}
                          </Text>
                        </li>
                      ))}
                    </ul>
                  </Stack>

                  <Stack direction="row" gap="sm" wrap>
                    {project.technology_used.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </Stack>
                </Stack>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </Stack>
    </Section>
  )
}
