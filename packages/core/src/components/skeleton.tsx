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
export function Skeleton({ className, variant, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(skeletonVariants({ variant }), className)}
      {...props}
    />
  )
}

export { skeletonVariants }
