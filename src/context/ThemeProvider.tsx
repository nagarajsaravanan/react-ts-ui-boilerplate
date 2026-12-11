import { useCallback, useEffect, type ReactNode } from 'react'
import { useLocalStorage } from '@/hooks'
import type { ThemeMode, ThemePalette } from '@/types/common.types'
import { ThemeContext } from './theme.context'

const THEME_STORAGE_KEY = 'app_theme'
const PALETTE_STORAGE_KEY = 'app_palette'

export interface ThemeProviderProps {
  children: ReactNode
  defaultTheme?: ThemeMode
  defaultPalette?: ThemePalette
}

export function ThemeProvider({
  children,
  defaultTheme = 'light',
  defaultPalette = 'obsidian',
}: ThemeProviderProps) {
  const [theme, setTheme] = useLocalStorage<ThemeMode>(THEME_STORAGE_KEY, defaultTheme)
  const [palette, setPalette] = useLocalStorage<ThemePalette>(PALETTE_STORAGE_KEY, defaultPalette)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette)
  }, [palette])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [setTheme])

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        palette,
        setPalette,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
