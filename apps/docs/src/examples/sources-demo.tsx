'use client'

import { Source, Sources, SourcesContent, SourcesTrigger } from '@kerdosui/react'

const sources = [
  { href: 'https://ui.kerdos.in/docs/theming', title: 'Theming' },
  { href: 'https://ui.kerdos.in/docs/dark-mode', title: 'Dark Mode' },
  { href: 'https://tailwindcss.com/docs/theme', title: 'Tailwind CSS theme variables' },
]

export default function SourcesDemo() {
  return (
    <div className="w-full max-w-lg">
      <Sources defaultOpen>
        <SourcesTrigger count={sources.length} />
        <SourcesContent>
          {sources.map((source) => (
            <Source key={source.href} href={source.href} title={source.title} />
          ))}
        </SourcesContent>
      </Sources>
      <p className="text-sm leading-6">
        Kerdos themes are CSS variables, so you can switch them at runtime without rebuilding your styles.
      </p>
    </div>
  )
}
