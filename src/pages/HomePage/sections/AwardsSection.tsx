import { Section, Stack } from '@/components/layout'
import {
  Badge,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Text,
} from '@/components/ui'
import type { AwardItem } from '@/data/portfolio'
import styles from '../HomePage.module.css'

export interface AwardsSectionProps {
  award: AwardItem
}

export function AwardsSection({ award }: AwardsSectionProps) {
  return (
    <Section id="awards" spacing="lg" surface="secondary">
      <Stack gap="lg">
        <Stack gap="xs">
          <Heading level={2}>Awards &amp; Recognitions</Heading>
          <Text size="sm" tone="secondary">
            Recognition for engineering excellence, cross-stack adaptability, and project delivery.
          </Text>
        </Stack>

        <Card elevated className={styles.awardCard}>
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
                <Heading level={4}>{award.award_name}</Heading>
                <Text size="sm" weight="medium" tone="secondary">
                  {award.company}
                </Text>
              </Stack>
              <Badge variant="solid">
                Technical Excellence • {award.technical_excellence}
              </Badge>
            </Stack>
          </CardHeader>
          <CardBody>
            <Stack gap="md">
              <Text size="sm" tone="secondary">
                {award.text}
              </Text>
              <Stack direction="row" gap="sm" wrap>
                {award.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </Stack>
            </Stack>
          </CardBody>
        </Card>
      </Stack>
    </Section>
  )
}
