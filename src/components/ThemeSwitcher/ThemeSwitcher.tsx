import { Dropdown, type DropdownItem } from '@/components/ui'
import { useTheme } from '@/context'
import type { ThemePalette } from '@/types/common.types'
import styles from './ThemeSwitcher.module.css'

interface PaletteMeta {
  id: ThemePalette
  label: string
  swatch: string
  darkSwatch?: string
}

const PALETTES: PaletteMeta[] = [
  { id: 'obsidian', label: 'Obsidian', swatch: '#09090b', darkSwatch: '#fafafa' },
  { id: 'indigo', label: 'Indigo', swatch: '#4338ca', darkSwatch: '#818cf8' },
  { id: 'cobalt', label: 'Cobalt', swatch: '#1d4ed8', darkSwatch: '#60a5fa' },
  { id: 'emerald', label: 'Emerald', swatch: '#047857', darkSwatch: '#34d399' },
]

export function ThemeSwitcher() {
  const { theme, toggleTheme, palette, setPalette } = useTheme()
  const activePalette = PALETTES.find((item) => item.id === palette) ?? PALETTES[0]
  const getSwatch = (item: PaletteMeta) =>
    theme === 'dark' ? (item.darkSwatch ?? item.swatch) : item.swatch

  const dropdownItems: DropdownItem[] = PALETTES.map((item) => ({
    id: item.id,
    label: item.label,
    active: item.id === palette,
    icon: (
      <span
        aria-hidden="true"
        className={styles.swatch}
        style={{ backgroundColor: getSwatch(item) }}
      />
    ),
    onSelect: () => setPalette(item.id),
  }))

  return (
    <div className={styles.switcher} role="group" aria-label="Theme settings">
      <Dropdown
        align="right"
        items={dropdownItems}
        trigger={
          <button
            type="button"
            className={styles.controlBtn}
            aria-label={`Theme color: ${activePalette.label}`}
          >
            <span
              aria-hidden="true"
              className={styles.swatch}
              style={{ backgroundColor: getSwatch(activePalette) }}
            />
            <span>{activePalette.label}</span>
            <svg
              className={styles.chevron}
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        }
      />

      <span className={styles.divider} aria-hidden="true" />

      <button
        type="button"
        className={styles.controlBtn}
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      >
        {theme === 'light' ? (
          <svg
            className={styles.modeIcon}
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        ) : (
          <svg
            className={styles.modeIcon}
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        )}
        <span className={styles.modeLabel}>
          {theme === 'light' ? 'Dark' : 'Light'}
        </span>
      </button>
    </div>
  )
}
