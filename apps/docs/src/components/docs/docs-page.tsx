import * as React from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Badge } from '@kerdosui/react'
import { TableOfContents } from './toc'

export interface DocsPageProps {
  title: string
  description?: string
  isNew?: boolean
  links?: { label: string; href: string }[]
  prev?: { title: string; href: string }
  next?: { title: string; href: string }
  children: React.ReactNode
}

/** Page frame: heading, description, content column and table of contents. */
export function DocsPage({ title, description, isNew, links, prev, next, children }: DocsPageProps) {
  return (
    <div className="mx-auto grid w-full min-w-0 gap-10 xl:grid-cols-[minmax(0,1fr)_200px]">
      <article className="min-w-0 pb-16 pt-8">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <h1 className="scroll-m-20 text-4xl font-bold tracking-tight">{title}</h1>
            {isNew && <Badge>New</Badge>}
          </div>
          {description && <p className="text-lg text-muted-foreground">{description}</p>}
          {links && links.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground hover:bg-secondary/80"
                >
                  {link.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          )}
        </div>
        <div className="pt-8">{children}</div>
        {(prev || next) && (
          <div className="mt-16 flex items-center justify-between gap-4">
            {prev ? (
              <Link
                href={prev.href}
                className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-accent"
              >
                <ArrowLeft className="h-4 w-4" />
                {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={next.href}
                className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm hover:bg-accent"
              >
                {next.title}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        )}
      </article>
      <aside className="hidden xl:block">
        <div className="sticky top-20 pt-8">
          <TableOfContents />
        </div>
      </aside>
    </div>
  )
}
