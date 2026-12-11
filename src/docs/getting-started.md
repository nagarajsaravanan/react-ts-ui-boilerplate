# Getting Started

A complete, production-ready **React 19 + TypeScript + Vite 8** boilerplate featuring a pure monochrome design system, responsive layout shells, 23 accessible UI components, custom hooks, global contexts, a typed API client, and this built-in `/docs` Markdown portal.

---

## Why This Boilerplate Exists

Starting a React project from scratch usually means spending hours re-building CSS resets, theme tokens, layouts, form controls, modals, toast notifications, hooks, and routing before writing a single feature.

This boilerplate gives you:
- **Zero UI library lock-in**: Every component lives inside `src/components/` using clean **CSS Modules** + **CSS Custom Properties**—no Tailwind or heavy runtime CSS-in-JS required.
- **Modular Portfolio & Reference Routes**: `/` (`HomePage.tsx`) renders the portfolio using typed data (`src/data/portfolio.ts`) and modular sections (`src/pages/HomePage/sections/`), while `/demo/website`, `/demo/dashboard`, and `/docs` stay cleanly separated as interactive references.
- **Type-Safe & Strict**: Configured with TypeScript strict checks (`noUnusedLocals`, `verbatimModuleSyntax`, `erasableSyntaxOnly`) and ESLint.

---

## Where Everything Lives

```text
boilder-plate/
├── .env.example                    # Template environment variables
├── index.html                      # Document entry point
├── vite.config.ts                  # Vite + @/* path alias config
├── tsconfig.app.json               # App TypeScript config with @/* alias
└── src/
    ├── components/
    │   ├── ErrorBoundary/          # Global React crash boundary
    │   ├── ThemeSwitcher/          # Unified light/dark + 4-palette header switcher
    │   ├── layout/                 # MainLayout, Header, Sidebar, Footer, Banners, Grid, Stack
    │   └── ui/                     # 23 reusable UI components (Button, Input, Card, Modal...)
    ├── config/
    │   └── env.ts                  # Typed wrapper around import.meta.env
    ├── context/                    # ThemeProvider, ToastProvider, AuthProvider
    ├── data/
    │   └── portfolio.ts            # Typed portfolio content & skill category groups
    ├── docs/                       # Markdown documentation files rendered at /docs
    ├── hooks/                      # useDebounce, useLocalStorage, useMediaQuery, useFetch...
    ├── pages/                      # HomePage (+ sections/), DemoHubPage, WebsiteDemoPage, DashboardDemoPage, LoginPage, DocsPage
    ├── routes/                     # Lazy code-split AppRouter & ProtectedRoute
    ├── services/                   # Typed fetch apiClient & ApiError
    ├── styles/
    │   └── variables.css           # Monochrome palette, typography, spacing, shadows, radii
    ├── types/
    │   └── common.types.ts         # Shared interfaces (User, ApiResponse, PaginatedResponse)
    ├── utils/                      # cn, formatDate, formatCurrency, truncateText, storage
    ├── index.css                   # Modern CSS reset
    └── main.tsx                    # Root mount (ErrorBoundary -> Theme -> Toast -> Auth -> App)
```

---

## How to Get Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` into `.env` at the project root:

```env
VITE_APP_NAME=Boilerplate App
VITE_API_BASE_URL=http://localhost:5000/api
VITE_APP_ENV=development
```

Access typed values anywhere via `@/config/env`:

```ts
import { env } from '@/config/env'

console.log(env.APP_NAME)     // "Boilerplate App"
console.log(env.API_BASE_URL) // "http://localhost:5000/api"
console.log(env.IS_DEV)       // boolean
```

### 3. Run & Build Commands

| Script | Command | Purpose |
| :--- | :--- | :--- |
| **Dev Server** | `npm run dev` | Starts Vite with Hot Module Replacement (HMR) |
| **Build** | `npm run build` | Runs `tsc -b && vite build` into `dist/` |
| **Lint** | `npm run lint` | Runs ESLint across all `.ts` / `.tsx` files |
| **Preview** | `npm run preview` | Serves the compiled `dist/` production bundle locally |

### 4. Use `@/` Path Aliases

Avoid fragile `../../../` relative imports—use `@/*` (mapped to `src/*`):

```tsx
import { MainLayout, Stack, Grid } from '@/components/layout'
import { Button, Card, Input } from '@/components/ui'
import { useTheme, useToast, useAuth } from '@/context'
import { useDebounce, useLocalStorage } from '@/hooks'
import { apiClient } from '@/services'
import { cn, formatCurrency } from '@/utils'
```
