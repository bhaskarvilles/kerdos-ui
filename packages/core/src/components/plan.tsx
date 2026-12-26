/**
 * Plan Component
 * A checklist of steps an agent intends to take, with progress
 */
'use client'
import * as React from 'react'
import { Ban, ChevronDown, Circle, CircleCheck, CircleX, LoaderCircle } from 'lucide-react'
import { cn } from '../lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible'

export type PlanStepStatus = 'pending' | 'in-progress' | 'done' | 'skipped' | 'error'

const statusMeta: Record<PlanStepStatus, { label: string; icon: React.ElementType; className: string }> = {
  pending: { label: 'Pending', icon: Circle, className: 'text-muted-foreground' },
  'in-progress': { label: 'In progress', icon: LoaderCircle, className: 'text-primary' },
  done: { label: 'Done', icon: CircleCheck, className: 'text-green-700 dark:text-green-400' },
  skipped: { label: 'Skipped', icon: Ban, className: 'text-muted-foreground' },
  error: { label: 'Failed', icon: CircleX, className: 'text-destructive' },
}

/** Count finished steps (done or skipped) among React children */
function countSteps(children: React.ReactNode) {
  let total = 0
  let finished = 0
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement<PlanStepProps>(child) || child.type !== PlanStep) return
    total++
    const status = child.props.status ?? 'pending'
    if (status === 'done' || status === 'skipped') finished++
  })
  return { total, finished }
}

const PlanContext = React.createContext<{ total: number; finished: number; streaming: boolean }>({
  total: 0,
  finished: 0,
  streaming: false,
})

export interface PlanProps extends React.ComponentPropsWithoutRef<typeof Collapsible> {
  /**
   * The plan is still being written. Shows a pulse on the header.
   * @default false
   */
  isStreaming?: boolean
}

/**
 * Plan
 *
 * @example
 * ```tsx
 * <Plan defaultOpen>
 *   <PlanHeader title="Add dark mode" description="Three files change." />
 *   <PlanContent>
 *     <PlanStep status="done">Add ThemeScript to the layout</PlanStep>
 *     <PlanStep status="in-progress">Wrap the app in KerdosProvider</PlanStep>
 *     <PlanStep>Add a ThemeToggle to the header</PlanStep>
 *   </PlanContent>
 * </Plan>
 * ```
 */
export const Plan = React.forwardRef<React.ElementRef<typeof Collapsible>, PlanProps>(
  ({ isStreaming = false, className, children, ...props }, ref) => {
    // Steps live inside PlanContent, so count them there
    let counts = { total: 0, finished: 0 }
    React.Children.forEach(children, (child) => {
      if (React.isValidElement<{ children?: React.ReactNode }>(child) && child.type === PlanContent) {
        counts = countSteps(child.props.children)
      }
    })
    return (
      <PlanContext.Provider value={{ ...counts, streaming: isStreaming }}>
        <Collapsible
          ref={ref}
          className={cn('not-prose w-full rounded-lg border bg-card text-card-foreground', className)}
          {...props}
        >
          {children}
        </Collapsible>
      </PlanContext.Provider>
    )
  }
)
Plan.displayName = 'Plan'

export interface PlanHeaderProps extends Omit<React.ComponentPropsWithoutRef<typeof CollapsibleTrigger>, 'title'> {
  title: React.ReactNode
  description?: React.ReactNode
}

/** Title, description and "2 of 5" progress. Toggles the steps. */
export const PlanHeader = React.forwardRef<React.ElementRef<typeof CollapsibleTrigger>, PlanHeaderProps>(
  ({ title, description, className, ...props }, ref) => {
    const { total, finished, streaming } = React.useContext(PlanContext)
    return (
      <CollapsibleTrigger
        ref={ref}
        className={cn(
          'group/plan flex w-full items-start gap-3 rounded-lg p-4 text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
          className
        )}
        {...props}
      >
        <span className="min-w-0 flex-1 space-y-1">
          <span className={cn('block font-semibold leading-none', streaming && 'animate-pulse motion-reduce:animate-none')}>
            {title}
          </span>
          {description && <span className="block text-sm text-muted-foreground">{description}</span>}
        </span>
        {total > 0 && (
          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
            {finished} of {total}
          </span>
        )}
        <ChevronDown
          className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]/plan:rotate-180"
          aria-hidden="true"
        />
      </CollapsibleTrigger>
    )
  }
)
PlanHeader.displayName = 'PlanHeader'

/** The list of steps */
export const PlanContent = React.forwardRef<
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
    <ol className="space-y-2 border-t px-4 py-3">{children}</ol>
  </CollapsibleContent>
))
PlanContent.displayName = 'PlanContent'

export interface PlanStepProps extends React.LiHTMLAttributes<HTMLLIElement> {
  /** @default "pending" */
  status?: PlanStepStatus
  /** Extra detail under the step */
  description?: React.ReactNode
}

/** One step. Screen readers hear the status after the text. */
export const PlanStep = React.forwardRef<HTMLLIElement, PlanStepProps>(
  ({ status = 'pending', description, className, children, ...props }, ref) => {
    const meta = statusMeta[status]
    const Icon = meta.icon
    return (
      <li ref={ref} data-status={status} className={cn('flex gap-2.5 text-sm', className)} {...props}>
        <Icon
          className={cn('mt-0.5 h-4 w-4 shrink-0', meta.className, status === 'in-progress' && 'animate-spin motion-reduce:animate-none')}
          aria-hidden="true"
        />
        <span className="min-w-0 space-y-0.5">
          <span
            className={cn(
              'block',
              (status === 'done' || status === 'skipped') && 'text-muted-foreground',
              status === 'skipped' && 'line-through'
            )}
          >
            {children}
            <span className="sr-only">, {meta.label.toLowerCase()}</span>
          </span>
          {description && <span className="block text-xs text-muted-foreground">{description}</span>}
        </span>
      </li>
    )
  }
)
PlanStep.displayName = 'PlanStep'
