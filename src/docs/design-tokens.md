# Design Tokens & CSS Reset

## Why Use Centralized Tokens?

Hardcoding hex colors (`#000000`, `#f5f5f5`) and arbitrary pixel margins across components makes dark mode and visual updates painful. By referencing CSS variables from `src/styles/variables.css`, updating one token updates every layout and UI component globally.

---

## Where Tokens & Reset Are Defined

- **Global CSS Reset**: `src/index.css` (loaded right after variables in `src/main.tsx`)
  - Applies `box-sizing: border-box`, resets margins/list styles, sets responsive media (`max-width: 100%`), inherits form fonts, enables smooth scrolling (respecting `prefers-reduced-motion`), applies `[id] { scroll-margin-top: 4.5rem; }` for sticky-header anchor clearance, and isolates `#root`.
- **Design Tokens**: `src/styles/variables.css`
  - Defines `:root` (Light Mode) and `[data-theme="dark"]` (Dark Mode) overrides.

---

## How to Use Tokens in CSS Modules

Reference variables directly inside any `.module.css` file:

```css
.panel {
  background-color: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  box-shadow: var(--shadow-md);
  font-size: var(--text-sm);
}
```

---

## Theme Switching (4 Palettes + Light/Dark)

`ThemeProvider` controls both `data-theme="light" | "dark"` and `data-palette="indigo" | "cobalt" | "emerald" | "obsidian"` on `<html>`:

```tsx
import { useTheme } from '@/context'
import { Button } from '@/components/ui'

export function ThemeControls() {
  const { theme, toggleTheme, palette, setPalette } = useTheme()
  return (
    <>
      <Button onClick={() => setPalette('cobalt')}>Cobalt ({palette})</Button>
      <Button onClick={toggleTheme}>Mode: {theme}</Button>
    </>
  )
}
```

| Palette ID | Accent (Light) | Accent (Dark) | Aesthetic |
| :--- | :--- | :--- | :--- |
| **`obsidian`** *(Default)* | `#09090b` | `#fafafa` | Pure High-Contrast Monochrome |
| **`indigo`** | `#4338ca` | `#6366f1` | Zinc + Refined Slate-Indigo |
| **`cobalt`** | `#1d4ed8` | `#3b82f6` | Crisp Slate + Deep Cobalt |
| **`emerald`** | `#047857` | `#10b981` | Cool Slate + Pine Emerald |

---

## Complete Token Reference

### 1. Color Palette (Monochrome & Slate Defaults)

| Token Group | Variables | Light Default | Dark (`[data-theme="dark"]`) |
| :--- | :--- | :--- | :--- |
| **Primary Scale** | `--color-primary-50` .. `--color-primary-950`, `--color-primary` | `#eef2ff` $\rightarrow$ `#1e1b4b` (overridden per palette) | Inherited scale |
| **Secondary Scale** | `--color-secondary-50` .. `--color-secondary-900`, `--color-secondary` | `#fafafa` $\rightarrow$ `#18181b` | Inherited scale |
| **Page Backgrounds** | `--color-bg-primary`, `--color-bg-secondary`, `--color-bg-tertiary` | `#ffffff`, stepped neutral (`neutral-100`/`200` mix) | `#09090b`, stepped deep neutral (`neutral-900`/`950`), `#27272a` |
| **Card Surfaces** | `--color-surface`, `--color-surface-elevated` | `#ffffff`, `#ffffff` | Elevated `neutral-800`/`900` mix, `#27272a` |
| **Text Colors** | `--color-text-primary`, `--color-text-secondary`, `--color-text-muted`, `--color-text-inverse` | `#09090b`, `#52525b`, `#a1a1aa`, `#ffffff` | `#fafafa`, `#d4d4d8`, `#71717a`, `#ffffff` (`#09090b` in `obsidian`, `#022c22` in `emerald`) |
| **Borders** | `--color-border`, `--color-border-strong` | `#e4e4e7`, `#d4d4d8` | `#27272a`, `#3f3f46` |
| **Interactive Accent** | `--color-accent`, `--color-accent-hover` | `#09090b`, `#27272a` (`obsidian`) | `#fafafa`, `#e4e4e7` (`obsidian`) |
| **Status Colors** | `--color-success`, `--color-warning`, `--color-error`, `--color-info` (plus `-bg`, `-border`, `-dark`) | Emerald, Amber, Red, Blue | Semantic feedback tokens |

### 2. Typography

| Category | Variables & Values |
| :--- | :--- |
| **Font Families** | `--font-sans` (`Inter`), `--font-display` (`Outfit`), `--font-mono` (`JetBrains Mono`) |
| **Font Sizes** | `--text-xs` (`12px`), `--text-sm` (`14px`), `--text-base` (`16px`), `--text-lg` (`18px`), `--text-xl` (`20px`), `--text-2xl` (`24px`), `--text-3xl` (`30px`), `--text-4xl` (`36px`), `--text-5xl` (`48px`) |
| **Font Weights** | `--font-regular` (`400`), `--font-medium` (`500`), `--font-semibold` (`600`), `--font-bold` (`700`), `--font-extrabold` (`800`) |
| **Line Heights** | `--leading-none` (`1`), `--leading-tight` (`1.25`), `--leading-snug` (`1.375`), `--leading-normal` (`1.5`), `--leading-relaxed` (`1.625`), `--leading-loose` (`2`) |
| **Letter Spacing** | `--tracking-tighter` (`-0.05em`), `--tracking-tight` (`-0.025em`), `--tracking-normal` (`0em`), `--tracking-wide` (`0.025em`), `--tracking-wider` (`0.05em`) |

### 3. Spacing, Radius, Shadows & Breakpoints

- **Spacing (`4px` grid)**: `--space-0`, `--space-px`, `--space-0-5` (`2px`), `--space-1` (`4px`), `--space-1-5` (`6px`), `--space-2` (`8px`), `--space-2-5` (`10px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`20px`), `--space-6` (`24px`), `--space-8` (`32px`), `--space-10` (`40px`), `--space-12` (`48px`), `--space-16` (`64px`), `--space-20` (`80px`), `--space-24` (`96px`).
- **Containers**: `--container-sm` (`640px`), `--container-md` (`768px`), `--container-lg` (`1024px`), `--container-xl` (`1280px`), `--container-2xl` (`1536px`).
- **Border Radius**: `--radius-none`, `--radius-xs` (`4px`), `--radius-sm` (`6px`), `--radius-md` (`8px`), `--radius-lg` (`12px`), `--radius-xl` (`16px`), `--radius-2xl` (`24px`), `--radius-full` (`9999px`).
- **Shadows**: `--shadow-none`, `--shadow-xs`, `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl`, `--shadow-2xl`, `--shadow-inner`, `--shadow-focus`.
- **Breakpoints** *(reference values for JS/media queries)*: `--bp-xs` (`480px`), `--bp-sm` (`640px`), `--bp-md` (`768px`), `--bp-lg` (`1024px`), `--bp-xl` (`1280px`), `--bp-2xl` (`1536px`).
- **Z-Index & Transitions**: `--z-base` (`0`), `--z-dropdown` (`100`), `--z-sticky` (`200`), `--z-overlay` (`300`), `--z-modal` (`400`), `--z-toast` (`500`); `--transition-fast` (`150ms`), `--transition-base` (`250ms`), `--transition-slow` (`350ms`).
