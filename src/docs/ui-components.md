# UI Components

All 23 monochrome UI components are located under `src/components/ui/` and re-exported from `@/components/ui`.

```tsx
import {
  Alert, Avatar, Badge, Breadcrumb, Button,
  Card, CardHeader, CardBody, CardFooter,
  Checkbox, Dropdown, EmptyState, Heading, Input,
  Modal, Pagination, Radio, RadioGroup, Select,
  Skeleton, Spinner, Switch, Table, Tabs, Text,
  Textarea, Toast, ToastContainer, Tooltip,
} from '@/components/ui'
```

---

## 1. Actions & Form Controls

### `Button` (`ui/Button/Button.tsx`)
- **Why**: Consistent click/submit actions with built-in loading spinner, disabled state, and keyboard focus rings.
- **Where**: Forms, modals, toolbars, cards, and hero CTAs.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height & padding preset |
| `fullWidth` | `boolean` | `false` | Expands to `100%` width |
| `loading` | `boolean` | `false` | Shows spinner & disables button |
| `leftIcon` / `rightIcon` | `ReactNode` | `undefined` | Optional leading/trailing icons |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native HTML button type |

```tsx
<Button variant="primary" size="md" loading={isSaving} onClick={handleSave}>
  Save Changes
</Button>
```

---

### `Input` (`ui/Input/Input.tsx`) & `Textarea` (`ui/Textarea/Textarea.tsx`)
- **Why**: Auto-wires `<label>` `htmlFor` + `aria-invalid` + `aria-describedby` using `useId()` for accessible validation and helper hints.
- **Where**: Login forms, search bars, settings, and data entry modals.

| Component | Props (with Defaults) | Sample Usage |
| :--- | :--- | :--- |
| **`Input`** | `label?`, `helperText?`, `error?`, `leftIcon?`, `rightIcon?`, `required?`, plus all native `<input>` props | `<Input label="Email" type="email" error={errors.email} required />` |
| **`Textarea`** | `label?`, `helperText?`, `error?`, `required?`, plus all native `<textarea>` props | `<Textarea label="Bio" helperText="Max 200 chars" rows={4} />` |

---

### `Select` (`ui/Select/Select.tsx`)
- **Why**: Styled monochrome `<select>` dropdown with chevron indicator, placeholder option, label, and error state.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `options` | `{ label: string; value: string; disabled?: boolean }[]` | — | Dropdown options |
| `placeholder` | `string` | `undefined` | Disabled default prompt option |
| `label` / `helperText` / `error` | `string` | `undefined` | Field label & messages |

```tsx
<Select
  label="Role"
  placeholder="Select a role"
  value={role}
  onChange={(e) => setRole(e.target.value)}
  options={[
    { label: 'Admin', value: 'admin' },
    { label: 'Member', value: 'member' },
  ]}
/>
```

---

### `Checkbox`, `Radio`, `RadioGroup` & `Switch`

| Component | Where | Key Props | Sample Usage |
| :--- | :--- | :--- | :--- |
| **`Checkbox`** | `ui/Checkbox/Checkbox.tsx` | `label?`, `description?`, `disabled=false`, + input props | `<Checkbox label="Remember me" checked={keep} onChange={...} />` |
| **`Radio`** | `ui/Radio/Radio.tsx` | `label` (required), `disabled=false`, + input props | `<Radio name="plan" label="Pro" value="pro" />` |
| **`RadioGroup`** | `ui/Radio/Radio.tsx` | `name`, `label?`, `options: RadioOption[]`, `value?`, `onChange?: (val) => void`, `direction='column' \| 'row'` | `<RadioGroup name="tier" direction="row" options={opts} value={tier} onChange={setTier} />` |
| **`Switch`** | `ui/Switch/Switch.tsx` | `label?`, `disabled=false`, + input props (`role="switch"`) | `<Switch label="Dark Mode" checked={isDark} onChange={toggle} />` |

---

## 2. Data Display & Typography

### `Card` (`ui/Card/Card.tsx`)
- **Why**: Surfaces related content cleanly with `CardHeader`, `CardBody`, and `CardFooter` subcomponents.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `elevated` | `boolean` | `false` | Adds `--shadow-md` |
| `interactive` | `boolean` | `false` | Adds subtle hover lift & stronger border |

```tsx
<Card elevated interactive>
  <CardHeader><Heading level={5}>Monthly Usage</Heading></CardHeader>
  <CardBody><Text tone="secondary">1,240 active requests</Text></CardBody>
  <CardFooter><Button size="sm">View Report</Button></CardFooter>
</Card>
```

---

### `Badge` (`ui/Badge/Badge.tsx`)
- **Why**: Compact pill tags for status labels, skills, or counts.
- **Props**: `variant?: 'default' | 'solid' | 'outline' | 'success' | 'warning' | 'error' | 'info'` (`'default'`).

```tsx
<Badge variant="solid">Active</Badge>
<Badge variant="success">Verified</Badge>
```

---

### `Avatar` (`ui/Avatar/Avatar.tsx`)
- **Why**: Displays user profile photos and gracefully falls back to initials if `src` is omitted or fails to load.
- **Props**: `src?`, `alt?`, `name?`, `size?: 'sm' | 'md' | 'lg'` (`'md'`).

```tsx
<Avatar name="Alex Rivera" size="md" />
```

---

### `Heading` & `Text` (`ui/Typography/Typography.tsx`)
- **Why**: Enforces consistent typographic hierarchy tied directly to `--text-*`, `--font-display`, and `--color-text-*`.

| Component | Props (with Defaults) | Sample Usage |
| :--- | :--- | :--- |
| **`Heading`** | `level?: 1 \| 2 \| 3 \| 4 \| 5 \| 6` (`2`) | `<Heading level={1}>Dashboard</Heading>` |
| **`Text`** | `as?: 'p' \| 'span' \| 'div'` (`'p'`), `size?: 'xs' \| 'sm' \| 'base' \| 'lg'` (`'base'`), `tone?: 'primary' \| 'secondary' \| 'muted'` (`'primary'`), `weight?: 'regular' \| 'medium' \| 'semibold' \| 'bold'` (`'regular'`) | `<Text size="sm" tone="secondary">Muted helper copy</Text>` |

---

### `Table` (`ui/Table/Table.tsx`)
- **Why**: Strongly typed generic table with responsive horizontal scroll, row hover states, custom cell renderers, and empty state message.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `columns` | `{ key: string; header: string; render?: (row: T) => ReactNode }[]` | — | Column definitions |
| `data` | `T[]` | — | Array of row objects |
| `rowKey` | `(row: T, index: number) => string \| number` | Index fallback | Unique key extractor |
| `emptyMessage` | `string` | `'No records available.'` | Displayed when `data.length === 0` |

```tsx
<Table
  columns={[
    { key: 'name', header: 'User' },
    { key: 'role', header: 'Role', render: (r) => <Badge>{r.role}</Badge> },
  ]}
  data={users}
  rowKey={(u) => u.id}
/>
```

---

## 3. Feedback & Loading States

| Component | Where | Key Props (with Defaults) | Sample Usage |
| :--- | :--- | :--- | :--- |
| **`Alert`** | `ui/Alert/Alert.tsx` | `variant='info'` (`info\|success\|warning\|error`), `title?`, `onDismiss?` | `<Alert variant="error" title="Failed" onDismiss={clear}>Try again.</Alert>` |
| **`Spinner`** | `ui/Spinner/Spinner.tsx` | `size='md'` (`sm\|md\|lg`), `label='Loading'` | `<Spinner size="lg" />` |
| **`Skeleton`** | `ui/Skeleton/Skeleton.tsx` | `variant='text'` (`text\|circle\|rect`), `width?`, `height?` | `<Skeleton variant="rect" height="120px" />` |
| **`Toast` / `ToastContainer`** | `ui/Toast/Toast.tsx` | Controlled via `useToast()` (`showToast`, `dismissToast`) | Usually rendered automatically by `ToastProvider` |
| **`EmptyState`** | `ui/EmptyState/EmptyState.tsx` | `title`, `description?`, `icon?`, `action?` | `<EmptyState title="No items" action={<Button>Add Item</Button>} />` |

---

## 4. Overlays & Navigation Helpers

### `Modal` (`ui/Modal/Modal.tsx`)
- **Why**: Accessible dialog overlay (`role="dialog"`, `aria-modal="true"`) with `Escape` key dismissal, backdrop click dismissal, and automatic body scroll-lock while open.

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `isOpen` | `boolean` | — | Controls modal visibility |
| `onClose` | `() => void` | — | Close callback |
| `title` | `string` | `undefined` | Dialog title + close button row |
| `footer` | `ReactNode` | `undefined` | Bottom action bar |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Dialog max-width (`xl` = `60rem`) |
| `closeOnBackdrop` | `boolean` | `true` | Closes when clicking dark backdrop |

### `Dropdown` (`ui/Dropdown/Dropdown.tsx`)
- **Why**: Action menu with automatic outside-click and `Escape` dismissal, active row highlight + checkmark indicator, and keyboard focus styling.
- **Props**: `trigger: ReactNode`, `items: { id, label, icon?, active?, danger?, disabled?, onSelect? }[]`, `align?: 'left' | 'right'` (`'left'`).

### `Tabs` (`ui/Tabs/Tabs.tsx`)
- **Why**: Switches sub-views cleanly in controlled (`activeId` + `onChange`) or uncontrolled (`defaultActiveId`) mode, with mobile-friendly responsive wrapping.
- **Props**: `items: { id: string; label: string; count?: string | number; content: ReactNode; disabled?: boolean }[]`, `variant?: 'underline' | 'segmented' | 'pills'` (`'underline'`), `defaultActiveId?`, `activeId?`, `onChange?`.

### `Breadcrumb`, `Pagination` & `Tooltip`

| Component | Where | Key Props | Sample Usage |
| :--- | :--- | :--- | :--- |
| **`Breadcrumb`** | `ui/Breadcrumb/Breadcrumb.tsx` | `items: { label: string; href?: string }[]`, `separator='/'` | `<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Docs' }]} />` |
| **`Pagination`** | `ui/Pagination/Pagination.tsx` | `currentPage`, `totalPages`, `onPageChange: (page) => void` | `<Pagination currentPage={page} totalPages={5} onPageChange={setPage} />` |
| **`Tooltip`** | `ui/Tooltip/Tooltip.tsx` | `content: string`, `children`, `position='top'` (`top\|bottom\|left\|right`) | `<Tooltip content="Copy link"><Button>Copy</Button></Tooltip>` |
