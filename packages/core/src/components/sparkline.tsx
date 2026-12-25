/**
 * Sparkline Component
 * A tiny inline chart with no axes, for tables and stat cards
 */
import * as React from 'react'
import { buildArea, buildLine, extent, scaleLinear, type Curve, type Point } from '../lib/chart-utils'
import { cn } from '../lib/utils'

export interface SparklineProps extends Omit<React.SVGAttributes<SVGSVGElement>, 'data'> {
  /**
   * Values to plot, oldest first
   */
  data: number[]
  /**
   * Chart style
   * @default 'line'
   */
  type?: 'line' | 'area' | 'bar'
  /**
   * Line shape for line and area charts
   * @default 'smooth'
   */
  curve?: Curve
  /**
   * Stroke width in pixels. Stays constant when the chart is resized.
   * @default 2
   */
  strokeWidth?: number
  /**
   * Accessible description. Without it the chart is hidden from screen readers.
   */
  label?: string
}

const WIDTH = 100
const HEIGHT = 32
const PAD = 2

/**
 * Sparkline. It draws in `currentColor` and fills its container, so size and
 * color come from classes.
 *
 * @example
 * ```tsx
 * <Sparkline data={[3, 5, 4, 8, 6, 9]} type="area" className="h-8 w-24 text-primary" />
 * ```
 */
export const Sparkline = React.forwardRef<SVGSVGElement, SparklineProps>(
  ({ data, type = 'line', curve = 'smooth', strokeWidth = 2, label, className, ...props }, ref) => {
    const shapes = React.useMemo(() => {
      if (data.length === 0) return null
      const [min, max] = extent(data)
      const lo = type === 'bar' ? Math.min(0, min) : min
      const y = scaleLinear([lo, max], [HEIGHT - PAD, PAD])
      if (type === 'bar') {
        const slot = (WIDTH - PAD * 2) / data.length
        const barWidth = Math.max(slot * 0.7, 1)
        const zero = y(Math.max(lo, Math.min(0, max)))
        return {
          bars: data.map((v, i) => {
            const top = y(v)
            return {
              x: PAD + i * slot + (slot - barWidth) / 2,
              y: Math.min(top, zero),
              width: barWidth,
              height: Math.max(Math.abs(zero - top), 1),
            }
          }),
        }
      }
      const x = scaleLinear([0, Math.max(data.length - 1, 1)], [PAD, WIDTH - PAD])
      const points: Point[] = data.map((v, i) => [x(i), y(v)])
      return {
        line: buildLine(points, curve),
        area: buildArea(points, points.map(([px]) => [px, HEIGHT]), curve),
      }
    }, [data, type, curve])

    return (
      <svg
        ref={ref}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className={cn('h-8 w-24 overflow-visible', className)}
        {...props}
      >
        {shapes && 'bars' in shapes && shapes.bars &&
          shapes.bars.map((b, i) => (
            <rect key={i} x={b.x} y={b.y} width={b.width} height={b.height} rx={1} fill="currentColor" opacity={0.85} />
          ))}
        {shapes && 'line' in shapes && shapes.line && (
          <>
            {type === 'area' && <path d={shapes.area} fill="currentColor" opacity={0.15} />}
            <path
              d={shapes.line}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </>
        )}
      </svg>
    )
  }
)
Sparkline.displayName = 'Sparkline'
