# Hooks, Contexts & ErrorBoundary

## 1. Custom Hooks (`src/hooks/` $\rightarrow$ `@/hooks`)

### `useDebounce<T>(value: T, delayMs = 300): T`
- **Why**: Prevents firing search API calls or heavy filters on every single keystroke.
- **Where**: Search inputs and live filter bars (`DashboardDemoPage`).

```tsx
const [query, setQuery] = useState('')
const debouncedQuery = useDebounce(query, 300)
```

### `useLocalStorage<T>(key: string, initialValue: T)`
- **Why**: Syncs React state seamlessly with `window.localStorage` using safe JSON serialization.
- **Returns**: `[storedValue, setValue, removeValue] as const`.

```tsx
const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage('sidebar_collapsed', false)
```

### `useFetch<T>(fetcher: (signal: AbortSignal) => Promise<T>, enabled = true)`
- **Why**: Handles loading states, errors, `AbortController` cancellation on unmount, and manual `refetch()`.
- **Returns**: `{ data, error, status, isLoading, refetch }`.

```tsx
const fetchUsers = useCallback((signal: AbortSignal) => apiClient.get<User[]>('/users', { signal }), [])
const { data, isLoading, error, refetch } = useFetch(fetchUsers)
```

### `useMediaQuery(query: string): boolean`
- **Why**: Subscribes to responsive breakpoints in JS safely using React's `useSyncExternalStore`.

```tsx
const isDesktop = useMediaQuery('(min-width: 1024px)')
```

### `useToggle(initialState = false)`
- **Why**: Clean boolean state without writing repetitive `setOpen((prev) => !prev)` callbacks.
- **Returns**: `{ value, toggle, setTrue, setFalse, setValue }`.

### `useClickOutside(ref, handler, enabled = true)`
- **Why**: Triggers `handler()` when clicking or tapping outside a custom popover or drawer ref.

---

## 2. Context Providers (`src/context/` $\rightarrow$ `@/context`)

All three providers are mounted at the application root in `src/main.tsx`.

### `ThemeProvider` & `useTheme()`
- **Why**: Toggles Light/Dark mode (`defaultTheme = 'light'`) and 4 executive palettes (`obsidian` default, `indigo`, `cobalt`, `emerald`) globally, updating `<html data-theme="..." data-palette="...">` and persisting under `'app_theme'` & `'app_palette'`.
- **Values**: `{ theme: 'light' | 'dark', setTheme, toggleTheme, palette: 'indigo' | 'cobalt' | 'emerald' | 'obsidian', setPalette }`.

```tsx
const { theme, toggleTheme, palette, setPalette } = useTheme()
```

### `ToastProvider` & `useToast()`
- **Why**: Displays temporary non-blocking notifications anywhere in the app via `ToastContainer` without local state boilerplate.
- **Values**: `{ showToast, dismissToast, clearToasts }`.
- **`showToast` Options**: `{ title: string; message?: string; variant?: 'default' | 'info' | 'success' | 'warning' | 'error'; durationMs?: number }`.

```tsx
const { showToast } = useToast()

showToast({
  title: 'Profile Updated',
  message: 'Your settings have been saved.',
  variant: 'success',
  durationMs: 4000,
})
```

### `AuthProvider` & `useAuth()`
- **Why**: Holds authenticated user info and session token in `localStorage` (`'app_auth_user'`, `'app_auth_token'`) for login flows and `ProtectedRoute`.
- **Values**: `{ user, token, isAuthenticated, login, logout, updateUser }`.

---

## 3. `ErrorBoundary` (`src/components/ErrorBoundary/ErrorBoundary.tsx`)

- **Why**: Prevents a single runtime UI exception from white-screening the entire React app.
- **Where**: Wraps `<App />` in `src/main.tsx` (or wrap individual heavy widgets with an optional custom `fallback` prop).

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | — | Subtree protected by the boundary |
| `fallback` | `ReactNode` | Built-in monochrome error card | Custom crash fallback UI |
