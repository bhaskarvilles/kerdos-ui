/**
 * Confirmation Component
 * Asks the user to approve or reject an action an agent wants to take
 */
'use client'
import * as React from 'react'
import { ShieldCheck, ShieldQuestion, ShieldX } from 'lucide-react'
import { cn } from '../lib/utils'
import { Button } from './button'

export type ConfirmationState = 'pending' | 'approved' | 'rejected'

export interface ConfirmationProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** What the agent wants to do */
  title: React.ReactNode
  /** Details, such as the command or the files it touches */
  description?: React.ReactNode
  /**
   * Current decision. Buttons show only while pending.
   * @default "pending"
   */
  state?: ConfirmationState
  onApprove?: () => void
  onReject?: () => void
  /** @default "Approve" */
  approveLabel?: string
  /** @default "Reject" */
  rejectLabel?: string
  /** Shown after approval. @default "Approved" */
  approvedText?: React.ReactNode
  /** Shown after rejection. @default "Rejected" */
  rejectedText?: React.ReactNode
}

const icons = { pending: ShieldQuestion, approved: ShieldCheck, rejected: ShieldX }

/**
 * Approval request
 *
 * @example
 * ```tsx
 * <Confirmation
 *   title="Delete 3 files?"
 *   description={<code>rm build/*.js</code>}
 *   state={state}
 *   onApprove={() => setState('approved')}
 *   onReject={() => setState('rejected')}
 * />
 * ```
 */
export const Confirmation = React.forwardRef<HTMLDivElement, ConfirmationProps>(
  (
    {
      title,
      description,
      state = 'pending',
      onApprove,
      onReject,
      approveLabel = 'Approve',
      rejectLabel = 'Reject',
      approvedText = 'Approved',
      rejectedText = 'Rejected',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const titleId = React.useId()
    const descriptionId = React.useId()
    const Icon = icons[state]
    const statusRef = React.useRef<HTMLParagraphElement>(null)
    const rootRef = React.useRef<HTMLDivElement>(null)
    React.useImperativeHandle(ref, () => rootRef.current as HTMLDivElement)
    // The buttons disappear after a decision. If one of them had focus, move it
    // to the result so keyboard users are not dropped at the top of the page.
    const hadFocus = React.useRef(false)
    React.useEffect(() => {
      if (state !== 'pending' && hadFocus.current) statusRef.current?.focus()
      hadFocus.current = false
    }, [state])
    return (
      <div
        ref={rootRef}
        role="group"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        data-state={state}
        className={cn(
          'not-prose w-full rounded-lg border bg-card p-4 text-card-foreground',
          state === 'pending' && 'border-amber-500/50',
          className
        )}
        {...props}
      >
        <div className="flex gap-3">
          <Icon
            className={cn(
              'mt-0.5 h-5 w-5 shrink-0',
              state === 'pending' && 'text-amber-700 dark:text-amber-400',
              state === 'approved' && 'text-green-700 dark:text-green-400',
              state === 'rejected' && 'text-destructive'
            )}
            aria-hidden="true"
          />
          <div className="min-w-0 flex-1 space-y-2">
            <div id={titleId} className="font-medium leading-6">
              {title}
            </div>
            {description && (
              <div id={descriptionId} className="text-sm text-muted-foreground [&_code]:rounded-sm [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs [&_code]:text-foreground">
                {description}
              </div>
            )}
            {children}
            {state === 'pending' && (
              <div className="flex flex-wrap gap-2 pt-1">
                <Button
                  size="sm"
                  onClick={() => {
                    hadFocus.current = true
                    onApprove?.()
                  }}
                >
                  {approveLabel}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    hadFocus.current = true
                    onReject?.()
                  }}
                >
                  {rejectLabel}
                </Button>
              </div>
            )}
            {/* Always rendered, so screen readers announce the decision when it appears */}
            <p
              ref={statusRef}
              role="status"
              tabIndex={-1}
              className={cn(
                'rounded-sm text-sm font-medium focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
                state === 'approved' ? 'text-green-700 dark:text-green-400' : 'text-destructive'
              )}
            >
              {state === 'approved' ? approvedText : state === 'rejected' ? rejectedText : null}
            </p>
          </div>
        </div>
      </div>
    )
  }
)
Confirmation.displayName = 'Confirmation'
