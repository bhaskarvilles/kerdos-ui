'use client'
import * as React from 'react'
import { CopyButton } from '@kerdosui/react'
import { cn } from '@/lib/utils'
import { packageManagers as managers, type InstallCommands, type PackageManager as Manager } from '@/lib/install-commands'

export function InstallTabs({ commands }: { commands: InstallCommands }) {
  const [active, setActive] = React.useState<Manager>('pnpm')

  React.useEffect(() => {
    const stored = localStorage.getItem('kerdos-pm') as Manager | null
    if (stored && managers.includes(stored)) setActive(stored)
  }, [])

  const select = (manager: Manager) => {
    setActive(manager)
    localStorage.setItem('kerdos-pm', manager)
  }

  return (
    <div className="my-4 overflow-hidden rounded-lg border bg-card">
      <div role="tablist" aria-label="Package manager" className="flex gap-1 border-b bg-muted/40 px-2 pt-2">
        {managers.map((manager) => (
          <button
            key={manager}
            role="tab"
            aria-selected={active === manager}
            onClick={() => select(manager)}
            className={cn(
              '-mb-px rounded-t-md border border-b-0 border-transparent px-3 py-1.5 font-mono text-xs transition-colors',
              active === manager
                ? 'border-border bg-card text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {manager}
          </button>
        ))}
      </div>
      <div className="relative flex items-center px-4 py-3">
        <code className="overflow-x-auto whitespace-nowrap pr-10 font-mono text-[0.8125rem]">
          {commands[active]}
        </code>
        <CopyButton value={commands[active]} className="absolute right-2 h-8 w-8" />
      </div>
    </div>
  )
}
