import { Grid, Section, Stack } from '@/components/layout'
import {
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Text,
} from '@/components/ui'
import type { ContactInfo } from '@/data/portfolio'
import styles from '../HomePage.module.css'

export interface ContactSectionProps {
  contact: ContactInfo
  onCopy: (value: string, label: string) => Promise<void>
}

export function ContactSection({ contact, onCopy }: ContactSectionProps) {
  return (
    <Section id="contact" spacing="lg" surface="secondary">
      <Stack gap="lg">
        <Stack gap="sm">
          <Badge variant="solid" className={styles.fitContent}>
            {contact.tag}
          </Badge>
          <Heading level={2}>{contact.title}</Heading>
          <Text size="base" tone="secondary">
            {contact.text}
          </Text>
        </Stack>

        <Grid columns={2} gap="md">
          <Card interactive elevated>
            <CardHeader>
              <Heading level={5}>Email</Heading>
              <Badge variant="outline">Direct</Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="md">
                <Text size="sm" weight="medium">
                  {contact.email}
                </Text>
                <Stack direction="row" gap="sm" wrap>
                  <Button
                    size="sm"
                    onClick={() => {
                      window.location.href = `mailto:${contact.email}`
                    }}
                  >
                    Send Email
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void onCopy(contact.email, 'Email')}
                  >
                    Copy
                  </Button>
                </Stack>
              </Stack>
            </CardBody>
          </Card>

          <Card interactive elevated>
            <CardHeader>
              <Heading level={5}>Phone</Heading>
              <Badge variant="outline">Mobile</Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="md">
                <Text size="sm" weight="medium">
                  {contact.phone}
                </Text>
                <Stack direction="row" gap="sm" wrap>
                  <Button
                    size="sm"
                    onClick={() => {
                      window.location.href = `tel:${contact.phone}`
                    }}
                  >
                    Call Now
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => void onCopy(contact.phone, 'Phone')}
                  >
                    Copy
                  </Button>
                </Stack>
              </Stack>
            </CardBody>
          </Card>

          <Card interactive elevated>
            <CardHeader>
              <Heading level={5}>LinkedIn</Heading>
              <Badge variant="outline">Profile</Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="md">
                <Text size="sm" tone="secondary">
                  Connect with me on LinkedIn for opportunities and collaborations.
                </Text>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    window.open(contact.linkedin, '_blank', 'noopener,noreferrer')
                  }
                >
                  Open LinkedIn
                </Button>
              </Stack>
            </CardBody>
          </Card>

          <Card interactive elevated>
            <CardHeader>
              <Heading level={5}>GitHub</Heading>
              <Badge variant="outline">Code</Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="md">
                <Text size="sm" tone="secondary">
                  Explore open-source repositories, microservices, and engineering projects.
                </Text>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    window.open(contact.github, '_blank', 'noopener,noreferrer')
                  }
                >
                  Open GitHub
                </Button>
              </Stack>
            </CardBody>
          </Card>
        </Grid>
      </Stack>
    </Section>
  )
}
