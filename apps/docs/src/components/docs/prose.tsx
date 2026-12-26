import * as React from 'react'
import { cn } from '@/lib/utils'

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function textOf(node: React.ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (React.isValidElement<{ children?: React.ReactNode }>(node))
    return textOf(node.props.children)
  return ''
}

export function H2({ children, className }: { children: React.ReactNode; className?: string }) {
  const id = slugify(textOf(children))
  return (
    <h2
      id={id}
      className={cn(
        'mt-12 scroll-m-20 border-b pb-2 text-2xl font-semibold tracking-tight first:mt-0',
        className
      )}
    >
      {children}
    </h2>
  )
}

export function H3({ children, className }: { children: React.ReactNode; className?: string }) {
  const id = slugify(textOf(children))
  return (
    <h3 id={id} className={cn('mt-8 scroll-m-20 text-xl font-semibold tracking-tight', className)}>
      {children}
    </h3>
  )
}

export function P({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('leading-7 [&:not(:first-child)]:mt-4', className)}>{children}</p>
}

export function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="relative rounded-sm bg-muted px-[0.3rem] py-[0.2rem] font-mono text-[0.85em]">
      {children}
    </code>
  )
}

export function UL({ children }: { children: React.ReactNode }) {
  return <ul className="my-4 ml-6 list-disc space-y-2 [&>li]:leading-7">{children}</ul>
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className="font-medium underline underline-offset-4 hover:text-primary"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}

export function Steps({ children }: { children: React.ReactNode }) {
  return (
    <div className="[counter-reset:step] ml-4 border-l pl-8 [&>h3]:relative [&>h3]:mt-10 [&>h3]:[counter-increment:step] [&>h3]:before:absolute [&>h3]:before:-left-[3.1rem] [&>h3]:before:flex [&>h3]:before:h-8 [&>h3]:before:w-8 [&>h3]:before:items-center [&>h3]:before:justify-center [&>h3]:before:rounded-full [&>h3]:before:border [&>h3]:before:bg-muted [&>h3]:before:text-sm [&>h3]:before:font-medium [&>h3]:before:content-[counter(step)]">
      {children}
    </div>
  )
}
