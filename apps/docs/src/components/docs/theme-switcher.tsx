'use client'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  ThemeToggle,
  useKerdosTheme,
  type ThemeName,
} from '@kerdosui/react'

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
      <Select value={theme} onValueChange={(value) => setTheme(value as ThemeName)}>
        <SelectTrigger aria-label="Color theme" className="hidden h-9 w-[120px] sm:flex">
          <SelectValue />
        </SelectTrigger>
        <SelectContent align="end">
          {themes.map((t) => (
            <SelectItem key={t.value} value={t.value}>
              {t.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <ThemeToggle />
    </div>
  )
}
