'use client'
import * as React from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface Heading {
  id: string
  text: string
  level: number
}

/** "On this page" list built from the h2/h3 headings of the article. */
export function TableOfContents() {
  const pathname = usePathname()
  const [headings, setHeadings] = React.useState<Heading[]>([])
  const [active, setActive] = React.useState('')

  React.useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('article h2[id], article h3[id]')
    )
    setHeadings(
      elements.map((el) => ({
        id: el.id,
        text: el.textContent ?? '',
        level: Number(el.tagName[1]),
      }))
    )

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '0px 0px -70% 0px' }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])

  if (headings.length < 2) return null

  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-3 font-medium">On This Page</p>
      <ul className="grid gap-2 border-l">
        {headings.map((h) => (
          <li key={h.id} className={cn(h.level === 3 && 'pl-3')}>
            <a
              href={`#${h.id}`}
              className={cn(
                '-ml-px block border-l border-transparent pl-3 text-muted-foreground transition-colors hover:text-foreground',
                active === h.id && 'border-primary text-foreground'
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
