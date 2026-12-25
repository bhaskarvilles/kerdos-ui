/**
 * Timeline Component
 * A vertical list of events with icons and connecting lines
 */
import * as React from 'react'
import { cn } from '../lib/utils'

/**
 * Timeline list
 *
 * @example
 * ```tsx
 * <Timeline>
 *   <TimelineItem icon={<Rocket />} title="Deployed" time="2 min ago">Version 2.1 is live.</TimelineItem>
 *   <TimelineItem title="Build passed" time="5 min ago" />
 * </Timeline>
 * ```
 */
export const Timeline = React.forwardRef<HTMLOListElement, React.HTMLAttributes<HTMLOListElement>>(
  ({ className, ...props }, ref) => <ol ref={ref} className={cn('relative', className)} {...props} />
)
Timeline.displayName = 'Timeline'

export interface TimelineItemProps extends Omit<React.HTMLAttributes<HTMLLIElement>, 'title'> {
  /**
   * Icon inside the marker. A small dot is shown without one.
   */
  icon?: React.ReactNode
  /**
   * What happened
   */
  title: React.ReactNode
  /**
   * When it happened. Pass a `dateTime` string to make it machine readable.
   */
  time?: React.ReactNode
  /**
   * ISO date for the `<time>` element
   */
  dateTime?: string
  /**
   * Marker color
   * @default 'default'
   */
  status?: 'default' | 'success' | 'warning' | 'destructive'
}

const statusClasses: Record<NonNullable<TimelineItemProps['status']>, string> = {
  default: 'border-border bg-muted text-muted-foreground',
  success: 'border-green-500/40 bg-green-500/10 text-green-600 dark:text-green-500',
  warning: 'border-yellow-500/40 bg-yellow-500/10 text-yellow-600 dark:text-yellow-500',
  destructive: 'border-destructive/40 bg-destructive/10 text-destructive',
}

/** One event. The line connects it to the next item and stops at the last one. */
export const TimelineItem = React.forwardRef<HTMLLIElement, TimelineItemProps>(
  ({ icon, title, time, dateTime, status = 'default', className, children, ...props }, ref) => (
    <li ref={ref} className={cn('group relative flex gap-4 pb-8 last:pb-0', className)} {...props}>
      <span
        aria-hidden="true"
        className="absolute left-4 top-8 h-[calc(100%-2rem)] w-px -translate-x-1/2 bg-border group-last:hidden"
      />
      <span
        aria-hidden="true"
        className={cn(
          'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border [&_svg]:size-4',
          statusClasses[status]
        )}
      >
        {icon ?? <span className="h-2 w-2 rounded-full bg-current" />}
      </span>
      <div className="min-w-0 flex-1 pt-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <p className="text-sm font-medium">{title}</p>
          {time && (
            <time dateTime={dateTime} className="text-xs text-muted-foreground">
              {time}
            </time>
          )}
        </div>
        {children && <div className="mt-1 text-sm text-muted-foreground">{children}</div>}
      </div>
    </li>
  )
)
TimelineItem.displayName = 'TimelineItem'
