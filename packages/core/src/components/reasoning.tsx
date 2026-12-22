/**
 * Reasoning Component
 * A collapsible panel that shows a model's thinking while it streams
 */
'use client'

import * as React from 'react'
import { Brain, ChevronDown } from 'lucide-react'
import { cn } from '../lib/utils'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible'

export interface ReasoningProps extends Omit<React.ComponentPropsWithoutRef<typeof Collapsible>, 'open' | 'defaultOpen' | 'onOpenChange'> {
  /**
   * True while the model is still thinking. Opens the panel and runs a timer.
   * @default false
   */
  isStreaming?: boolean
  /**
   * Controlled open state
   */
  open?: boolean
  /**
   * Initial open state when uncontrolled
   * @default false
   */
  defaultOpen?: boolean
  /**
   * Called when the open state changes
   */
  onOpenChange?: (open: boolean) => void
  /**
   * Thinking time in seconds. Measured automatically from `isStreaming` when omitted.
   */
  duration?: number
  /**
   * Close the panel shortly after streaming ends
   * @default true
   */
  autoClose?: boolean
}

interface ReasoningContextValue {
  isStreaming: boolean
  duration?: number
}

const ReasoningContext = React.createContext<ReasoningContextValue>({ isStreaming: false })

/**
 * Reasoning panel
 *
 * @example
 * ```tsx
 * <Reasoning isStreaming={thinking}>
 *   <ReasoningTrigger />
 *   <ReasoningContent>{thoughts}</ReasoningContent>
 * </Reasoning>
 * ```
 */
export function Reasoning({
  isStreaming = false,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  duration: durationProp,
  autoClose = true,
  className,
  children,
  ...props
}: ReasoningProps) {
  const controlled = openProp !== undefined
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const open = controlled ? openProp : innerOpen
  const [measured, setMeasured] = React.useState<number>()
  const startedAt = React.useRef<number | null>(null)

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!controlled) setInnerOpen(next)
      onOpenChange?.(next)
    },
    [controlled, onOpenChange]
  )

  React.useEffect(() => {
    if (isStreaming) {
      startedAt.current = Date.now()
      setOpen(true)
      return
    }
    if (startedAt.current !== null) {
      setMeasured(Math.max(1, Math.round((Date.now() - startedAt.current) / 1000)))
      startedAt.current = null
      if (!autoClose) return
      const timer = setTimeout(() => setOpen(false), 800)
      return () => clearTimeout(timer)
    }
  }, [isStreaming]) // eslint-disable-line react-hooks/exhaustive-deps

  const duration = durationProp ?? measured
  const value = React.useMemo(() => ({ isStreaming, duration }), [isStreaming, duration])

  return (
    <ReasoningContext.Provider value={value}>
      <Collapsible open={open} onOpenChange={setOpen} className={cn('not-prose mb-2', className)} {...props}>
        {children}
      </Collapsible>
    </ReasoningContext.Provider>
  )
}
Reasoning.displayName = 'Reasoning'

export interface ReasoningTriggerProps extends React.ComponentPropsWithoutRef<typeof CollapsibleTrigger> {
  /**
   * Builds the label from the current state
   */
  getLabel?: (state: { isStreaming: boolean; duration?: number }) => React.ReactNode
}

function defaultLabel({ isStreaming, duration }: { isStreaming: boolean; duration?: number }) {
  if (isStreaming) return 'Thinking...'
  if (duration === undefined) return 'Thought process'
  return `Thought for ${duration} ${duration === 1 ? 'second' : 'seconds'}`
}

/** Button that toggles the panel and shows the thinking status */
export const ReasoningTrigger = React.forwardRef<
  React.ElementRef<typeof CollapsibleTrigger>,
  ReasoningTriggerProps
>(({ className, children, getLabel = defaultLabel, ...props }, ref) => {
  const state = React.useContext(ReasoningContext)
  return (
    <CollapsibleTrigger
      ref={ref}
      className={cn(
        'group/reasoning flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground',
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <Brain className={cn('h-4 w-4', state.isStreaming && 'animate-pulse')} />
          <span>{getLabel(state)}</span>
          <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]/reasoning:rotate-180" />
        </>
      )}
    </CollapsibleTrigger>
  )
})
ReasoningTrigger.displayName = 'ReasoningTrigger'

/** The thinking text. Lives inside the collapsible panel. */
export const ReasoningContent = React.forwardRef<
  React.ElementRef<typeof CollapsibleContent>,
  React.ComponentPropsWithoutRef<typeof CollapsibleContent>
>(({ className, children, ...props }, ref) => (
  <CollapsibleContent
    ref={ref}
    className={cn(
      'mt-2 overflow-hidden border-l-2 pl-4 text-sm leading-6 text-muted-foreground data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down',
      className
    )}
    {...props}
  >
    {children}
  </CollapsibleContent>
))
ReasoningContent.displayName = 'ReasoningContent'
