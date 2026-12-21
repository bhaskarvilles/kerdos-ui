'use client'
import { ThemeToggle, useKerdosTheme, type ThemeName } from '@kerdosui/react'

const themes: { value: ThemeName; label: string }[] = [
  { value: 'kerdos', label: 'Kerdos' },
  { value: 'obsidian', label: 'Obsidian' },
  { value: 'aurelius', label: 'Aurelius' },
  { value: 'helios', label: 'Helios' },
  { value: 'verdant', label: 'Verdant' },
]

export function ThemeSwitcher() {
  const { theme, setTheme } = useKerdosTheme()
  return (
    <div className="flex items-center gap-1">
      <label className="sr-only" htmlFor="theme-select">
        Color theme
      </label>
      <select
        id="theme-select"
        value={theme}
        onChange={(e) => setTheme(e.target.value as ThemeName)}
        className="hidden h-9 rounded-md border border-input sm:block bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {themes.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>
      <ThemeToggle />
    </div>
  )
}
