/**
 * Conversation Component
 * A scrolling message list that sticks to the bottom as new content arrives
 */
'use client'

import * as React from 'react'
import { ArrowDown } from 'lucide-react'
import { cn } from '../lib/utils'
import { Button } from './button'

interface ConversationContextValue {
  isAtBottom: boolean
  scrollToBottom: (behavior?: ScrollBehavior) => void
  scroller: React.RefObject<HTMLDivElement>
  stick: React.MutableRefObject<boolean>
}

const ConversationContext = React.createContext<ConversationContextValue | null>(null)

function useConversation() {
  const ctx = React.useContext(ConversationContext)
  if (!ctx) throw new Error('Conversation parts must be used within <Conversation>')
  return ctx
}

const BOTTOM_THRESHOLD = 24

export interface ConversationProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Scroll container. Give it a height. It follows new messages while you are at
 * the bottom and stops following when you scroll up.
 *
 * @example
 * ```tsx
 * <Conversation className="h-[420px]">
 *   <ConversationContent>{messages}</ConversationContent>
 *   <ConversationScrollButton />
 * </Conversation>
 * ```
 */
export const Conversation = React.forwardRef<HTMLDivElement, ConversationProps>(
  ({ className, children, ...props }, ref) => {
    const scroller = React.useRef<HTMLDivElement>(null)
    const stick = React.useRef(true)
    const [isAtBottom, setIsAtBottom] = React.useState(true)

    React.useImperativeHandle(ref, () => scroller.current as HTMLDivElement)

    const scrollToBottom = React.useCallback((behavior: ScrollBehavior = 'smooth') => {
      const el = scroller.current
      if (!el) return
      stick.current = true
      el.scrollTo({ top: el.scrollHeight, behavior })
    }, [])

    const onScroll = React.useCallback(() => {
      const el = scroller.current
      if (!el) return
      const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < BOTTOM_THRESHOLD
      stick.current = atBottom
      setIsAtBottom(atBottom)
    }, [])

    const value = React.useMemo(
      () => ({ isAtBottom, scrollToBottom, scroller, stick }),
      [isAtBottom, scrollToBottom]
    )

    return (
      <ConversationContext.Provider value={value}>
        <div
          ref={scroller}
          role="log"
          aria-live="polite"
          onScroll={onScroll}
          className={cn('relative overflow-y-auto', className)}
          {...props}
        >
          {children}
        </div>
      </ConversationContext.Provider>
    )
  }
)
Conversation.displayName = 'Conversation'

export interface ConversationContentProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Wrapper for the messages. Watches its size to keep the view pinned to the bottom. */
export const ConversationContent = React.forwardRef<HTMLDivElement, ConversationContentProps>(
  ({ className, ...props }, ref) => {
    const { scroller, stick } = useConversation()
    const inner = React.useRef<HTMLDivElement>(null)
    React.useImperativeHandle(ref, () => inner.current as HTMLDivElement)

    React.useLayoutEffect(() => {
      const el = scroller.current
      if (el) el.scrollTop = el.scrollHeight
    }, [scroller])

    React.useEffect(() => {
      const target = inner.current
      if (!target || typeof ResizeObserver === 'undefined') return
      const observer = new ResizeObserver(() => {
        const el = scroller.current
        if (el && stick.current) el.scrollTop = el.scrollHeight
      })
      observer.observe(target)
      return () => observer.disconnect()
    }, [scroller, stick])

    return <div ref={inner} className={cn('flex flex-col gap-1 p-4', className)} {...props} />
  }
)
ConversationContent.displayName = 'ConversationContent'

export interface ConversationEmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Heading */
  title?: string
  /** Supporting text */
  description?: string
}

/** Placeholder shown when there are no messages */
export const ConversationEmptyState = React.forwardRef<HTMLDivElement, ConversationEmptyStateProps>(
  ({ className, title = 'No messages yet', description, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex h-full min-h-[200px] flex-col items-center justify-center gap-2 p-8 text-center',
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <h3 className="text-sm font-medium">{title}</h3>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </>
      )}
    </div>
  )
)
ConversationEmptyState.displayName = 'ConversationEmptyState'

/** Button that appears when scrolled up and jumps back to the latest message */
export const ConversationScrollButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof Button>
>(({ className, ...props }, ref) => {
  const { isAtBottom, scrollToBottom } = useConversation()
  if (isAtBottom) return null
  return (
    <Button
      ref={ref}
      type="button"
      variant="outline"
      size="icon"
      aria-label="Scroll to latest message"
      onClick={() => scrollToBottom()}
      className={cn('sticky bottom-4 left-1/2 -translate-x-1/2 rounded-full shadow-md', className)}
      {...props}
    >
      <ArrowDown className="h-4 w-4" />
    </Button>
  )
})
ConversationScrollButton.displayName = 'ConversationScrollButton'
