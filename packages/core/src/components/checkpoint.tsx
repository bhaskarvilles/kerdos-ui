/**
 * Checkpoint Component
 * A marker in a conversation that the user can roll back to
 */
'use client'
import * as React from 'react'
import { Bookmark, RotateCcw } from 'lucide-react'
import { cn } from '../lib/utils'

export interface CheckpointProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Label, such as a time or "Before refactor" */
  label?: React.ReactNode
  /** Shows a restore button */
  onRestore?: () => void
  /** @default "Restore checkpoint" */
  restoreLabel?: string
}

/**
 * Checkpoint
 *
 * @example
 * ```tsx
 * <Checkpoint label="10:42" onRestore={() => restore(id)} />
 * ```
 */
export const Checkpoint = React.forwardRef<HTMLDivElement, CheckpointProps>(
  ({ label, onRestore, restoreLabel = 'Restore checkpoint', className, ...props }, ref) => (
    <div ref={ref} className={cn('not-prose flex items-center gap-3 py-2 text-xs text-muted-foreground', className)} {...props}>
      <span className="h-px flex-1 bg-border" aria-hidden="true" />
      <span className="flex items-center gap-1.5">
        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
        {label ?? 'Checkpoint'}
      </span>
      {onRestore && (
        <button
          type="button"
          onClick={onRestore}
          className="inline-flex items-center gap-1 rounded-sm px-1 font-medium text-foreground hover:underline focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          {restoreLabel}
        </button>
      )}
      <span className="h-px flex-1 bg-border" aria-hidden="true" />
    </div>
  )
)
Checkpoint.displayName = 'Checkpoint'
