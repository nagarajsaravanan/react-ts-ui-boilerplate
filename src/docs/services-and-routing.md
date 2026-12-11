# Services, Utilities & Routing

## 1. Typed API Client (`src/services/apiClient.ts` $\rightarrow$ `@/services`)

- **Why**: Eliminates repetitive `fetch` headers, `JSON.stringify`, query-string concatenation, and manual `!response.ok` error checking.
- **Where**: Any feature service (`userService.ts`, `productService.ts`) or inside `useFetch()`.

### Features
- Automatically prepends `env.API_BASE_URL` (`VITE_API_BASE_URL`).
- Automatically reads `'app_auth_token'` from `storage` and attaches `Authorization: Bearer <token>`.
- Serializes query `params` cleanly (skipping `undefined` values).
- Handles `204 No Content` and parses error payloads into `ApiError(message, status, details)`.

### Methods & Usage

```ts
import { apiClient, ApiError } from '@/services'
import type { PaginatedResponse, User } from '@/types/common.types'

// GET with query params
const users = await apiClient.get<PaginatedResponse<User>>('/users', {
  params: { page: 1, limit: 20 },
})

// POST / PUT / PATCH / DELETE
const created = await apiClient.post<User>('/users', { name: 'Hari', email: 'hari@example.com' })
await apiClient.patch<User>(`/users/${created.id}`, { role: 'admin' })
await apiClient.delete(`/users/${created.id}`)
```

---

## 2. Utilities (`src/utils/` $\rightarrow$ `@/utils`)

| Utility | File | Signature | Purpose |
| :--- | :--- | :--- | :--- |
| **`cn`** | `utils/cn.ts` | `cn(...classes: ClassValue[])` | Joins conditional class names safely |
| **`formatDate`** | `utils/format.ts` | `formatDate(date, locale?, options?)` | Formats Date/ISO strings cleanly |
| **`formatCurrency`** | `utils/format.ts` | `formatCurrency(amount, currency = 'USD', locale?)` | Formats currency values |
| **`truncateText`** | `utils/format.ts` | `truncateText(text, maxLength)` | Shortens long strings with `...` |
| **`storage`** | `utils/storage.ts` | `storage.get<T>(key, fallback)`, `.set(key, val)`, `.remove(key)` | SSR-safe JSON `localStorage` helper |

---

## 3. Shared Types (`src/types/common.types.ts`)

- `ThemeMode`: `'light' | 'dark'`
- `ThemePalette`: `'indigo' | 'cobalt' | 'emerald' | 'obsidian'`
- `AsyncStatus`: `'idle' | 'loading' | 'success' | 'error'`
- `ApiResponse<T>`: `{ success: boolean; message: string; data: T }`
- `PaginatedResponse<T>`: `{ items: T[]; meta: PaginationMeta }`
- `User`: `{ id: string; name: string; email: string; role?: string; avatarUrl?: string }`

---

## 4. Routing & Route Guards (`src/routes/`)

Client-side routing uses `react-router-dom` inside `src/routes/AppRouter.tsx`, with `HomePage` loaded eagerly and secondary routes code-split via `React.lazy()` + `<Suspense>` (`Spinner` fallback):

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Portfolio page composed from `src/data/portfolio.ts` and `src/pages/HomePage/sections/` |
| `/demo` | `DemoHubPage` | Launcher with options for Website Demo, Dashboard Demo, and Docs |
| `/demo/website` | `WebsiteDemoPage` | User-facing frontend demo (`AnnouncementBanner`, `HeroBanner`, `Section`) |
| `/demo/dashboard` | `DashboardDemoPage` | App workspace demo (`Sidebar`, `Table`, `Tabs`, `Modal`, `Toast`) |
| `/docs` & `/docs/:slug` | `DocsPage` | Markdown documentation viewer |
| `/login` | `LoginPage` | Demo login screen (`AuthLayout` + `AuthContext`) |
| `*` | `NotFoundPage` | `404` page |

### Protecting Private Routes (`src/routes/ProtectedRoute.tsx`)

`ProtectedRoute` checks `isAuthenticated` from `useAuth()` and redirects guests to `/login` while preserving the original destination in `location.state.from`:

```tsx
import { ProtectedRoute } from '@/routes/ProtectedRoute'

<Route element={<ProtectedRoute />}>
  <Route path="/settings" element={<SettingsPage />} />
</Route>
```
