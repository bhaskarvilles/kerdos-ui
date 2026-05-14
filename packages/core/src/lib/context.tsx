/**
 * Kerdos UI Context Provider
 * Global theme and configuration context for Kerdos UI components
 */

'use client'

import * as React from 'react'

export type ThemeName = 'kerdos' | 'obsidian' | 'aurelius' | 'helios' | 'verdant'
export type ThemeMode = 'light' | 'dark' | 'system'

export interface KerdosTheme {
  /**
   * Current theme name
   */
  theme: ThemeName
  /**
   * Current theme mode (light/dark/system)
   */
  mode: ThemeMode
  /**
   * Resolved mode (light or dark, system resolved to actual)
   */
  resolvedMode: 'light' | 'dark'
  /**
   * Set the theme
   */
  setTheme: (theme: ThemeName) => void
  /**
   * Set the theme mode
   */
  setMode: (mode: ThemeMode) => void
  /**
   * Toggle between light and dark mode
   */
  toggleMode: () => void
}

const KerdosContext = React.createContext<KerdosTheme | undefined>(undefined)

export interface KerdosProviderProps {
  /**
   * Child components
   */
  children: React.ReactNode
  /**
   * Default theme name
   * @default 'kerdos'
   */
  defaultTheme?: ThemeName
  /**
   * Default theme mode
   * @default 'system'
   */
  defaultMode?: ThemeMode
  /**
   * Storage key for persisting theme preferences
   * @default 'kerdos-theme'
   */
  storageKey?: string
  /**
   * Disable theme persistence
   * @default false
   */
  disableStorage?: boolean
}

/**
 * Kerdos UI Provider Component
 * Wrap your app with this provider to enable theming
 *
 * @example
 * ```tsx
 * <KerdosProvider defaultTheme="kerdos" defaultMode="dark">
 *   <App />
 * </KerdosProvider>
 * ```
 */
export function KerdosProvider({
  children,
  defaultTheme = 'kerdos',
  defaultMode = 'system',
  storageKey = 'kerdos-theme',
  disableStorage = false,
}: KerdosProviderProps) {
  const [theme, setThemeState] = React.useState<ThemeName>(defaultTheme)
  const [mode, setModeState] = React.useState<ThemeMode>(defaultMode)
  const [resolvedMode, setResolvedMode] = React.useState<'light' | 'dark'>(
    'dark'
  )

  // Load theme from storage on mount
  React.useEffect(() => {
    if (disableStorage) return

    try {
      const stored = localStorage.getItem(storageKey)
      if (stored) {
        const { theme: storedTheme, mode: storedMode } = JSON.parse(stored)
        if (storedTheme) setThemeState(storedTheme)
        if (storedMode) setModeState(storedMode)
      }
    } catch (error) {
      console.error('Failed to load Kerdos theme from storage:', error)
    }
  }, [storageKey, disableStorage])

  // Resolve system theme
  React.useEffect(() => {
    if (mode !== 'system') {
      setResolvedMode(mode)
      return
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    setResolvedMode(mediaQuery.matches ? 'dark' : 'light')

    const handler = (e: MediaQueryListEvent) => {
      setResolvedMode(e.matches ? 'dark' : 'light')
    }

    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [mode])

  // Apply theme classes to document
  React.useEffect(() => {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(resolvedMode)

    // Remove all theme classes
    root.classList.remove(
      'theme-kerdos',
      'theme-obsidian',
      'theme-aurelius',
      'theme-helios',
      'theme-verdant'
    )

    // Add current theme class (except for default kerdos)
    if (theme !== 'kerdos') {
      root.classList.add(`theme-${theme}`)
    }
  }, [theme, resolvedMode])

  // Persist theme to storage
  React.useEffect(() => {
    if (disableStorage) return

    try {
      localStorage.setItem(storageKey, JSON.stringify({ theme, mode }))
    } catch (error) {
      console.error('Failed to save Kerdos theme to storage:', error)
    }
  }, [theme, mode, storageKey, disableStorage])

  const setTheme = React.useCallback((newTheme: ThemeName) => {
    setThemeState(newTheme)
  }, [])

  const setMode = React.useCallback((newMode: ThemeMode) => {
    setModeState(newMode)
  }, [])

  const toggleMode = React.useCallback(() => {
    setModeState((prev) => {
      if (prev === 'system') return 'light'
      if (prev === 'light') return 'dark'
      return 'light'
    })
  }, [])

  const value = React.useMemo(
    () => ({
      theme,
      mode,
      resolvedMode,
      setTheme,
      setMode,
      toggleMode,
    }),
    [theme, mode, resolvedMode, setTheme, setMode, toggleMode]
  )

  return (
    <KerdosContext.Provider value={value}>{children}</KerdosContext.Provider>
  )
}

/**
 * Hook to access Kerdos theme context
 *
 * @example
 * ```tsx
 * const { theme, mode, setTheme, toggleMode } = useKerdosTheme()
 * ```
 *
 * @throws Error if used outside KerdosProvider
 */
export function useKerdosTheme(): KerdosTheme {
  const context = React.useContext(KerdosContext)

  if (!context) {
    throw new Error('useKerdosTheme must be used within a KerdosProvider')
  }

  return context
}
