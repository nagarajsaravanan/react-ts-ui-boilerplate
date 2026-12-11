import { useNavigate } from 'react-router-dom'
import { AuthLayout, Stack } from '@/components/layout'
import { Button, Text } from '@/components/ui'
import { env } from '@/config/env'

export function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <AuthLayout
      brand={env.APP_NAME}
      title="404 — Page Not Found"
      subtitle="The page you requested does not exist or has been moved."
    >
      <Stack gap="md" align="center">
        <Text size="sm" tone="secondary">
          Verify the URL or return to the main dashboard.
        </Text>
        <Button fullWidth onClick={() => navigate('/')}>
          Return Home
        </Button>
      </Stack>
    </AuthLayout>
  )
}
