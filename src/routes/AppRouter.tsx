import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Spinner, Text } from '@/components/ui'
import { HomePage } from '@/pages/HomePage/HomePage'
import styles from './AppRouter.module.css'

const DemoHubPage = lazy(() =>
  import('@/pages/DemoHubPage/DemoHubPage').then((m) => ({
    default: m.DemoHubPage,
  }))
)
const WebsiteDemoPage = lazy(() =>
  import('@/pages/WebsiteDemoPage/WebsiteDemoPage').then((m) => ({
    default: m.WebsiteDemoPage,
  }))
)
const DashboardDemoPage = lazy(() =>
  import('@/pages/DashboardDemoPage/DashboardDemoPage').then((m) => ({
    default: m.DashboardDemoPage,
  }))
)
const DocsPage = lazy(() =>
  import('@/pages/DocsPage/DocsPage').then((m) => ({
    default: m.DocsPage,
  }))
)
const LoginPage = lazy(() =>
  import('@/pages/LoginPage/LoginPage').then((m) => ({
    default: m.LoginPage,
  }))
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  }))
)

function RouteFallback() {
  return (
    <div className={styles.fallback}>
      <Spinner size="lg" label="Loading page" />
      <Text size="sm" tone="secondary">
        Loading view...
      </Text>
    </div>
  )
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/demo" element={<DemoHubPage />} />
          <Route path="/demo/website" element={<WebsiteDemoPage />} />
          <Route path="/demo/dashboard" element={<DashboardDemoPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/docs/:slug" element={<DocsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
