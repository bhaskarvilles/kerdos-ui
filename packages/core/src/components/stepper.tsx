/**
 * Stepper Component
 * A progress indicator for multi-step flows
 */
import * as React from 'react'
import { Check } from 'lucide-react'
import { cn } from '../lib/utils'

export interface StepperStep {
  /** Short name of the step */
  title: string
  /** Optional line under the title */
  description?: string
  /** Show an error state for this step */
  error?: boolean
}

export interface StepperProps extends Omit<React.HTMLAttributes<HTMLOListElement>, 'children'> {
  /**
   * The steps, in order
   */
  steps: StepperStep[]
  /**
   * Index of the current step, starting at 0. Earlier steps show as complete.
   */
  current: number
  /**
   * Layout direction
   * @default 'horizontal'
   */
  orientation?: 'horizontal' | 'vertical'
  /**
   * Called with the step index when a step is clicked. Without it the steps are
   * not interactive. Use it for non-linear flows, and only allow steps the user may visit.
   */
  onStepClick?: (index: number) => void
  /**
   * Whether a step can be clicked. Defaults to every step before and including the current one.
   */
  isStepClickable?: (index: number) => boolean
}

/**
 * Stepper
 *
 * @example
 * ```tsx
 * <Stepper
 *   current={1}
 *   steps={[{ title: 'Account' }, { title: 'Profile' }, { title: 'Review' }]}
 * />
 * ```
 */
export const Stepper = React.forwardRef<HTMLOListElement, StepperProps>(
  (
    { steps, current, orientation = 'horizontal', onStepClick, isStepClickable, className, ...props },
    ref
  ) => {
    const vertical = orientation === 'vertical'
    return (
      <ol
        ref={ref}
        aria-label="Progress"
        className={cn(vertical ? 'flex flex-col' : 'flex items-start', className)}
        {...props}
      >
        {steps.map((step, index) => {
          const status = index < current ? 'complete' : index === current ? 'current' : 'upcoming'
          const last = index === steps.length - 1
          const clickable = !!onStepClick && (isStepClickable ? isStepClickable(index) : index <= current)

          const marker = (
            <span
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium transition-colors',
                status === 'complete' && 'border-primary bg-primary text-primary-foreground',
                status === 'current' && 'border-primary bg-background text-primary',
                status === 'upcoming' && 'border-muted-foreground/30 bg-background text-muted-foreground',
                step.error && 'border-destructive bg-destructive text-destructive-foreground'
              )}
              aria-hidden="true"
            >
              {status === 'complete' && !step.error ? <Check className="h-4 w-4" /> : step.error ? '!' : index + 1}
            </span>
          )

          const text = (
            <span className={cn('flex flex-col text-left', vertical ? 'pb-8' : 'mt-2 items-center text-center')}>
              <span className={cn('text-sm font-medium', status === 'upcoming' && 'text-muted-foreground')}>
                {step.title}
                <span className="sr-only">
                  {' '}
                  ({status === 'complete' ? 'completed' : status === 'current' ? 'current step' : 'not started'}
                  {step.error ? ', has an error' : ''})
                </span>
              </span>
              {step.description && <span className="text-xs text-muted-foreground">{step.description}</span>}
            </span>
          )

          return (
            <li
              key={step.title}
              aria-current={status === 'current' ? 'step' : undefined}
              data-status={status}
              className={cn('relative flex', vertical ? 'gap-3' : 'flex-1 flex-col items-center')}
            >
              {!last && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute bg-border',
                    vertical ? 'left-4 top-8 h-[calc(100%-2rem)] w-0.5 -translate-x-1/2' : 'left-1/2 top-4 h-0.5 w-full -translate-y-1/2',
                    status === 'complete' && 'bg-primary'
                  )}
                />
              )}
              {clickable ? (
                <button
                  type="button"
                  onClick={() => onStepClick?.(index)}
                  className={cn(
                    'relative z-10 flex rounded-md focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
                    vertical ? 'gap-3 text-left' : 'flex-col items-center'
                  )}
                >
                  {marker}
                  {text}
                </button>
              ) : (
                <div className={cn('relative z-10 flex', vertical ? 'gap-3' : 'flex-col items-center')}>
                  {marker}
                  {text}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    )
  }
)
Stepper.displayName = 'Stepper'
