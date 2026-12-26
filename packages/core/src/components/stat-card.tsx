/**
 * StatCard Component
 * A metric with a trend indicator and an optional sparkline
 */
import * as React from 'react'
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { cn } from '../lib/utils'
import { Sparkline } from './sparkline'

export interface StatCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * What the number measures
   */
  title: React.ReactNode
  /**
   * The headline number, already formatted
   */
  value: React.ReactNode
  /**
   * Percent change versus the comparison period. Positive is up.
   */
  change?: number
  /**
   * What the change is measured against, such as "vs last month"
   */
  changeLabel?: string
  /**
   * Treat a decrease as good news (for example churn or latency)
   * @default false
   */
  invertTrend?: boolean
  /**
   * Values for the sparkline, oldest first
   */
  sparkline?: number[]
  /**
   * Icon shown at the top right
   */
  icon?: React.ReactNode
  /**
   * Supporting text under the value
   */
  description?: React.ReactNode
}

/**
 * Stat card
 *
 * @example
 * ```tsx
 * <StatCard title="Revenue" value="$45,231" change={12.5} changeLabel="vs last month" sparkline={[3, 5, 4, 8]} />
 * ```
 */
export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  (
    { title, value, change, changeLabel, invertTrend = false, sparkline, icon, description, className, ...props },
    ref
  ) => {
    const direction = change === undefined || change === 0 ? 'flat' : change > 0 ? 'up' : 'down'
    const good = direction === 'flat' ? null : (direction === 'up') !== invertTrend
    const Arrow = direction === 'up' ? ArrowUpRight : direction === 'down' ? ArrowDownRight : Minus

    return (
      <div
        ref={ref}
        className={cn('rounded-lg border bg-card p-5 text-card-foreground shadow-xs', className)}
        {...props}
      >
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          {icon && <span className="text-muted-foreground [&_svg]:size-4">{icon}</span>}
        </div>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          {sparkline && sparkline.length > 1 && (
            <Sparkline
              data={sparkline}
              type="area"
              className={cn(
                'h-10 w-24 shrink-0 overflow-hidden',
                good === false ? 'text-destructive' : 'text-primary'
              )}
            />
          )}
        </div>
        {(change !== undefined || description) && (
          <div className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
            {change !== undefined && (
              <span
                data-trend={direction}
                className={cn(
                  'inline-flex items-center gap-0.5 font-medium',
                  good === true && 'text-green-700 dark:text-green-400',
                  good === false && 'text-destructive'
                )}
              >
                <Arrow className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">{direction === 'up' ? 'Up' : direction === 'down' ? 'Down' : 'No change,'} </span>
                {Math.abs(change).toLocaleString(undefined, { maximumFractionDigits: 1 })}%
              </span>
            )}
            {changeLabel && <span>{changeLabel}</span>}
            {description && <span>{description}</span>}
          </div>
        )}
      </div>
    )
  }
)
StatCard.displayName = 'StatCard'
