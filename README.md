# React + TypeScript + Vite UI Boilerplate

A free, zero-runtime **React 19 + TypeScript + Vite 8** starter template featuring a 4-palette Light/Dark CSS custom-property design system, 23 accessible UI primitives, 12 responsive layout shells, custom hooks, global contexts, a typed API client, live Website & Dashboard demos, and a built-in Markdown `/docs` portal.

## Features

- **Zero Runtime CSS Overhead**: Pure CSS Modules + CSS custom properties (`src/styles/variables.css`) with modern CSS reset (`src/index.css`).
- **4 Executive Color Themes + Light/Dark Mode**: **Obsidian** *(default monochrome)*, **Indigo**, **Cobalt**, and **Emerald**, persisted via `ThemeProvider` and controlled by `ThemeSwitcher`.
- **12 Layout Primitives**: `MainLayout`, `AuthLayout`, `Header`, `Sidebar`, `Footer`, `AnnouncementBanner`, `HeroBanner`, `Container`, `Section`, `Stack`, `Grid`, `Divider`.
- **23 Accessible UI Components**: `Alert`, `Avatar`, `Badge`, `Breadcrumb`, `Button`, `Card`, `Checkbox`, `Dropdown`, `EmptyState`, `Input`, `Modal`, `Pagination`, `Radio`, `RadioGroup`, `Select`, `Skeleton`, `Spinner`, `Switch`, `Table`, `Tabs`, `Textarea`, `Toast`, `Tooltip`, `Typography`.
- **Hooks, Contexts & Typed Services**: `useDebounce`, `useFetch`, `useLocalStorage`, `useMediaQuery`, `useToggle`, `useClickOutside`, `ThemeProvider`, `ToastProvider`, `AuthProvider`, `ErrorBoundary`, and `apiClient`.
- **Lazy Route Code-Splitting**: Eager `/` root canvas with `React.lazy()` + `<Suspense>` splitting for `/demo/*`, `/docs/*`, and `/login`.
- **Integrated Markdown Docs (`/docs`)**: Interactive component & architecture documentation powered by `react-markdown` and `remark-gfm`.

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/nagarajsaravanan/react-ts-ui-boilerplate.git
cd react-ts-ui-boilerplate

# 2. Install dependencies
npm install

# 3. Configure environment variables (optional)
cp .env.example .env

# 4. Start development server
npm run dev
```

### Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build production bundle into `dist/` |
| `npm run lint` | Run ESLint across `.ts` and `.tsx` files |
| `npm run preview` | Preview the built `dist/` bundle locally |

## Routes

| Route | Description |
| :--- | :--- |
| `/` | Clean starter root canvas (`src/pages/HomePage/HomePage.tsx`) |
| `/demo` | Interactive hub linking to Website Demo, Dashboard Demo, and Docs |
| `/demo/website` | Full marketing/product site example (`HeroBanner`, `Tabs`, blueprints, FAQ) |
| `/demo/dashboard` | App workspace example (`Sidebar`, search/filter `Table`, `Pagination`, `Modal`) |
| `/docs` | Self-hosted Markdown documentation viewer |
| `/login` | Demo authentication view using `AuthLayout` and `AuthProvider` |

## Project Structure

```text
├── index.html
├── vite.config.ts
├── tsconfig.app.json
└── src/
    ├── components/
    │   ├── ErrorBoundary/          # Global React error fallback
    │   ├── ThemeSwitcher/          # Header palette & Light/Dark pill control
    │   ├── layout/                 # MainLayout, Header, Sidebar, HeroBanner, Grid, Stack...
    │   └── ui/                     # 23 reusable UI primitives
    ├── config/                     # Typed env wrapper (@/config/env)
    ├── context/                    # ThemeProvider, ToastProvider, AuthProvider
    ├── docs/                       # Markdown documentation files served at /docs
    ├── hooks/                      # Reusable React hooks
    ├── pages/                      # HomePage, DemoHubPage, WebsiteDemoPage, DashboardDemoPage, LoginPage, DocsPage
    ├── routes/                     # Lazy code-split AppRouter & ProtectedRoute
    ├── services/                   # Typed fetch apiClient & ApiError
    ├── styles/variables.css        # Theme palettes, typography, spacing, shadows, breakpoints
    ├── types/                      # Shared TypeScript interfaces
    └── utils/                      # Helper utilities (cn, formatting, storage)
```

## License

[MIT](./LICENSE)
