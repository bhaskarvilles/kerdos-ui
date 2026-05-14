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
export function Spinner({
  className,
  size,
  variant,
  label = 'Loading',
  ...props
}: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(spinnerVariants({ size, variant }), className)}
      {...props}
    >
      <span className="sr-only">{label}</span>
    </div>
  )
}

export { spinnerVariants }
