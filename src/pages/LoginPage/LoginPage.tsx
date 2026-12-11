import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthLayout, Stack } from '@/components/layout'
import { Alert, Button, Checkbox, Input, Text } from '@/components/ui'
import { env } from '@/config/env'
import { useAuth, useToast } from '@/context'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const { showToast } = useToast()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [error, setError] = useState('')

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.')
      return
    }

    setError('')
    login(
      {
        id: 'user-1',
        name: email.split('@')[0] || 'User',
        email: email.trim(),
        role: 'member',
      },
      'demo-session-token'
    )

    showToast({
      title: 'Welcome back',
      message: 'Signed in successfully.',
      variant: 'success',
    })

    navigate(from, { replace: true })
  }

  return (
    <AuthLayout
      brand={env.APP_NAME}
      title="Sign in to your account"
      subtitle="Enter your credentials to continue"
      footer={
        <Text size="xs" tone="muted">
          Demo login stores session state via AuthContext.
        </Text>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <Stack gap="md">
          {error && <Alert variant="error">{error}</Alert>}

          <Input
            label="Email address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Checkbox
            label="Keep me signed in"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />

          <Button type="submit" fullWidth>
            Sign In
          </Button>

          <Button
            type="button"
            variant="ghost"
            fullWidth
            onClick={() => navigate('/')}
          >
            Back to Overview
          </Button>
        </Stack>
      </form>
    </AuthLayout>
  )
}
