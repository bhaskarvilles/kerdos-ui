/**
 * Progress Component
 * Progress bar indicator
 */

'use client'

import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/utils'
import { progressVariants } from '../lib/variants'

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
    VariantProps<typeof progressVariants> {
  /**
   * Progress value (0-100)
   */
  value?: number
}

/**
 * Progress bar component
 *
 * @example
 * ```tsx
 * <Progress value={60} />
 * <Progress value={80} variant="success" />
 * ```
 */
export const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(({ className, value = 0, variant, ...props }, ref) => (
  <ProgressPrimitive.Root
    ref={ref}
    value={value}
    className={cn(progressVariants({ variant }), className)}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full flex-1 bg-primary transition-all"
      style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
    />
  </ProgressPrimitive.Root>
))

Progress.displayName = ProgressPrimitive.Root.displayName

export { progressVariants }
