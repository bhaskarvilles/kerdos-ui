'use client'
import * as React from 'react'
import { useRouter } from 'next/navigation'
import { FileText, Search } from 'lucide-react'
import {
  Button,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@kerdosui/react'
import { extraPages, getSidebarNav } from '@/config/nav'

/** Substring match: prefix matches rank first, then word and keyword matches. */
function filter(value: string, search: string, keywords?: string[]) {
  const query = search.trim().toLowerCase()
  if (!query) return 1
  const title = value.toLowerCase()
  if (title.startsWith(query)) return 1
  if (title.includes(query)) return 0.7
  if (keywords?.some((k) => k.toLowerCase().includes(query))) return 0.3
  return 0
}

/** Global search. Opens with ⌘K or Ctrl+K and indexes every docs page. */
export function CommandMenu() {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const sections = React.useMemo(() => getSidebarNav(), [])

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((value) => !value)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    router.push(href)
  }

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="h-9 w-9 justify-center px-0 font-normal text-muted-foreground sm:w-56 sm:justify-start sm:px-3 lg:w-64"
      >
        <Search className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">Search docs...</span>
        <span className="sr-only sm:hidden">Search docs</span>
        <kbd className="pointer-events-none ml-auto hidden h-5 select-none items-center gap-1 rounded-sm border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search documentation"
        description="Search pages and components."
        commandProps={{ filter }}
      >
        <CommandInput placeholder="Search docs and components..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            {extraPages.map((page) => (
              <CommandItem key={page.href} value={page.title} keywords={['Pages']} onSelect={() => go(page.href)}>
                <FileText />
                {page.title}
              </CommandItem>
            ))}
          </CommandGroup>
          {sections.map((section) => (
            <CommandGroup key={section.title} heading={section.title}>
              {section.items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={item.title}
                  keywords={[section.title]}
                  onSelect={() => go(item.href)}
                >
                  <FileText />
                  {item.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  )
}
