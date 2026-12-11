import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Grid,
  MainLayout,
  Stack,
  type SidebarGroup,
} from '@/components/layout'
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardBody,
  CardHeader,
  Dropdown,
  EmptyState,
  Heading,
  Input,
  Modal,
  Pagination,
  Select,
  Switch,
  Table,
  Tabs,
  Text,
  type SelectOption,
  type TableColumn,
  type TabItem,
} from '@/components/ui'
import { ThemeSwitcher } from '@/components/ThemeSwitcher/ThemeSwitcher'
import { env } from '@/config/env'
import { useAuth, useTheme, useToast } from '@/context'
import { useDebounce } from '@/hooks'
import styles from './DashboardDemoPage.module.css'

type ModuleLayer = 'Layout' | 'UI Controls' | 'Context' | 'Hooks' | 'Services' | 'Routing'
type ModuleStatus = 'Active' | 'Ready' | 'Lazy'

interface ModuleRecord extends Record<string, unknown> {
  id: string
  name: string
  path: string
  layer: ModuleLayer
  status: ModuleStatus
}

interface ActivityEntry {
  id: string
  action: string
  detail: string
  timestamp: string
}

const INITIAL_MODULES: ModuleRecord[] = [
  { id: '1', name: 'MainLayout', path: 'src/components/layout/MainLayout', layer: 'Layout', status: 'Active' },
  { id: '2', name: 'HeroBanner', path: 'src/components/layout/HeroBanner', layer: 'Layout', status: 'Ready' },
  { id: '3', name: 'Tabs (Pills & Segmented)', path: 'src/components/ui/Tabs', layer: 'UI Controls', status: 'Active' },
  { id: '4', name: 'Modal (sm–xl)', path: 'src/components/ui/Modal', layer: 'UI Controls', status: 'Ready' },
  { id: '5', name: 'Dropdown', path: 'src/components/ui/Dropdown', layer: 'UI Controls', status: 'Ready' },
  { id: '6', name: 'Table', path: 'src/components/ui/Table', layer: 'UI Controls', status: 'Active' },
  { id: '7', name: 'ThemeProvider', path: 'src/context/ThemeProvider', layer: 'Context', status: 'Active' },
  { id: '8', name: 'ToastProvider', path: 'src/context/ToastProvider', layer: 'Context', status: 'Active' },
  { id: '9', name: 'AuthProvider', path: 'src/context/AuthProvider', layer: 'Context', status: 'Ready' },
  { id: '10', name: 'useDebounce', path: 'src/hooks/useDebounce', layer: 'Hooks', status: 'Ready' },
  { id: '11', name: 'apiClient', path: 'src/services/apiClient', layer: 'Services', status: 'Ready' },
  { id: '12', name: 'AppRouter', path: 'src/routes/AppRouter', layer: 'Routing', status: 'Lazy' },
]

const LAYER_FILTER_OPTIONS: SelectOption[] = [
  { label: 'All Layers', value: 'ALL' },
  { label: 'Layout', value: 'Layout' },
  { label: 'UI Controls', value: 'UI Controls' },
  { label: 'Context', value: 'Context' },
  { label: 'Hooks', value: 'Hooks' },
  { label: 'Services', value: 'Services' },
  { label: 'Routing', value: 'Routing' },
]

const NEW_LAYER_OPTIONS: SelectOption[] = LAYER_FILTER_OPTIONS.filter(
  (opt) => opt.value !== 'ALL'
)

const STATUS_OPTIONS: SelectOption[] = [
  { label: 'Active', value: 'Active' },
  { label: 'Ready', value: 'Ready' },
  { label: 'Lazy', value: 'Lazy' },
]

const PAGE_SIZE = 5

const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    title: 'Demos',
    items: [
      { label: 'Dashboard Demo', href: '/demo/dashboard', active: true },
      { label: 'Website Demo', href: '/demo/website' },
      { label: 'Demo Hub', href: '/demo' },
    ],
  },
  {
    title: 'Developer',
    items: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Login Flow', href: '/login' },
      { label: 'Portfolio Home (/)', href: '/' },
    ],
  },
]

const BUNDLE_CHUNKS = [
  { chunk: 'index (HomePage + Core UI)', size: '320.28 kB', gzip: '99.93 kB', mode: 'Eager' },
  { chunk: 'DocsPage (Markdown Viewer)', size: '204.69 kB', gzip: '63.36 kB', mode: 'Lazy' },
  { chunk: 'WebsiteDemoPage', size: '15.28 kB', gzip: '5.44 kB', mode: 'Lazy' },
  { chunk: 'DashboardDemoPage', size: '6.40 kB', gzip: '2.30 kB', mode: 'Lazy' },
]

export function DashboardDemoPage() {
  const navigate = useNavigate()
  const { theme, palette, toggleTheme } = useTheme()
  const { showToast } = useToast()
  const { user, isAuthenticated, logout } = useAuth()

  const [modules, setModules] = useState<ModuleRecord[]>(INITIAL_MODULES)
  const [activities, setActivities] = useState<ActivityEntry[]>([
    {
      id: 'a-1',
      action: 'Theme system loaded',
      detail: 'Default palette active with Light/Dark CSS variables.',
      timestamp: 'Just now',
    },
    {
      id: 'a-2',
      action: 'Lazy routes initialized',
      detail: 'Secondary routes split cleanly via React.lazy() + Suspense.',
      timestamp: 'Startup',
    },
  ])

  const [searchQuery, setSearchQuery] = useState('')
  const debouncedQuery = useDebounce(searchQuery, 200)
  const [selectedLayer, setSelectedLayer] = useState('ALL')
  const [currentPage, setCurrentPage] = useState(1)
  const [liveAlerts, setLiveAlerts] = useState(true)

  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [newName, setNewName] = useState('')
  const [newPath, setNewPath] = useState('')
  const [newLayer, setNewLayer] = useState<ModuleLayer>('UI Controls')
  const [newStatus, setNewStatus] = useState<ModuleStatus>('Ready')
  const [formError, setFormError] = useState('')

  const pushActivity = (action: string, detail: string) => {
    setActivities((prev) => [
      {
        id: `a-${Date.now()}`,
        action,
        detail,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...prev,
    ])
  }

  const filteredModules = useMemo(() => {
    const query = debouncedQuery.trim().toLowerCase()
    return modules.filter((mod) => {
      const matchesLayer = selectedLayer === 'ALL' || mod.layer === selectedLayer
      const matchesQuery =
        !query ||
        mod.name.toLowerCase().includes(query) ||
        mod.path.toLowerCase().includes(query) ||
        mod.layer.toLowerCase().includes(query)
      return matchesLayer && matchesQuery
    })
  }, [modules, debouncedQuery, selectedLayer])

  const totalPages = Math.max(1, Math.ceil(filteredModules.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedModules = filteredModules.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  )

  const handleToggleModuleStatus = (id: string) => {
    setModules((prev) =>
      prev.map((mod) => {
        if (mod.id !== id) return mod
        const nextStatus: ModuleStatus =
          mod.status === 'Active' ? 'Ready' : mod.status === 'Ready' ? 'Active' : 'Active'
        if (liveAlerts) {
          showToast({
            title: `${mod.name} → ${nextStatus}`,
            message: 'Module status updated in workspace state.',
            variant: 'info',
          })
        }
        pushActivity('Module status updated', `${mod.name} switched to ${nextStatus}`)
        return { ...mod, status: nextStatus }
      })
    )
  }

  const handleCreateModule = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmedName = newName.trim()
    const trimmedPath = newPath.trim()
    if (!trimmedName || !trimmedPath) {
      setFormError('Please provide both a module name and source path.')
      return
    }

    const created: ModuleRecord = {
      id: String(Date.now()),
      name: trimmedName,
      path: trimmedPath,
      layer: newLayer,
      status: newStatus,
    }
    setModules((prev) => [created, ...prev])
    setCurrentPage(1)
    setNewName('')
    setNewPath('')
    setFormError('')
    setIsAddModalOpen(false)

    pushActivity('Module registered', `Added ${trimmedName} (${newLayer})`)
    showToast({
      title: 'Module added',
      message: `${trimmedName} added to the workspace registry.`,
      variant: 'success',
    })
  }

  const handleClearFilters = () => {
    setSearchQuery('')
    setSelectedLayer('ALL')
    setCurrentPage(1)
  }

  const tableColumns: TableColumn<ModuleRecord>[] = [
    {
      key: 'name',
      header: 'Module',
      render: (row) => (
        <Stack gap="none">
          <Text size="sm" weight="medium">
            {row.name}
          </Text>
          <span className={styles.modulePath}>{row.path}</span>
        </Stack>
      ),
    },
    {
      key: 'layer',
      header: 'Layer',
      render: (row) => <Badge variant="outline">{row.layer}</Badge>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Badge
          variant={
            row.status === 'Active'
              ? 'success'
              : row.status === 'Lazy'
                ? 'info'
                : 'default'
          }
        >
          {row.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Action',
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => handleToggleModuleStatus(row.id)}
        >
          {row.status === 'Active' ? 'Set Ready' : 'Activate'}
        </Button>
      ),
    },
  ]

  const workspaceTabs: TabItem[] = [
    {
      id: 'modules',
      label: 'Module Registry',
      count: filteredModules.length,
      content: (
        <Stack gap="md">
          <div className={styles.toolbar}>
            <div className={styles.searchField}>
              <Input
                placeholder="Search modules, paths, or layers..."
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value)
                  setCurrentPage(1)
                }}
                aria-label="Search modules"
              />
            </div>

            <div className={styles.filterField}>
              <Select
                options={LAYER_FILTER_OPTIONS}
                value={selectedLayer}
                onChange={(event) => {
                  setSelectedLayer(event.target.value)
                  setCurrentPage(1)
                }}
                aria-label="Filter by layer"
              />
            </div>
          </div>

          {filteredModules.length === 0 ? (
            <EmptyState
              title="No matching modules"
              description="Try clearing your search query or switching the layer filter."
              action={
                <Button variant="outline" size="sm" onClick={handleClearFilters}>
                  Clear Filters
                </Button>
              }
            />
          ) : (
            <>
              <Table
                columns={tableColumns}
                data={paginatedModules}
                rowKey={(row) => row.id}
              />

              <div className={styles.tableFooter}>
                <Text size="xs" tone="muted">
                  Showing {(safePage - 1) * PAGE_SIZE + 1}–
                  {Math.min(safePage * PAGE_SIZE, filteredModules.length)} of{' '}
                  {filteredModules.length} modules
                </Text>
                <Pagination
                  currentPage={safePage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            </>
          )}
        </Stack>
      ),
    },
    {
      id: 'architecture',
      label: 'Bundle & Config',
      count: BUNDLE_CHUNKS.length,
      content: (
        <Grid columns={2} gap="lg">
          <Card>
            <CardHeader>
              <Heading level={5}>Lazy Code-Split Chunks</Heading>
              <Badge variant="outline">Vite 8</Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="sm">
                {BUNDLE_CHUNKS.map((item) => (
                  <Stack
                    key={item.chunk}
                    direction="row"
                    justify="between"
                    align="center"
                    gap="sm"
                  >
                    <Stack gap="none">
                      <Text size="sm" weight="medium">
                        {item.chunk}
                      </Text>
                      <Text size="xs" tone="muted">
                        Raw: {item.size} • Gzip: {item.gzip}
                      </Text>
                    </Stack>
                    <Badge variant={item.mode === 'Lazy' ? 'info' : 'default'}>
                      {item.mode}
                    </Badge>
                  </Stack>
                ))}
              </Stack>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <Heading level={5}>Workspace Settings</Heading>
              <Badge variant="outline">{env.APP_ENV}</Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="md">
                <Switch
                  label="Show live status toast alerts"
                  checked={liveAlerts}
                  onChange={(event) => {
                    setLiveAlerts(event.target.checked)
                    pushActivity(
                      'Alert preference changed',
                      `Live alerts ${event.target.checked ? 'enabled' : 'paused'}`
                    )
                  }}
                />
                <Stack gap="xs">
                  <Text size="xs" tone="muted">
                    API Base URL: <code>{env.API_BASE_URL}</code>
                  </Text>
                  <Text size="xs" tone="muted">
                    Palette: <code>{palette}</code> ({theme} mode)
                  </Text>
                </Stack>
                <Button variant="secondary" size="sm" onClick={toggleTheme}>
                  Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
                </Button>
              </Stack>
            </CardBody>
          </Card>
        </Grid>
      ),
    },
    {
      id: 'activity',
      label: 'Activity Log',
      count: activities.length,
      content: (
        <Card>
          <CardHeader>
            <Heading level={5}>Recent Workspace Events</Heading>
            <Badge variant="outline">Session</Badge>
          </CardHeader>
          <CardBody>
            {activities.map((entry) => (
              <div key={entry.id} className={styles.activityItem}>
                <Stack gap="none">
                  <Text size="sm" weight="medium">
                    {entry.action}
                  </Text>
                  <Text size="xs" tone="secondary">
                    {entry.detail}
                  </Text>
                </Stack>
                <Text size="xs" tone="muted">
                  {entry.timestamp}
                </Text>
              </div>
            ))}
          </CardBody>
        </Card>
      ),
    },
  ]

  return (
    <MainLayout
      headerProps={{
        brand: env.APP_NAME,
        onNavigate: (href) => navigate(href),
        navItems: [
          { label: 'Demo Hub', href: '/demo' },
          { label: 'Website', href: '/demo/website' },
          { label: 'Dashboard', href: '/demo/dashboard', active: true },
          { label: 'Docs', href: '/docs' },
        ],
        actions: (
          <Stack direction="row" gap="sm" align="center">
            <ThemeSwitcher />
            {isAuthenticated && user ? (
              <Dropdown
                align="right"
                trigger={
                  <Button variant="ghost" size="sm" className={styles.headerAuth}>
                    <Avatar name={user.name} size="sm" />
                    <span>{user.name}</span>
                  </Button>
                }
                items={[
                  {
                    id: 'profile',
                    label: user.email,
                    disabled: true,
                  },
                  {
                    id: 'logout',
                    label: 'Sign out',
                    danger: true,
                    onSelect: () => {
                      logout()
                      showToast({
                        title: 'Signed out',
                        message: 'Session cleared successfully.',
                        variant: 'info',
                      })
                    },
                  },
                ]}
              />
            ) : (
              <Button
                size="sm"
                variant="outline"
                className={styles.headerAuth}
                onClick={() => navigate('/login')}
              >
                Sign In
              </Button>
            )}
          </Stack>
        ),
      }}
      sidebarProps={{
        title: 'Workspace',
        groups: SIDEBAR_GROUPS,
        onNavigate: (href) => navigate(href),
        footer: (
          <div className={styles.sidebarFooterNote}>
            Free Boilerplate • {palette} ({theme})
          </div>
        ),
      }}
      footerProps={{
        brand: env.APP_NAME,
        description: 'App workspace shell powered by MainLayout, Sidebar, Table, Modal, and Toast.',
        onNavigate: (href) => navigate(href),
        links: [
          { label: 'Demo Hub', href: '/demo' },
          { label: 'Website Demo', href: '/demo/website' },
          { label: 'Documentation', href: '/docs' },
        ],
      }}
    >
      <Stack gap="lg">
        <Breadcrumb
          items={[
            { label: 'Demo', href: '/demo' },
            { label: 'Dashboard' },
          ]}
        />

        <Stack direction="row" justify="between" align="center" wrap gap="md">
          <Stack gap="xs">
            <Heading level={1}>Engineering Workspace</Heading>
            <Text tone="secondary">
              Interactive dashboard template demonstrating Sidebar navigation, filtering, pagination, modals, and live state.
            </Text>
          </Stack>

          <Stack direction="row" gap="sm" wrap>
            <Button
              variant="outline"
              onClick={() => {
                pushActivity('Snapshot exported', `${modules.length} modules summarized`)
                showToast({
                  title: 'Snapshot ready',
                  message: `Exported summary for ${modules.length} workspace modules.`,
                  variant: 'success',
                })
              }}
            >
              Export Summary
            </Button>
            <Button onClick={() => setIsAddModalOpen(true)}>+ New Module</Button>
          </Stack>
        </Stack>

        <Alert variant="info" title="Interactive Workspace Demo">
          Try filtering modules, toggling status actions, adding a new module, or switching themes from the top bar.
        </Alert>

        <Grid columns={4} gap="md">
          <Card>
            <CardHeader>
              <Heading level={6}>Workspace Modules</Heading>
              <Badge variant="outline">Typed</Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="xs">
                <div className={styles.kpiValue}>{modules.length}</div>
                <Text size="xs" tone="secondary">
                  {modules.filter((m) => m.status === 'Active').length} active in shell
                </Text>
              </Stack>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <Heading level={6}>Active Theme</Heading>
              <Badge variant="solid">{theme}</Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="xs">
                <div className={styles.kpiValue}>
                  {palette.charAt(0).toUpperCase() + palette.slice(1)}
                </div>
                <Text size="xs" tone="secondary">
                  Persisted via ThemeProvider
                </Text>
              </Stack>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <Heading level={6}>Landing Gzip</Heading>
              <Badge variant="success">Fast</Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="xs">
                <div className={styles.kpiValue}>99.9 kB</div>
                <Text size="xs" tone="secondary">
                  Code-split secondary routes
                </Text>
              </Stack>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <Heading level={6}>Auth Session</Heading>
              <Badge variant={isAuthenticated ? 'success' : 'outline'}>
                {isAuthenticated ? 'Signed In' : 'Guest'}
              </Badge>
            </CardHeader>
            <CardBody>
              <Stack gap="xs">
                <div className={styles.kpiValue}>
                  {isAuthenticated && user ? user.name : 'Public'}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/login')}
                >
                  {isAuthenticated ? 'Switch Account →' : 'Test Login Flow →'}
                </Button>
              </Stack>
            </CardBody>
          </Card>
        </Grid>

        <Tabs items={workspaceTabs} defaultActiveId="modules" variant="pills" />
      </Stack>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false)
          setFormError('')
        }}
        title="Register Workspace Module"
        size="md"
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setIsAddModalOpen(false)
                setFormError('')
              }}
            >
              Cancel
            </Button>
            <Button type="submit" form="add-module-form">
              Add Module
            </Button>
          </>
        }
      >
        <form id="add-module-form" className={styles.modalForm} onSubmit={handleCreateModule}>
          <Input
            label="Module Name"
            placeholder="e.g. AnalyticsChart"
            value={newName}
            onChange={(event) => {
              setNewName(event.target.value)
              if (formError) setFormError('')
            }}
            required
          />
          <Input
            label="Source Path"
            placeholder="e.g. src/components/ui/AnalyticsChart"
            value={newPath}
            onChange={(event) => {
              setNewPath(event.target.value)
              if (formError) setFormError('')
            }}
            required
          />
          <Select
            label="Architecture Layer"
            options={NEW_LAYER_OPTIONS}
            value={newLayer}
            onChange={(event) => setNewLayer(event.target.value as ModuleLayer)}
          />
          <Select
            label="Initial Status"
            options={STATUS_OPTIONS}
            value={newStatus}
            onChange={(event) => setNewStatus(event.target.value as ModuleStatus)}
          />
          {formError && (
            <Text size="xs" tone="primary">
              {formError}
            </Text>
          )}
        </form>
      </Modal>
    </MainLayout>
  )
}
