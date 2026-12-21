'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Badge } from '@kerdosui/react'
import { getSidebarNav, normalizePath } from '@/config/nav'
import { cn } from '@/lib/utils'

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = normalizePath(usePathname())
  const sections = getSidebarNav()

  return (
    <nav aria-label="Documentation" className="grid gap-6 text-sm">
      {sections.map((section) => (
        <div key={section.title}>
          <h4 className="mb-2 px-2 text-sm font-semibold">{section.title}</h4>
          <ul className="grid gap-0.5">
            {section.items.map((item) => {
              const active = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:text-foreground',
                      active && 'bg-accent font-medium text-accent-foreground'
                    )}
                  >
                    {item.title}
                    {item.isNew && (
                      <Badge className="h-4 px-1.5 text-[10px] leading-none">New</Badge>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}
