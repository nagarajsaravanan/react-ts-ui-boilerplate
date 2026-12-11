import { Grid, Section, Stack } from '@/components/layout'
import {
  Badge,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Tabs,
  Text,
  type TabItem,
} from '@/components/ui'
import type { SkillCategory, SkillCategoryGroup } from '@/data/portfolio'
import styles from '../HomePage.module.css'

export interface SkillsSectionProps {
  skills: SkillCategory[]
  groups: readonly SkillCategoryGroup[]
}

export function SkillsSection({ skills, groups }: SkillsSectionProps) {
  const totalSkillsCount = skills.reduce((sum, skill) => sum + skill.badge.length, 0)

  const skillTabs: TabItem[] = groups.map((group) => {
    const filteredSkills = group.titles
      ? skills.filter((skill) => group.titles!.includes(skill.title))
      : skills

    const cards = filteredSkills.map((skill) => (
      <Card key={skill.title} interactive className={styles.skillCard}>
        <CardHeader className={styles.skillCardHeader}>
          <Heading level={5}>{skill.title}</Heading>
          <Badge variant="outline">{skill.badge.length}</Badge>
        </CardHeader>
        <CardBody className={styles.skillCardBody}>
          <Stack direction="row" gap="sm" wrap>
            {skill.badge.map((item) => (
              <Badge key={item} variant="default">
                {item}
              </Badge>
            ))}
          </Stack>
        </CardBody>
      </Card>
    ))

    return {
      id: group.id,
      label: group.label,
      count: filteredSkills.length,
      content:
        filteredSkills.length === skills.length ? (
          <div className={styles.skillsGridAll}>{cards}</div>
        ) : (
          <Grid columns={filteredSkills.length === 2 ? 2 : 3} gap="md">
            {cards}
          </Grid>
        ),
    }
  })

  return (
    <Section id="skills" spacing="lg" surface="secondary">
      <Stack gap="lg">
        <div className={styles.skillsHeader}>
          <Stack gap="xs">
            <Heading level={2}>Technical Skills</Heading>
            <Text size="sm" tone="secondary">
              Core languages, frameworks, databases, cloud tooling, and engineering practices.
            </Text>
          </Stack>
          <Badge variant="outline" className={styles.fitContent}>
            {skills.length} Domains • {totalSkillsCount} Technologies
          </Badge>
        </div>

        <Tabs items={skillTabs} defaultActiveId="all" variant="pills" />
      </Stack>
    </Section>
  )
}
