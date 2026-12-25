/**
 * Chart utilities
 * Scales, tick generation and SVG path builders used by Chart and Sparkline
 */

export type Point = [number, number]
export type Curve = 'linear' | 'smooth'

/** Smallest and largest value. Returns [0, 0] for an empty list. */
export function extent(values: number[]): [number, number] {
  if (values.length === 0) return [0, 0]
  let min = Infinity
  let max = -Infinity
  for (const v of values) {
    if (v < min) min = v
    if (v > max) max = v
  }
  return [min, max]
}

/** Map a value from `domain` to `range`. A flat domain maps to the middle of the range. */
export function scaleLinear(domain: [number, number], range: [number, number]) {
  const [d0, d1] = domain
  const [r0, r1] = range
  return (value: number) => {
    if (d1 === d0) return (r0 + r1) / 2
    return r0 + ((value - d0) / (d1 - d0)) * (r1 - r0)
  }
}

/** Round to a "nice" number (1, 2, 5 times a power of ten) */
function niceNumber(range: number, round: boolean): number {
  const exponent = Math.floor(Math.log10(range))
  const fraction = range / Math.pow(10, exponent)
  let nice: number
  if (round) nice = fraction < 1.5 ? 1 : fraction < 3 ? 2 : fraction < 7 ? 5 : 10
  else nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10
  return nice * Math.pow(10, exponent)
}

/**
 * Evenly spaced round tick values that cover [min, max].
 * The first tick is at or below `min` and the last at or above `max`.
 */
export function niceTicks(min: number, max: number, count = 5): number[] {
  if (min === max) {
    if (min === 0) return [0, 1]
    const pad = Math.abs(min) * 0.1 || 1
    return niceTicks(min - pad, max + pad, count)
  }
  const range = niceNumber(max - min, false)
  const step = niceNumber(range / Math.max(count - 1, 1), true)
  const start = Math.floor(min / step) * step
  const end = Math.ceil(max / step) * step
  const ticks: number[] = []
  // Round to avoid 0.30000000000000004 style values
  const decimals = Math.max(0, -Math.floor(Math.log10(step)))
  for (let v = start; v <= end + step / 2; v += step) ticks.push(Number(v.toFixed(decimals)))
  return ticks
}

/** 1200 -> "1.2K", 3400000 -> "3.4M". Small numbers are left alone. */
export function formatCompact(value: number): string {
  const abs = Math.abs(value)
  if (abs >= 1e9) return `${trim(value / 1e9)}B`
  if (abs >= 1e6) return `${trim(value / 1e6)}M`
  if (abs >= 1e3) return `${trim(value / 1e3)}K`
  return trim(value)
}

function trim(n: number): string {
  return Number(n.toFixed(1)).toString()
}

const fmt = (n: number) => Number(n.toFixed(2)).toString()

/** Straight segments between points */
export function linePath(points: Point[]): string {
  return points.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${fmt(x)},${fmt(y)}`).join('')
}

/**
 * Smooth curve through the points that never overshoots them
 * (monotone cubic interpolation, for data that moves along x).
 */
export function smoothPath(points: Point[]): string {
  const n = points.length
  if (n < 3) return linePath(points)

  const dx: number[] = []
  const slope: number[] = []
  for (let i = 0; i < n - 1; i++) {
    dx.push(points[i + 1][0] - points[i][0])
    slope.push(dx[i] === 0 ? 0 : (points[i + 1][1] - points[i][1]) / dx[i])
  }

  const tangent: number[] = [slope[0]]
  for (let i = 1; i < n - 1; i++) {
    if (slope[i - 1] * slope[i] <= 0) {
      tangent.push(0)
    } else {
      const common = dx[i - 1] + dx[i]
      tangent.push((3 * common) / ((common + dx[i]) / slope[i - 1] + (common + dx[i - 1]) / slope[i]))
    }
  }
  tangent.push(slope[n - 2])

  let d = `M${fmt(points[0][0])},${fmt(points[0][1])}`
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i]
    const [x1, y1] = points[i + 1]
    const h = dx[i] / 3
    d += `C${fmt(x0 + h)},${fmt(y0 + tangent[i] * h)},${fmt(x1 - h)},${fmt(y1 - tangent[i + 1] * h)},${fmt(x1)},${fmt(y1)}`
  }
  return d
}

export function buildLine(points: Point[], curve: Curve = 'linear'): string {
  return curve === 'smooth' ? smoothPath(points) : linePath(points)
}

/** Closed shape between the line and a baseline y value */
export function buildArea(top: Point[], bottom: Point[], curve: Curve = 'linear'): string {
  if (top.length === 0) return ''
  const reversed = [...bottom].reverse()
  const topPath = buildLine(top, curve)
  const bottomPath = buildLine(reversed, curve).replace(/^M/, 'L')
  return `${topPath}${bottomPath}Z`
}

/** Index of the entry in `positions` closest to `x` */
export function nearestIndex(positions: number[], x: number): number {
  let best = 0
  let bestDistance = Infinity
  positions.forEach((p, i) => {
    const d = Math.abs(p - x)
    if (d < bestDistance) {
      bestDistance = d
      best = i
    }
  })
  return best
}
