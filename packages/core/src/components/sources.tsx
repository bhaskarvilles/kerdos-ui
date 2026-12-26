/**
 * Sources and InlineCitation Components
 * Show the web pages or documents an answer is based on
 */
'use client'
import * as React from 'react'
import { BookOpen, ChevronDown, ExternalLink } from 'lucide-react'
import { cn } from '../lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

export interface SourceItem {
  /** Link to the source */
  href: string
  /** Page or document title. Defaults to the host name. */
  title?: string
  /** A short excerpt */
  description?: string
}

/** "docs.example.com" from a URL, or the input when it is not a URL */
export function sourceHost(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return href
  }
}

/**
 * Collapsible list of sources
 *
 * @example
 * ```tsx
 * <Sources>
 *   <SourcesTrigger count={sources.length} />
 *   <SourcesContent>
 *     {sources.map((s) => <Source key={s.href} href={s.href} title={s.title} />)}
 *   </SourcesContent>
 * </Sources>
 * ```
 */
export const Sources = React.forwardRef<
  React.ElementRef<typeof Collapsible>,
  React.ComponentPropsWithoutRef<typeof Collapsible>
>(({ className, ...props }, ref) => <Collapsible ref={ref} className={cn('not-prose mb-3 text-sm', className)} {...props} />)
Sources.displayName = 'Sources'

export interface SourcesTriggerProps extends React.ComponentPropsWithoutRef<typeof CollapsibleTrigger> {
  /** Number of sources, shown as "Used 3 sources" */
  count: number
}

export const SourcesTrigger = React.forwardRef<React.ElementRef<typeof CollapsibleTrigger>, SourcesTriggerProps>(
  ({ count, className, children, ...props }, ref) => (
    <CollapsibleTrigger
      ref={ref}
      className={cn(
        'group/sources flex items-center gap-2 rounded-sm text-xs font-medium text-primary focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <span>
            Used {count} {count === 1 ? 'source' : 'sources'}
          </span>
          <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]/sources:rotate-180" aria-hidden="true" />
        </>
      )}
    </CollapsibleTrigger>
  )
)
SourcesTrigger.displayName = 'SourcesTrigger'

export const SourcesContent = React.forwardRef<
  React.ElementRef<typeof CollapsibleContent>,
  React.ComponentPropsWithoutRef<typeof CollapsibleContent>
>(({ className, children, ...props }, ref) => (
  <CollapsibleContent
    ref={ref}
    className={cn(
      'overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down',
      className
    )}
    {...props}
  >
    <ul className="mt-3 flex w-fit flex-col gap-2">{children}</ul>
  </CollapsibleContent>
))
SourcesContent.displayName = 'SourcesContent'

export interface SourceProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  title?: string
}

/** One source link. Opens in a new tab. */
export const Source = React.forwardRef<HTMLAnchorElement, SourceProps>(({ href, title, className, children, ...props }, ref) => (
  <li>
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        'flex items-center gap-2 rounded-sm text-foreground underline-offset-4 hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <BookOpen className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <span className="font-medium">{title ?? sourceHost(href)}</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      )}
    </a>
  </li>
))
Source.displayName = 'Source'

export interface InlineCitationProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Sources backing the cited text. The first one names the chip. */
  sources: SourceItem[]
}

/**
 * Text with a citation chip after it. The chip opens a popover listing the
 * sources, so it works with a keyboard and on touch screens.
 *
 * @example
 * ```tsx
 * <InlineCitation sources={[{ href: 'https://ui.kerdos.in/docs/theming', title: 'Theming' }]}>
 *   Themes are CSS variables
 * </InlineCitation>
 * ```
 */
export const InlineCitation = React.forwardRef<HTMLSpanElement, InlineCitationProps>(
  ({ sources, className, children, ...props }, ref) => {
    if (sources.length === 0) return <span ref={ref} className={className} {...props}>{children}</span>
    const first = sourceHost(sources[0].href)
    const more = sources.length - 1
    return (
      <span ref={ref} className={cn('inline', className)} {...props}>
        {children}{' '}
        <Popover>
          <PopoverTrigger
            className="inline-flex translate-y-[-1px] items-center rounded-full bg-muted px-2 py-0.5 align-middle text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="sr-only">Sources:</span> {first}
            {more > 0 && ` +${more}`}
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="start">
            <ul className="divide-y">
              {sources.map((source) => (
                <li key={source.href} className="space-y-1 p-3">
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="min-w-0 flex-1">{source.title ?? sourceHost(source.href)}</span>
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <p className="text-xs text-muted-foreground">{sourceHost(source.href)}</p>
                  {source.description && <p className="text-xs leading-5 text-muted-foreground">{source.description}</p>}
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
      </span>
    )
  }
)
InlineCitation.displayName = 'InlineCitation'
