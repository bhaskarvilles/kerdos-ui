/**
 * Spinner Component
 * Loading spinner indicator
 */

'use client'

import * as React from 'react'
import { type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/utils'
import { spinnerVariants } from '../lib/variants'

export interface SpinnerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof spinnerVariants> {
  /**
   * Accessible label for screen readers
   * @default "Loading"
   */
  label?: string
}

/**
 * Spinner loading indicator
 *
 * @example
 * ```tsx
 * <Spinner size="default" />
 * <Spinner size="lg" variant="secondary" />
 * ```
 */
export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className, size, variant, label = 'Loading', ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      className={cn(spinnerVariants({ size, variant }), className)}
      {...props}
    >
      <span className="sr-only">{label}</span>
    </div>
  )
)
Spinner.displayName = 'Spinner'

export { spinnerVariants }
