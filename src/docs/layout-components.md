# Layout Components

Import all layout shells and structural primitives from `@/components/layout` (defined in `src/components/layout/`).

```tsx
import {
  AnnouncementBanner,
  AuthLayout,
  Container,
  Divider,
  Footer,
  Grid,
  Header,
  HeroBanner,
  MainLayout,
  Section,
  Sidebar,
  Stack,
} from '@/components/layout'
```

---

## 1. `MainLayout`

- **Why**: Gives every page a unified full-height (`100vh`) shell with sticky `Header`, optional `AnnouncementBanner`, optional responsive `Sidebar`, `<main>`, and sticky-bottom `Footer`.
- **Where**: `src/components/layout/MainLayout/MainLayout.tsx` — wrap top-level pages (`/demo/website`, `/demo/dashboard`, `/docs`).

### Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | — | Page body content |
| `bannerProps` | `AnnouncementBannerProps` | `undefined` | Renders a top `AnnouncementBanner` above `Header` |
| `headerProps` | `Omit<HeaderProps, 'showMenuButton' \| 'isMenuOpen' \| 'onMenuToggle'>` | `undefined` | Props forwarded to `Header` |
| `sidebarProps` | `Omit<SidebarProps, 'isOpen' \| 'onClose'>` | `undefined` | Enables collapsible `Sidebar` (for dashboards/docs) |
| `footerProps` | `FooterProps` | `undefined` | Props forwarded to `Footer` |
| `hideHeader` | `boolean` | `false` | Hides top header |
| `hideFooter` | `boolean` | `false` | Hides bottom footer |
| `contained` | `boolean` | `true` | Wraps `children` in `<Container>` (`false` for full-bleed websites) |
| `containerSize` | `'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl' \| 'full'` | `'xl'` | Max width of inner container |

### How & Sample Props

```tsx
// Website View (no sidebar, full-bleed hero & sections)
<MainLayout
  contained={false}
  bannerProps={{ badge: 'New', message: 'v1.0 launched!' }}
  headerProps={{ brand: 'MySite', navItems: [{ label: 'Docs', href: '/docs' }] }}
  footerProps={{ brand: 'MySite' }}
>
  <HeroBanner title="Welcome" />
</MainLayout>

// Dashboard View (with sidebar + contained body)
<MainLayout
  headerProps={{ brand: 'Admin' }}
  sidebarProps={{ groups: [{ title: 'Menu', items: [{ label: 'Overview', href: '/' }] }] }}
>
  <DashboardContent />
</MainLayout>
```

---

## 2. `Header`

- **Why**: Provides a sticky blurred top navigation bar that automatically switches between desktop links and a mobile drawer (when no sidebar controls it).
- **Where**: `src/components/layout/Header/Header.tsx`.

### Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `brand` | `ReactNode` | `'Boilerplate'` | Left-side brand title or logo |
| `navItems` | `{ label: string; href: string; active?: boolean }[]` | `[]` | Top navigation links |
| `actions` | `ReactNode` | `undefined` | Right-side buttons/theme toggle/avatar |
| `sticky` | `boolean` | `true` | Sticks bar to `top: 0` with backdrop blur |
| `containerSize` | `ContainerSize` | `'xl'` | Inner alignment width |
| `showMenuButton` | `boolean` | `false` | Forces mobile menu button (auto-enabled when `navItems` exist) |
| `isMenuOpen` | `boolean` | `false` | Controlled mobile menu state (used by `MainLayout` with `Sidebar`) |
| `onMenuToggle` | `() => void` | `undefined` | Controlled toggle handler |
| `onNavigate` | `(href: string) => void` | `undefined` | Intercepts link clicks for SPA `navigate(href)` |

---

## 3. `Sidebar`

- **Why**: Renders grouped vertical navigation that sticks on desktop (`>= 1024px`) and becomes a slide-over drawer with `Escape` & backdrop dismissal on mobile.
- **Where**: `src/components/layout/Sidebar/Sidebar.tsx`.

### Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `groups` | `{ title?: string; items: { label: string; href: string; icon?: ReactNode; active?: boolean }[] }[]` | — | Grouped navigation sections |
| `isOpen` | `boolean` | `false` | Controls mobile drawer open state |
| `collapsed` | `boolean` | `false` | Shrinks desktop sidebar to icon-only rail (`4.5rem`) |
| `onClose` | `() => void` | `undefined` | Called on backdrop click, Escape key, or link click |
| `onNavigate` | `(href: string) => void` | `undefined` | SPA navigation callback |
| `title` | `ReactNode` | `'Menu'` | Mobile drawer header title |
| `footer` | `ReactNode` | `undefined` | Bottom slot inside sidebar |

---

## 4. `Footer`

- **Why**: Standardized bottom band for brand info, quick links, and copyright text.
- **Where**: `src/components/layout/Footer/Footer.tsx`.

### Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `brand` | `ReactNode` | `'Boilerplate'` | Footer title/brand |
| `description` | `string` | `undefined` | Short summary under brand |
| `links` | `{ label: string; href: string }[]` | `[]` | Horizontal footer navigation links |
| `copyright` | `string` | Auto-generated year | Custom copyright line |
| `rightSlot` | `ReactNode` | `undefined` | Optional right-aligned element in bottom bar |
| `containerSize` | `ContainerSize` | `'xl'` | Inner max-width |

---

## 5. `AuthLayout`

- **Why**: Centers authentication or focused single-card screens cleanly without topbar/sidebar noise.
- **Where**: `src/components/layout/AuthLayout/AuthLayout.tsx` — used in `LoginPage` and `NotFoundPage`.

### Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | — | Form or card body |
| `title` | `string` | — | Main card heading (`<h1>`) |
| `subtitle` | `string` | `undefined` | Supporting description |
| `brand` | `ReactNode` | `undefined` | Small uppercase brand label at top |
| `footer` | `ReactNode` | `undefined` | Bottom helper text or link |

---

## 6. `AnnouncementBanner`

- **Why**: Displays release notices, alerts, or promotions right above the `Header`, with optional dismissal saved to `localStorage`.
- **Where**: `src/components/layout/AnnouncementBanner/AnnouncementBanner.tsx`.

### Props & Sample

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `message` | `ReactNode` | — | Banner message text |
| `badge` | `string` | `undefined` | Pill label (e.g., `'New'`) |
| `action` | `{ label: string; href?: string; onClick?: () => void }` | `undefined` | Inline underlined action link/button |
| `variant` | `'contrast' \| 'subtle' \| 'info' \| 'warning'` | `'contrast'` | Visual style (`contrast` = high-contrast monochrome bar) |
| `dismissible` | `boolean` | `true` | Shows close (`×`) button |
| `storageKey` | `string` | `undefined` | If set, remembers dismissal in `localStorage` |

```tsx
<AnnouncementBanner
  badge="Release"
  variant="contrast"
  message="Boilerplate v1.0 with Markdown Docs is live."
  action={{ label: 'Explore Docs', href: '/docs' }}
  storageKey="banner_v1_dismissed"
/>
```

---

## 7. `HeroBanner`

- **Why**: Creates a bold landing-page or marketing header with optional side showcase panel (`aside`).
- **Where**: `src/components/layout/HeroBanner/HeroBanner.tsx`.

### Props & Sample

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` | `string` | — | Responsive clamp display headline |
| `subtitle` | `string` | `undefined` | Lead paragraph |
| `badge` | `string` | `undefined` | Top eyebrow pill |
| `actions` | `ReactNode` | `undefined` | Primary/secondary CTA buttons |
| `aside` | `ReactNode` | `undefined` | Optional right column card/media (forces left text align) |
| `variant` | `'default' \| 'subtle' \| 'inverted'` | `'subtle'` | `inverted` renders dark contrast section |
| `align` | `'left' \| 'center'` | `'left'` | Text alignment when no `aside` is passed |

```tsx
<HeroBanner
  variant="inverted"
  align="center"
  badge="Monochrome UI"
  title="Ship fast with zero clutter."
  subtitle="Accessible layout and UI primitives styled with pure CSS tokens."
  actions={<Button size="lg">Get Started</Button>}
/>
```

---

## 8. Structural Primitives (`Container`, `Section`, `Stack`, `Grid`, `Divider`)

| Component | Where | Key Props (with Defaults) | Sample Usage |
| :--- | :--- | :--- | :--- |
| **`Container`** | `layout/Container/Container.tsx` | `size='xl'`, `noPadding=false` | `<Container size="lg">{children}</Container>` |
| **`Section`** | `layout/Section/Section.tsx` | `spacing='md'` (`none\|sm\|md\|lg\|xl`), `surface='primary'` (`primary\|secondary\|tertiary`), `bordered=false`, `contained=true`, `containerSize='xl'` (includes `scroll-margin-top: 4.5rem` & responsive mobile padding) | `<Section spacing="lg" surface="secondary" bordered>...</Section>` |
| **`Stack`** | `layout/Stack/Stack.tsx` | `direction='column'` (`row\|column`), `gap='md'` (`none\|xs\|sm\|md\|lg\|xl\|2xl`), `align='stretch'`, `justify='start'`, `wrap=false` | `<Stack direction="row" gap="sm" align="center" wrap>...</Stack>` |
| **`Grid`** | `layout/Grid/Grid.tsx` | `columns=3` (`1\|2\|3\|4\|'auto'`), `gap='md'` (`none\|xs\|sm\|md\|lg\|xl`), `minItemWidth` (used with `columns="auto"`) | `<Grid columns="auto" minItemWidth="280px" gap="lg">...</Grid>` |
| **`Divider`** | `layout/Divider/Divider.tsx` | `orientation='horizontal'`, `spacing='md'` (`none\|sm\|md\|lg`), `strong=false`, `label?: string` | `<Divider label="OR" spacing="md" />` |
