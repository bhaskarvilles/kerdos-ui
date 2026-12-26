/**
 * TokenUsage Component
 * How much of a model's context window a conversation uses, with a breakdown
 */
'use client'
import * as React from 'react'
import { cn } from '../lib/utils'
import { Popover, PopoverContent, PopoverTrigger } from './popover'

export interface TokenUsageBreakdown {
  input?: number
  output?: number
  reasoning?: number
  cached?: number
}

export interface TokenUsageProps {
  /** Tokens used so far */
  used: number
  /** Size of the context window */
  max: number
  /** Optional split of `used` */
  breakdown?: TokenUsageBreakdown
  /** Cost so far, in `currency` */
  cost?: number
  /** @default "USD" */
  currency?: string
  /** Model name shown in the popover */
  model?: string
  /** BCP 47 locale for number formatting. Defaults to the user's locale. */
  locale?: string
  className?: string
}

/** "12.3K" style compact numbers */
export function formatTokens(value: number, locale?: string): string {
  return new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 }).format(value)
}

const breakdownLabels: [keyof TokenUsageBreakdown, string][] = [
  ['input', 'Input'],
  ['output', 'Output'],
  ['reasoning', 'Reasoning'],
  ['cached', 'Cached'],
]

/** Ring that fills as usage grows. Turns amber at 75% and red at 90%. */
function Ring({ percent }: { percent: number }) {
  const r = 7
  const circumference = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 18 18" className="h-4 w-4 -rotate-90" aria-hidden="true">
      <circle cx="9" cy="9" r={r} fill="none" strokeWidth="2.5" className="stroke-muted" />
      <circle
        cx="9"
        cy="9"
        r={r}
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - percent / 100)}
        className={cn(
          'transition-[stroke-dashoffset]',
          percent >= 90 ? 'stroke-destructive' : percent >= 75 ? 'stroke-amber-500' : 'stroke-primary'
        )}
      />
    </svg>
  )
}

/**
 * Context window usage
 *
 * @example
 * ```tsx
 * <TokenUsage used={48_200} max={200_000} breakdown={{ input: 40_000, output: 8_200 }} cost={0.42} model="Claude Sonnet" />
 * ```
 */
export const TokenUsage = React.forwardRef<HTMLButtonElement, TokenUsageProps>(
  ({ used, max, breakdown, cost, currency = 'USD', model, locale, className }, ref) => {
    const percent = max > 0 ? Math.min(100, Math.max(0, (used / max) * 100)) : 0
    const rounded = Math.round(percent)
    const rows = breakdown ? breakdownLabels.filter(([key]) => breakdown[key] !== undefined) : []
    return (
      <Popover>
        <PopoverTrigger
          ref={ref}
          aria-label={`Context used: ${rounded}%, ${formatTokens(used, locale)} of ${formatTokens(max, locale)} tokens`}
          className={cn(
            'inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-xs font-medium tabular-nums text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring',
            className
          )}
        >
          <Ring percent={percent} />
          {rounded}%
        </PopoverTrigger>
        <PopoverContent className="w-64 p-0" align="end">
          <div className="space-y-2 p-3">
            <div className="flex items-baseline justify-between gap-2 text-sm">
              <span className="font-medium">{model ?? 'Context window'}</span>
              <span className="tabular-nums text-muted-foreground">{rounded}%</span>
            </div>
            <div
              role="meter"
              aria-label="Context used"
              aria-valuemin={0}
              aria-valuemax={max}
              aria-valuenow={Math.min(used, max)}
              aria-valuetext={`${formatTokens(used, locale)} of ${formatTokens(max, locale)} tokens`}
              className="h-2 overflow-hidden rounded-full bg-muted"
            >
              <div
                className={cn('h-full rounded-full', percent >= 90 ? 'bg-destructive' : percent >= 75 ? 'bg-amber-500' : 'bg-primary')}
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="text-xs tabular-nums text-muted-foreground">
              {formatTokens(used, locale)} / {formatTokens(max, locale)} tokens
            </p>
          </div>
          {(rows.length > 0 || cost !== undefined) && (
            <dl className="space-y-1.5 border-t p-3 text-xs">
              {rows.map(([key, label]) => (
                <div key={key} className="flex justify-between gap-2">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="tabular-nums">{formatTokens(breakdown![key]!, locale)}</dd>
                </div>
              ))}
              {cost !== undefined && (
                <div className="flex justify-between gap-2 border-t pt-1.5 font-medium">
                  <dt>Cost</dt>
                  <dd className="tabular-nums">
                    {new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 4 }).format(cost)}
                  </dd>
                </div>
              )}
            </dl>
          )}
        </PopoverContent>
      </Popover>
    )
  }
)
TokenUsage.displayName = 'TokenUsage'
