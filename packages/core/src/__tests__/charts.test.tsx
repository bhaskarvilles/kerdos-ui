import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import {
  Chart,
  Sparkline,
  StatCard,
  buildArea,
  buildLine,
  extent,
  formatCompact,
  nearestIndex,
  niceTicks,
  scaleLinear,
  smoothPath,
} from '../index'

describe('chart utils', () => {
  it('finds the extent of a list', () => {
    expect(extent([3, -1, 7])).toEqual([-1, 7])
    expect(extent([])).toEqual([0, 0])
  })

  it('scales linearly and handles a flat domain', () => {
    const s = scaleLinear([0, 10], [100, 0])
    expect(s(0)).toBe(100)
    expect(s(5)).toBe(50)
    expect(s(10)).toBe(0)
    expect(scaleLinear([5, 5], [0, 100])(5)).toBe(50)
  })

  it('produces round ticks that cover the data', () => {
    expect(niceTicks(0, 100)).toEqual([0, 20, 40, 60, 80, 100])
    expect(niceTicks(0, 186)).toEqual([0, 50, 100, 150, 200])
    expect(niceTicks(-20, 80, 6)).toEqual([-20, 0, 20, 40, 60, 80])
    const t = niceTicks(0.1, 0.9)
    expect(t[0]).toBeLessThanOrEqual(0.1)
    expect(t[t.length - 1]).toBeGreaterThanOrEqual(0.9)
    expect(t.every((v) => Number.isFinite(v))).toBe(true)
  })

  it('handles degenerate ranges', () => {
    expect(niceTicks(0, 0)).toEqual([0, 1])
    const flat = niceTicks(5, 5)
    expect(flat[0]).toBeLessThan(5)
    expect(flat[flat.length - 1]).toBeGreaterThan(5)
  })

  it('formats compact numbers', () => {
    expect(formatCompact(950)).toBe('950')
    expect(formatCompact(1200)).toBe('1.2K')
    expect(formatCompact(3_400_000)).toBe('3.4M')
    expect(formatCompact(2_000_000_000)).toBe('2B')
    expect(formatCompact(-1500)).toBe('-1.5K')
  })

  it('builds line and area paths', () => {
    expect(buildLine([[0, 10], [5, 20]])).toBe('M0,10L5,20')
    expect(buildArea([[0, 10], [5, 20]], [[0, 30], [5, 30]])).toBe('M0,10L5,20L5,30L0,30Z')
    expect(buildArea([], [])).toBe('')
  })

  it('draws a smooth curve that stays inside the data range', () => {
    const points: [number, number][] = [[0, 0], [10, 0], [20, 100], [30, 100]]
    const path = smoothPath(points)
    expect(path.startsWith('M0,0C')).toBe(true)
    const ys = [...path.matchAll(/,(-?\d+(?:\.\d+)?)/g)].map((m) => Number(m[1]))
    expect(Math.min(...ys)).toBeGreaterThanOrEqual(0)
    expect(Math.max(...ys)).toBeLessThanOrEqual(100)
    expect(smoothPath([[0, 1], [1, 2]])).toBe('M0,1L1,2')
  })

  it('finds the nearest position', () => {
    expect(nearestIndex([0, 10, 20], 12)).toBe(1)
    expect(nearestIndex([0, 10, 20], 100)).toBe(2)
  })
})

describe('Sparkline', () => {
  it('is decorative unless labelled', () => {
    const { container, rerender } = render(<Sparkline data={[1, 2, 3]} />)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    rerender(<Sparkline data={[1, 2, 3]} label="Weekly visits" />)
    expect(screen.getByRole('img', { name: 'Weekly visits' })).toBeInTheDocument()
  })

  it('draws one bar per value in bar mode and a path otherwise', () => {
    const { container, rerender } = render(<Sparkline data={[1, 2, 3, 4]} type="bar" />)
    expect(container.querySelectorAll('rect')).toHaveLength(4)
    rerender(<Sparkline data={[1, 2, 3, 4]} type="area" />)
    expect(container.querySelectorAll('path')).toHaveLength(2)
    rerender(<Sparkline data={[]} />)
    expect(container.querySelectorAll('path, rect')).toHaveLength(0)
  })
})

describe('StatCard', () => {
  it('shows a good increase', () => {
    render(<StatCard title="Revenue" value="$45K" change={12.5} changeLabel="vs last month" />)
    const trend = screen.getByText('12.5%').closest('[data-trend]')!
    expect(trend).toHaveAttribute('data-trend', 'up')
    expect(trend.className).toMatch(/green/)
    expect(screen.getByText('vs last month')).toBeInTheDocument()
  })

  it('shows a decrease as bad, or as good when inverted', () => {
    const { rerender } = render(<StatCard title="Users" value="10" change={-3} />)
    expect(screen.getByText('3%').closest('[data-trend]')!.className).toMatch(/destructive/)
    rerender(<StatCard title="Churn" value="2%" change={-3} invertTrend />)
    expect(screen.getByText('3%').closest('[data-trend]')!.className).toMatch(/green/)
  })

  it('renders a sparkline only with enough data', () => {
    const { container, rerender } = render(<StatCard title="A" value="1" sparkline={[1]} />)
    expect(container.querySelector('svg.h-10')).toBeNull()
    rerender(<StatCard title="A" value="1" sparkline={[1, 2, 3]} />)
    expect(container.querySelector('svg.h-10')).not.toBeNull()
  })
})

describe('Chart', () => {
  const data = [
    { month: 'Jan', a: 100, b: 40 },
    { month: 'Feb', a: 180, b: 60 },
    { month: 'Mar', a: 120, b: 90 },
  ]
  const series = [
    { key: 'a', label: 'Alpha' },
    { key: 'b', label: 'Beta' },
  ]

  it('draws a line per series and a legend for several', () => {
    const { container } = render(<Chart data={data} xKey="month" series={series} />)
    expect(container.querySelectorAll('svg path[stroke]')).toHaveLength(2)
    expect(screen.getAllByText('Alpha').length).toBeGreaterThan(0)
  })

  it('draws bars grouped or stacked', () => {
    const { container, rerender } = render(<Chart type="bar" data={data} xKey="month" series={series} />)
    expect(container.querySelectorAll('svg rect[rx="3"]')).toHaveLength(6)
    const grouped = container.querySelector('svg rect[rx="3"]')!.getAttribute('width')
    rerender(<Chart type="bar" stacked data={data} xKey="month" series={series} />)
    const stacked = container.querySelector('svg rect[rx="3"]')!.getAttribute('width')
    expect(Number(stacked)).toBeGreaterThan(Number(grouped))
  })

  it('fills areas with a gradient', () => {
    const { container } = render(<Chart type="area" data={data} xKey="month" series={series} />)
    expect(container.querySelectorAll('linearGradient')).toHaveLength(2)
    expect(container.querySelectorAll('path[fill^="url(#"]')).toHaveLength(2)
  })

  it('exposes the data as a table for screen readers', () => {
    render(<Chart label="Monthly sales" data={data} xKey="month" series={series} />)
    expect(screen.getByRole('img', { name: 'Monthly sales' })).toBeInTheDocument()
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getByRole('rowheader', { name: 'Feb' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: '180' })).toBeInTheDocument()
  })

  it('shows a tooltip for the point nearest the pointer', () => {
    const { container } = render(<Chart data={data} xKey="month" series={series} />)
    expect(container.querySelector('[data-slot="chart-tooltip"]')).toBeNull()
    const overlay = container.querySelector('[data-slot="chart-overlay"]')!
    overlay.getBoundingClientRect = () => ({ left: 0, right: 500, top: 0, bottom: 200, width: 500, height: 200, x: 0, y: 0, toJSON() {} })
    fireEvent.pointerMove(overlay, { clientX: 5 })
    const tip = container.querySelector('[data-slot="chart-tooltip"]')!
    expect(tip.textContent).toContain('Jan')
    expect(tip.textContent).toContain('100')
    fireEvent.pointerLeave(overlay)
    expect(container.querySelector('[data-slot="chart-tooltip"]')).toBeNull()
  })

  it('can hide the tooltip and legend', () => {
    const { container } = render(<Chart data={data} xKey="month" series={series} showTooltip={false} showLegend={false} />)
    const overlay = container.querySelector('[data-slot="chart-overlay"]')!
    fireEvent.pointerMove(overlay, { clientX: 5 })
    expect(container.querySelector('[data-slot="chart-tooltip"]')).toBeNull()
    expect(container.querySelector('ul')).toBeNull()
  })

  it('copes with empty and single-row data', () => {
    expect(() => render(<Chart data={[]} xKey="month" series={series} />)).not.toThrow()
    expect(() => render(<Chart data={[data[0]]} xKey="month" series={series} />)).not.toThrow()
  })
})
