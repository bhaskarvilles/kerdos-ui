/**
 * Tool Component
 * Shows a model's tool call: its name, status, input and output
 */
'use client'
import * as React from 'react'
import { ChevronDown, CircleCheck, CircleX, Clock, LoaderCircle, ShieldQuestion, Ban, Wrench } from 'lucide-react'
import { cn } from '../lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible'

export type ToolState = 'pending' | 'running' | 'awaiting-approval' | 'completed' | 'error' | 'denied'

const stateMeta: Record<ToolState, { label: string; icon: React.ElementType; className: string }> = {
  pending: { label: 'Pending', icon: Clock, className: 'text-muted-foreground' },
  running: { label: 'Running', icon: LoaderCircle, className: 'text-primary' },
  'awaiting-approval': { label: 'Awaiting approval', icon: ShieldQuestion, className: 'text-amber-700 dark:text-amber-400' },
  completed: { label: 'Completed', icon: CircleCheck, className: 'text-green-700 dark:text-green-400' },
  error: { label: 'Error', icon: CircleX, className: 'text-destructive' },
  denied: { label: 'Denied', icon: Ban, className: 'text-muted-foreground' },
}

const ToolContext = React.createContext<ToolState>('pending')

export interface ToolProps extends React.ComponentPropsWithoutRef<typeof Collapsible> {
  /**
   * Where the call is in its life cycle
   * @default "pending"
   */
  state?: ToolState
}

/**
 * Tool call panel
 *
 * @example
 * ```tsx
 * <Tool state="completed">
 *   <ToolHeader name="search_docs" />
 *   <ToolContent>
 *     <ToolInput input={{ query: 'dark mode' }} />
 *     <ToolOutput output={results} />
 *   </ToolContent>
 * </Tool>
 * ```
 */
export const Tool = React.forwardRef<React.ElementRef<typeof Collapsible>, ToolProps>(
  ({ state = 'pending', className, ...props }, ref) => (
    <ToolContext.Provider value={state}>
      <Collapsible
        ref={ref}
        data-tool-state={state}
        className={cn('not-prose w-full rounded-lg border bg-card text-card-foreground', className)}
        {...props}
      />
    </ToolContext.Provider>
  )
)
Tool.displayName = 'Tool'

/** Status icon and label for a tool state. Usable on its own. */
export function ToolStatus({ state, className }: { state: ToolState; className?: string }) {
  const meta = stateMeta[state]
  const Icon = meta.icon
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs font-medium', meta.className, className)}>
      <Icon className={cn('h-3.5 w-3.5', state === 'running' && 'animate-spin motion-reduce:animate-none')} aria-hidden="true" />
      {meta.label}
    </span>
  )
}

export interface ToolHeaderProps extends React.ComponentPropsWithoutRef<typeof CollapsibleTrigger> {
  /** Tool name, for example "search_docs" */
  name: string
  /** Optional icon in place of the wrench */
  icon?: React.ReactNode
}

/** Button that opens the details. Shows the name and status. */
export const ToolHeader = React.forwardRef<React.ElementRef<typeof CollapsibleTrigger>, ToolHeaderProps>(
  ({ name, icon, className, ...props }, ref) => {
    const state = React.useContext(ToolContext)
    return (
      <CollapsibleTrigger
        ref={ref}
        className={cn(
          'group/tool flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
          className
        )}
        {...props}
      >
        {icon ?? <Wrench className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
        <span className="min-w-0 flex-1 truncate font-mono text-xs font-medium">{name}</span>
        <ToolStatus state={state} />
        <ChevronDown
          className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-data-[state=open]/tool:rotate-180"
          aria-hidden="true"
        />
      </CollapsibleTrigger>
    )
  }
)
ToolHeader.displayName = 'ToolHeader'

/** The collapsible details */
export const ToolContent = React.forwardRef<
  React.ElementRef<typeof CollapsibleContent>,
  React.ComponentPropsWithoutRef<typeof CollapsibleContent>
>(({ className, ...props }, ref) => (
  <CollapsibleContent
    ref={ref}
    className={cn(
      'overflow-hidden border-t data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down',
      className
    )}
    {...props}
  />
))
ToolContent.displayName = 'ToolContent'

/** Pretty-print a value: strings as they are, everything else as JSON */
export function formatToolValue(value: unknown): string {
  if (typeof value === 'string') return value
  if (value === undefined) return ''
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}

function Section({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('space-y-1.5 px-3 py-2.5', className)}>
      <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</div>
      {children}
    </div>
  )
}

export interface ToolInputProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Arguments the model passed */
  input: unknown
  /** @default "Parameters" */
  label?: string
}

/** The call's arguments as formatted JSON */
export const ToolInput = React.forwardRef<HTMLDivElement, ToolInputProps>(
  ({ input, label = 'Parameters', className, ...props }, ref) => (
    <div ref={ref} className={className} {...props}>
      <Section label={label}>
        <pre className="overflow-x-auto rounded-md bg-muted p-2.5 font-mono text-xs leading-5">
          <code>{formatToolValue(input)}</code>
        </pre>
      </Section>
    </div>
  )
)
ToolInput.displayName = 'ToolInput'

export interface ToolOutputProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The result. Objects are shown as JSON; React nodes render as they are. */
  output?: unknown
  /** Error message, shown instead of the output */
  errorText?: string
  /** @default "Result" */
  label?: string
}

/** The call's result or error */
export const ToolOutput = React.forwardRef<HTMLDivElement, ToolOutputProps>(
  ({ output, errorText, label, className, ...props }, ref) => {
    if (output === undefined && !errorText) return null
    return (
      <div ref={ref} className={cn('border-t', className)} {...props}>
        <Section label={label ?? (errorText ? 'Error' : 'Result')}>
          {errorText ? (
            <div role="alert" className="rounded-md bg-destructive/10 p-2.5 font-mono text-xs leading-5 text-destructive">
              {errorText}
            </div>
          ) : React.isValidElement(output) ? (
            output
          ) : (
            <pre className="max-h-64 overflow-auto rounded-md bg-muted p-2.5 font-mono text-xs leading-5">
              <code>{formatToolValue(output)}</code>
            </pre>
          )}
        </Section>
      </div>
    )
  }
)
ToolOutput.displayName = 'ToolOutput'
