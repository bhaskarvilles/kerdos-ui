/**
 * Chart Component
 * Line, area and bar charts drawn as SVG, with a grid, legend and tooltip
 */
'use client'

import * as React from 'react'
import {
  buildArea,
  buildLine,
  formatCompact,
  niceTicks,
  nearestIndex,
  scaleLinear,
  type Curve,
  type Point,
} from '../lib/chart-utils'
import { cn } from '../lib/utils'

export interface ChartSeries {
  /** Key of the value in each data row */
  key: string
  /** Name shown in the legend and tooltip. Defaults to the key. */
  label?: string
  /** Any CSS color. Defaults to the theme chart palette. */
  color?: string
}

export type ChartDatum = Record<string, string | number>

export interface ChartProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'children'
> {
  /** Rows to plot, one per x position */
  data: ChartDatum[]
  /** Key of the x axis label in each row */
  xKey: string
  /** One entry per line, area or bar group */
  series: ChartSeries[]
  /**
   * Chart style
   * @default 'line'
   */
  type?: 'line' | 'area' | 'bar'
  /**
   * Height in pixels. The width fills the container.
   * @default 300
   */
  height?: number
  /**
   * Line shape for line and area charts
   * @default 'smooth'
   */
  curve?: Curve
  /**
   * Stack series on top of each other (area and bar)
   * @default false
   */
  stacked?: boolean
  /** @default true */
  showGrid?: boolean
  /** @default true */
  showYAxis?: boolean
  /** @default true */
  showTooltip?: boolean
  /** Defaults to true when there is more than one series */
  showLegend?: boolean
  /** Format x axis labels */
  formatX?: (value: string | number) => string
  /** Format y axis ticks. Defaults to compact numbers such as 1.2K. */
  formatY?: (value: number) => string
  /** Format values in the tooltip */
  formatValue?: (value: number) => string
  /** Accessible description of what the chart shows */
  label?: string
}

const MARGIN = { top: 12, right: 12, bottom: 28, left: 8 }
const Y_AXIS_WIDTH = 40
const EDGE_PAD = 10

function defaultColor(index: number): string {
  if (index === 0) return 'hsl(var(--primary))'
  return `hsl(var(--chart-${((index - 1) % 4) + 2}))`
}

function useWidth(ref: React.RefObject<HTMLElement>, fallback = 600) {
  const [width, setWidth] = React.useState(fallback)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    setWidth(el.clientWidth || fallback)
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width
      if (w) setWidth(w)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, fallback])
  return width
}

/**
 * Chart
 *
 * @example
 * ```tsx
 * <Chart
 *   type="area"
 *   data={[{ month: 'Jan', sales: 120 }, { month: 'Feb', sales: 180 }]}
 *   xKey="month"
 *   series={[{ key: 'sales', label: 'Sales' }]}
 * />
 * ```
 */
export const Chart = React.forwardRef<HTMLDivElement, ChartProps>(
  (
    {
      data,
      xKey,
      series,
      type = 'line',
      height = 300,
      curve = 'smooth',
      stacked = false,
      showGrid = true,
      showYAxis = true,
      showTooltip = true,
      showLegend,
      formatX = String,
      formatY = formatCompact,
      formatValue = (v) => v.toLocaleString(),
      label,
      className,
      ...props
    },
    ref
  ) => {
    const container = React.useRef<HTMLDivElement>(null)
    React.useImperativeHandle(ref, () => container.current as HTMLDivElement)
    const width = useWidth(container)
    const [hover, setHover] = React.useState<number | null>(null)
    const gradientBase = React.useId().replace(/:/g, '')

    const left = MARGIN.left + (showYAxis ? Y_AXIS_WIDTH : 0)
    const innerW = Math.max(width - left - MARGIN.right, 10)
    const innerH = Math.max(height - MARGIN.top - MARGIN.bottom, 10)
    const n = data.length
    const useStack = stacked && series.length > 1 && type !== 'line'
    const colors = series.map((s, i) => s.color ?? defaultColor(i))

    const model = React.useMemo(() => {
      const values = series.map((s) =>
        data.map((row) => Number(row[s.key]) || 0)
      )
      const totals = data.map((_, i) =>
        values.reduce((sum, v) => sum + v[i], 0)
      )
      const all = useStack ? totals : values.flat()
      const min = Math.min(0, ...all)
      const max = Math.max(0, ...all)
      const ticks = niceTicks(min, max, 5)
      const domain: [number, number] = [ticks[0], ticks[ticks.length - 1]]
      const y = scaleLinear(domain, [innerH, 0])

      const isBar = type === 'bar'
      const slot = innerW / Math.max(n, 1)
      const xs = data.map((_, i) =>
        isBar
          ? slot * i + slot / 2
          : n === 1
            ? innerW / 2
            : EDGE_PAD + (i * (innerW - EDGE_PAD * 2)) / (n - 1)
      )

      // Cumulative baselines for stacking
      const baselines = series.map((_, si) =>
        data.map((__, i) =>
          useStack ? values.slice(0, si).reduce((sum, v) => sum + v[i], 0) : 0
        )
      )
      return { values, ticks, y, xs, slot, baselines }
    }, [data, series, useStack, type, innerW, innerH, n])

    const { values, ticks, y, xs, slot, baselines } = model
    const legend = showLegend ?? series.length > 1
    const zeroY = y(0)

    const onPointerMove = (event: React.PointerEvent<SVGRectElement>) => {
      if (!showTooltip || n === 0) return
      const box = event.currentTarget.getBoundingClientRect()
      setHover(nearestIndex(xs, event.clientX - box.left))
    }

    const tooltipLeft = hover === null ? 0 : left + xs[hover]
    const flip = tooltipLeft > width * 0.65

    return (
      <div ref={container} className={cn('w-full', className)} {...props}>
        <div className="relative" style={{ height }}>
          <svg
            width={width}
            height={height}
            role="img"
            aria-label={label ?? `${type} chart`}
            className="block overflow-visible"
          >
            <defs>
              {type === 'area' &&
                colors.map((color, i) => (
                  <linearGradient
                    key={i}
                    id={`${gradientBase}-${i}`}
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={color} stopOpacity={0.02} />
                  </linearGradient>
                ))}
            </defs>
            <g transform={`translate(${left},${MARGIN.top})`}>
              {showGrid &&
                ticks.map((t) => (
                  <line
                    key={t}
                    x1={0}
                    x2={innerW}
                    y1={y(t)}
                    y2={y(t)}
                    stroke="hsl(var(--border))"
                    strokeDasharray={t === 0 ? undefined : '3 3'}
                  />
                ))}
              {showYAxis &&
                ticks.map((t) => (
                  <text
                    key={t}
                    x={-8}
                    y={y(t)}
                    dy="0.32em"
                    textAnchor="end"
                    fontSize={11}
                    fill="hsl(var(--muted-foreground))"
                  >
                    {formatY(t)}
                  </text>
                ))}
              {data.map((row, i) => {
                // Thin the labels so they never overlap
                const every = Math.ceil(
                  n / Math.max(Math.floor(innerW / 56), 1)
                )
                if (i % every !== 0) return null
                return (
                  <text
                    key={i}
                    x={xs[i]}
                    y={innerH + 18}
                    textAnchor="middle"
                    fontSize={11}
                    fill="hsl(var(--muted-foreground))"
                  >
                    {formatX(row[xKey])}
                  </text>
                )
              })}

              {type === 'bar' &&
                series.map((s, si) =>
                  data.map((_, i) => {
                    const groupW = slot * 0.7
                    const barW = useStack ? groupW : groupW / series.length
                    const x = xs[i] - groupW / 2 + (useStack ? 0 : si * barW)
                    const v = values[si][i]
                    const start = baselines[si][i]
                    const top = y(start + v)
                    const base = y(start)
                    return (
                      <rect
                        key={`${s.key}-${i}`}
                        x={x + (useStack ? 0 : 1)}
                        y={Math.min(top, base)}
                        width={Math.max(barW - (useStack ? 0 : 2), 1)}
                        height={Math.max(Math.abs(base - top), v === 0 ? 0 : 1)}
                        rx={3}
                        fill={colors[si]}
                        opacity={hover === null || hover === i ? 1 : 0.45}
                      />
                    )
                  })
                )}

              {type !== 'bar' &&
                series.map((s, si) => {
                  const top: Point[] = xs.map((x, i) => [
                    x,
                    y(baselines[si][i] + values[si][i]),
                  ])
                  const bottom: Point[] = xs.map((x, i) => [
                    x,
                    useStack ? y(baselines[si][i]) : zeroY,
                  ])
                  return (
                    <g key={s.key}>
                      {type === 'area' && (
                        <path
                          d={buildArea(top, bottom, curve)}
                          fill={`url(#${gradientBase}-${si})`}
                        />
                      )}
                      <path
                        d={buildLine(top, curve)}
                        fill="none"
                        stroke={colors[si]}
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {hover !== null && (
                        <circle
                          cx={top[hover][0]}
                          cy={top[hover][1]}
                          r={4}
                          fill="hsl(var(--background))"
                          stroke={colors[si]}
                          strokeWidth={2}
                        />
                      )}
                    </g>
                  )
                })}

              {hover !== null && type !== 'bar' && (
                <line
                  x1={xs[hover]}
                  x2={xs[hover]}
                  y1={0}
                  y2={innerH}
                  stroke="hsl(var(--muted-foreground))"
                  strokeOpacity={0.5}
                  strokeDasharray="3 3"
                />
              )}
              <rect
                data-slot="chart-overlay"
                x={0}
                y={0}
                width={innerW}
                height={innerH}
                fill="transparent"
                onPointerMove={onPointerMove}
                onPointerLeave={() => setHover(null)}
              />
            </g>
          </svg>

          {showTooltip && hover !== null && (
            <div
              role="presentation"
              data-slot="chart-tooltip"
              className="bg-popover text-popover-foreground pointer-events-none absolute top-2 z-10 min-w-[8rem] rounded-md border px-3 py-2 text-xs shadow-md"
              style={{
                left: tooltipLeft,
                transform: `translateX(${flip ? 'calc(-100% - 12px)' : '12px'})`,
              }}
            >
              <p className="mb-1 font-medium">{formatX(data[hover][xKey])}</p>
              {series.map((s, si) => (
                <p
                  key={s.key}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: colors[si] }}
                    />
                    {s.label ?? s.key}
                  </span>
                  <span className="font-medium tabular-nums">
                    {formatValue(values[si][hover])}
                  </span>
                </p>
              ))}
            </div>
          )}
        </div>

        {legend && (
          <ul className="text-muted-foreground mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
            {series.map((s, si) => (
              <li key={s.key} className="flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: colors[si] }}
                  aria-hidden="true"
                />
                {s.label ?? s.key}
              </li>
            ))}
          </ul>
        )}

        {/* A table ignores overflow clipping, so the sr-only wrapper must be a div */}
        <div className="sr-only">
          <table>
            <caption>{label ?? `${type} chart data`}</caption>
            <thead>
              <tr>
                <th scope="col">{xKey}</th>
                {series.map((s) => (
                  <th key={s.key} scope="col">
                    {s.label ?? s.key}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i}>
                  <th scope="row">{formatX(row[xKey])}</th>
                  {series.map((s, si) => (
                    <td key={s.key}>{formatValue(values[si][i])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }
)
Chart.displayName = 'Chart'
