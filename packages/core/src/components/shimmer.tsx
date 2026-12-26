/**
 * Shimmer Component
 * Text with a light sweeping across it, for loading states such as "Thinking..."
 */
import * as React from 'react'
import { cn } from '../lib/utils'

export interface ShimmerProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Seconds per sweep
   * @default 2
   */
  duration?: number
}

/**
 * Shimmering text. Shows plain muted text when the user prefers reduced motion.
 *
 * @example
 * ```tsx
 * <Shimmer>Searching the docs...</Shimmer>
 * ```
 */
export const Shimmer = React.forwardRef<HTMLSpanElement, ShimmerProps>(
  ({ duration = 2, className, style, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        'inline-block animate-shimmer bg-[length:200%_100%] bg-clip-text text-transparent',
        'bg-[linear-gradient(90deg,hsl(var(--muted-foreground))_35%,hsl(var(--foreground))_50%,hsl(var(--muted-foreground))_65%)]',
        'motion-reduce:animate-none motion-reduce:bg-none motion-reduce:text-muted-foreground',
        className
      )}
      style={{ animationDuration: `${duration}s`, ...style }}
      {...props}
    />
  )
)
Shimmer.displayName = 'Shimmer'
