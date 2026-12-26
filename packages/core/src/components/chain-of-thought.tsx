/**
 * Chain of Thought Component
 * The steps a model went through, shown as a collapsible timeline
 */
'use client'
import * as React from 'react'
import { Brain, ChevronDown, Circle, CircleCheck, LoaderCircle } from 'lucide-react'
import { cn } from '../lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible'

export type ChainOfThoughtStepStatus = 'complete' | 'active' | 'pending'

/**
 * Chain of thought
 *
 * @example
 * ```tsx
 * <ChainOfThought defaultOpen>
 *   <ChainOfThoughtHeader />
 *   <ChainOfThoughtContent>
 *     <ChainOfThoughtStep label="Searching the docs" status="complete">
 *       <ChainOfThoughtSearchResults results={['theming', 'dark-mode']} />
 *     </ChainOfThoughtStep>
 *     <ChainOfThoughtStep label="Writing the answer" status="active" />
 *   </ChainOfThoughtContent>
 * </ChainOfThought>
 * ```
 */
export const ChainOfThought = React.forwardRef<
  React.ElementRef<typeof Collapsible>,
  React.ComponentPropsWithoutRef<typeof Collapsible>
>(({ className, ...props }, ref) => <Collapsible ref={ref} className={cn('not-prose w-full', className)} {...props} />)
ChainOfThought.displayName = 'ChainOfThought'

/** Toggle button. Defaults to "Chain of thought". */
export const ChainOfThoughtHeader = React.forwardRef<
  React.ElementRef<typeof CollapsibleTrigger>,
  React.ComponentPropsWithoutRef<typeof CollapsibleTrigger>
>(({ className, children, ...props }, ref) => (
  <CollapsibleTrigger
    ref={ref}
    className={cn(
      'group/cot flex items-center gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
      className
    )}
    {...props}
  >
    <Brain className="h-4 w-4" aria-hidden="true" />
    <span>{children ?? 'Chain of thought'}</span>
    <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]/cot:rotate-180" aria-hidden="true" />
  </CollapsibleTrigger>
))
ChainOfThoughtHeader.displayName = 'ChainOfThoughtHeader'

/** The list of steps */
export const ChainOfThoughtContent = React.forwardRef<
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
    <ol className="mt-3 space-y-0">{children}</ol>
  </CollapsibleContent>
))
ChainOfThoughtContent.displayName = 'ChainOfThoughtContent'

const stepIcons: Record<ChainOfThoughtStepStatus, React.ElementType> = {
  complete: CircleCheck,
  active: LoaderCircle,
  pending: Circle,
}
const stepLabels: Record<ChainOfThoughtStepStatus, string> = {
  complete: 'done',
  active: 'in progress',
  pending: 'not started',
}

export interface ChainOfThoughtStepProps extends Omit<React.LiHTMLAttributes<HTMLLIElement>, 'title'> {
  label: React.ReactNode
  description?: React.ReactNode
  /** @default "complete" */
  status?: ChainOfThoughtStepStatus
  /** Replace the status icon */
  icon?: React.ElementType
}

/** One step, with a connecting line to the next */
export const ChainOfThoughtStep = React.forwardRef<HTMLLIElement, ChainOfThoughtStepProps>(
  ({ label, description, status = 'complete', icon, className, children, ...props }, ref) => {
    const Icon = icon ?? stepIcons[status]
    return (
      <li
        ref={ref}
        data-status={status}
        className={cn('group/step relative flex gap-3 pb-4 text-sm last:pb-0', className)}
        {...props}
      >
        <span
          className="absolute left-2 top-6 bottom-0 w-px bg-border group-last/step:hidden"
          aria-hidden="true"
        />
        <Icon
          className={cn(
            'relative mt-0.5 h-4 w-4 shrink-0',
            status === 'complete' && 'text-muted-foreground',
            status === 'active' && 'text-primary',
            status === 'pending' && 'text-muted-foreground/60',
            status === 'active' && !icon && 'animate-spin motion-reduce:animate-none'
          )}
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className={cn(status === 'pending' ? 'text-muted-foreground' : 'text-foreground')}>
            {label}
            <span className="sr-only">, {stepLabels[status]}</span>
          </div>
          {description && <div className="text-xs text-muted-foreground">{description}</div>}
          {children}
        </div>
      </li>
    )
  }
)
ChainOfThoughtStep.displayName = 'ChainOfThoughtStep'

export interface ChainOfThoughtSearchResultsProps extends Omit<React.HTMLAttributes<HTMLUListElement>, 'results'> {
  /** Short labels, such as page titles or domains */
  results: React.ReactNode[]
}

/** A row of small chips for things a step looked at */
export const ChainOfThoughtSearchResults = React.forwardRef<HTMLUListElement, ChainOfThoughtSearchResultsProps>(
  ({ results, className, ...props }, ref) => (
    <ul ref={ref} className={cn('flex flex-wrap gap-1.5', className)} {...props}>
      {results.map((result, i) => (
        <li key={i} className="rounded-md border bg-muted/50 px-2 py-0.5 text-xs text-muted-foreground">
          {result}
        </li>
      ))}
    </ul>
  )
)
ChainOfThoughtSearchResults.displayName = 'ChainOfThoughtSearchResults'
