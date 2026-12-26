/**
 * Kerdos UI Context Provider
 * Global theme and configuration context for Kerdos UI components
 */

'use client'

import * as React from 'react'
import { colors, type ThemeName } from '@kerdosui/tokens'

const THEME_NAMES = Object.keys(colors) as ThemeName[]

function isThemeName(value: unknown): value is ThemeName {
  return typeof value === 'string' && (THEME_NAMES as string[]).includes(value)
}

function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system'
}

export type { ThemeName }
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
  const [systemDark, setSystemDark] = React.useState(true)
  // Becomes true once stored preferences and the system preference are read.
  // DOM updates and persistence wait for it so the defaults never overwrite
  // what ThemeScript already applied before hydration.
  const [ready, setReady] = React.useState(false)

  const resolvedMode: 'light' | 'dark' =
    mode === 'system' ? (systemDark ? 'dark' : 'light') : mode

  // Load stored preferences and the system preference on mount
  React.useEffect(() => {
    if (!disableStorage) {
      try {
        const stored = localStorage.getItem(storageKey)
        if (stored) {
          const parsed = JSON.parse(stored)
          if (isThemeName(parsed?.theme)) setThemeState(parsed.theme)
          if (isThemeMode(parsed?.mode)) setModeState(parsed.mode)
        }
      } catch (error) {
        console.error('Failed to load Kerdos theme from storage:', error)
      }
    }
    setSystemDark(window.matchMedia('(prefers-color-scheme: dark)').matches)
    setReady(true)
  }, [storageKey, disableStorage])

  // Follow system preference changes
  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches)
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [])

  // Apply theme classes to document
  React.useEffect(() => {
    if (!ready) return
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(resolvedMode)

    THEME_NAMES.forEach((name) => root.classList.remove(`theme-${name}`))
    // The default kerdos theme uses the base variables, so it has no class
    if (theme !== 'kerdos') {
      root.classList.add(`theme-${theme}`)
    }
  }, [ready, theme, resolvedMode])

  // Persist theme to storage
  React.useEffect(() => {
    if (!ready || disableStorage) return
    try {
      localStorage.setItem(storageKey, JSON.stringify({ theme, mode }))
    } catch (error) {
      console.error('Failed to save Kerdos theme to storage:', error)
    }
  }, [ready, theme, mode, storageKey, disableStorage])

  const setTheme = React.useCallback((newTheme: ThemeName) => {
    setThemeState(newTheme)
  }, [])

  const setMode = React.useCallback((newMode: ThemeMode) => {
    setModeState(newMode)
  }, [])

  // Flip what the user sees. From "system" this picks the opposite of the
  // system preference, so the first click always changes the page.
  const toggleMode = React.useCallback(() => {
    setModeState(resolvedMode === 'dark' ? 'light' : 'dark')
  }, [resolvedMode])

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

export interface ThemeScriptProps {
  /**
   * Must match the `storageKey` of KerdosProvider
   * @default 'kerdos-theme'
   */
  storageKey?: string
  /**
   * Must match the `defaultTheme` of KerdosProvider
   * @default 'kerdos'
   */
  defaultTheme?: ThemeName
  /**
   * Must match the `defaultMode` of KerdosProvider
   * @default 'system'
   */
  defaultMode?: ThemeMode
}

/**
 * Blocking inline script that applies the saved theme before first paint,
 * which prevents a flash of the wrong theme on server-rendered pages.
 * Render it once inside `<head>` (or at the top of `<body>`).
 *
 * @example
 * ```tsx
 * <html suppressHydrationWarning>
 *   <head>
 *     <ThemeScript defaultMode="dark" />
 *   </head>
 *   <body>
 *     <KerdosProvider defaultMode="dark">{children}</KerdosProvider>
 *   </body>
 * </html>
 * ```
 */
export function ThemeScript({
  storageKey = 'kerdos-theme',
  defaultTheme = 'kerdos',
  defaultMode = 'system',
}: ThemeScriptProps) {
  const config = JSON.stringify({
    key: storageKey,
    theme: defaultTheme,
    mode: defaultMode,
    themes: THEME_NAMES,
  }).replace(/</g, '\\u003c')

  const script = `(function(){try{var c=${config};var d=document.documentElement;var s=null;try{s=JSON.parse(localStorage.getItem(c.key)||'null')}catch(e){}var t=s&&c.themes.indexOf(s.theme)>-1?s.theme:c.theme;var m=s&&(s.mode==='light'||s.mode==='dark'||s.mode==='system')?s.mode:c.mode;var r=m==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):m;d.classList.remove('light','dark');d.classList.add(r);c.themes.forEach(function(n){d.classList.remove('theme-'+n)});if(t!=='kerdos')d.classList.add('theme-'+t)}catch(e){}})()`

  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
