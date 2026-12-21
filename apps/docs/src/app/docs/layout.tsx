import { SidebarNav } from '@/components/docs/sidebar-nav'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-[1400px] items-start gap-8 px-4 md:px-6">
      <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 overflow-y-auto py-8 pr-2 md:block lg:w-60">
        <SidebarNav />
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}
