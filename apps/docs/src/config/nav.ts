import { components } from '@/registry'
import type { ComponentCategory } from '@/registry/types'

export interface NavItem {
  title: string
  href: string
  isNew?: boolean
}

export interface NavSection {
  title: string
  items: NavItem[]
}

export const mainNav: NavItem[] = [
  { title: 'Docs', href: '/docs' },
  { title: 'Components', href: '/docs/components' },
  { title: 'Blocks', href: '/blocks' },
  { title: 'Themes', href: '/themes' },
]

const gettingStarted: NavSection = {
  title: 'Getting Started',
  items: [
    { title: 'Introduction', href: '/docs' },
    { title: 'Installation', href: '/docs/installation' },
    { title: 'CLI', href: '/docs/cli' },
    { title: 'Theming', href: '/docs/theming' },
    { title: 'Dark Mode', href: '/docs/dark-mode' },
  ],
}

const categoryTitles: Record<ComponentCategory, string> = {
  Components: 'Components',
  Charts: 'Charts',
  AI: 'AI',
  Effects: 'Effects',
}

export function getSidebarNav(): NavSection[] {
  const sections: NavSection[] = [gettingStarted]
  for (const category of ['Components', 'Charts', 'AI', 'Effects'] as const) {
    const items = components
      .filter((c) => c.category === category)
      .map((c) => ({
        title: c.title,
        href: `/docs/components/${c.slug}`,
        isNew: c.isNew,
      }))
    if (items.length) sections.push({ title: categoryTitles[category], items })
  }
  return sections
}

/** Strip the trailing slash that `trailingSlash: true` adds to pathnames. */
export function normalizePath(path: string) {
  return path.length > 1 ? path.replace(/\/$/, '') : path
}

/** Pages outside the docs sidebar that search should still find */
export const extraPages: NavItem[] = [
  { title: 'Blocks', href: '/blocks' },
  { title: 'Themes', href: '/themes' },
]
