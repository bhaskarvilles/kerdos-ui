'use client'
import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { Button } from '@kerdosui/react'
import { GitHubIcon, Logo } from '@/components/icons'
import { mainNav, normalizePath } from '@/config/nav'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'
import { CommandMenu } from './command-menu'
import { SidebarNav } from './sidebar-nav'
import { ThemeSwitcher } from './theme-switcher'

export function SiteHeader() {
  const pathname = normalizePath(usePathname())
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => setMenuOpen(false), [pathname])

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-4 px-4 md:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
        <Link href="/" className="flex shrink-0 items-center gap-2 whitespace-nowrap font-semibold">
          <Logo className="h-6 w-6 text-primary" />
          <span>Kerdos UI</span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm md:flex" aria-label="Main">
          {mainNav.map((item) => {
            const active = item.href === '/docs' ? pathname === '/docs' : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground',
                  active && 'text-foreground'
                )}
              >
                {item.title}
              </Link>
            )
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <CommandMenu />
          <Button variant="ghost" size="icon" asChild>
            <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GitHubIcon className="h-5 w-5" />
            </a>
          </Button>
          <ThemeSwitcher />
        </div>
      </div>
      {menuOpen && (
        <div className="max-h-[calc(100vh-3.5rem)] overflow-y-auto border-t bg-background p-4 md:hidden">
          <SidebarNav onNavigate={() => setMenuOpen(false)} />
        </div>
      )}
    </header>
  )
}
