/**
 * Skeleton Component
 * Loading placeholder with pulse animation
 */

'use client'

import * as React from 'react'
import { type VariantProps } from 'class-variance-authority'
import { cn } from '../lib/utils'
import { skeletonVariants } from '../lib/variants'

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {}

/**
 * Skeleton loading placeholder
 *
 * @example
 * ```tsx
 * <Skeleton className="h-12 w-12" variant="circle" />
 * <Skeleton className="h-4 w-[250px]" variant="text" />
 * ```
 */
export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(skeletonVariants({ variant }), className)}
      {...props}
    />
  )
)
Skeleton.displayName = 'Skeleton'

export { skeletonVariants }
