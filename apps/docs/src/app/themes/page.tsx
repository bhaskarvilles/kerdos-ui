import type { Metadata } from 'next'
import { ThemePlayground } from '@/components/docs/theme-playground'

export const metadata: Metadata = {
  title: 'Themes',
  description: 'Try the five built-in themes, edit colors and radius live, and export the CSS.',
}

export default function ThemesPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-20 pt-10 md:px-6">
      <div className="mb-8 max-w-2xl space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">Themes</h1>
        <p className="text-lg text-muted-foreground">
          Pick a theme, switch between light and dark, then change colors and radius. The preview updates as you go, and the
          export panel gives you the CSS to keep.
        </p>
      </div>
      <ThemePlayground />
    </div>
  )
}
