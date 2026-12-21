import type { Metadata } from 'next'
import Link from 'next/link'
import { Badge } from '@kerdosui/react'
import { DocsPage } from '@/components/docs/docs-page'
import { components } from '@/registry'

export const metadata: Metadata = {
  title: 'Components',
  description: 'All Kerdos UI components.',
}

export default function ComponentsPage() {
  return (
    <DocsPage
      title="Components"
      description="Accessible building blocks you compose into your interface. Each page has live examples and the full API."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {components.map((c) => (
          <Link
            key={c.slug}
            href={`/docs/components/${c.slug}`}
            className="group rounded-lg border bg-card p-4 transition-colors hover:bg-accent"
          >
            <div className="flex items-center gap-2">
              <h2 className="font-semibold">{c.title}</h2>
              {c.isNew && <Badge className="h-4 px-1.5 text-[10px] leading-none">New</Badge>}
            </div>
            <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
          </Link>
        ))}
      </div>
    </DocsPage>
  )
}
