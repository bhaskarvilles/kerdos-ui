import type { ComponentDoc } from './types'

const className = {
  name: 'className',
  type: 'string',
  description: 'Additional classes merged with the defaults using cn().',
}

export const charts: ComponentDoc[] = [
  {
    slug: 'chart',
    title: 'Chart',
    description: 'Line, area and bar charts drawn as SVG with a grid, legend and tooltip.',
    category: 'Charts',
    isNew: true,
    examples: [
      { name: 'chart-area' },
      { name: 'chart-line', title: 'Line', description: 'Use color on a series to override the theme palette.' },
      { name: 'chart-bar', title: 'Bar', description: 'Bars are grouped by default. Format axis and tooltip values with formatY and formatValue.' },
      { name: 'chart-stacked', title: 'Stacked', description: 'Set stacked to pile series on top of each other.' },
    ],
    usage: {
      import: `import { Chart } from '@kerdosui/react'`,
      code: `<Chart
  type="area"
  data={[
    { month: 'Jan', sales: 120 },
    { month: 'Feb', sales: 180 },
  ]}
  xKey="month"
  series={[{ key: 'sales', label: 'Sales' }]}
  label="Sales by month"
/>`,
    },
    api: [
      { name: 'Chart', props: [
        { name: 'data', type: 'Record<string, string | number>[]', description: 'One row per x position.' },
        { name: 'xKey', type: 'string', description: 'Key of the x label in each row.' },
        { name: 'series', type: '{ key: string; label?: string; color?: string }[]', description: 'One entry per line, area or bar group. Colors default to the theme palette.' },
        { name: 'type', type: '"line" | "area" | "bar"', default: '"line"', description: 'Chart style.' },
        { name: 'height', type: 'number', default: '300', description: 'Height in px. The width fills the container.' },
        { name: 'curve', type: '"smooth" | "linear"', default: '"smooth"', description: 'Line shape for line and area.' },
        { name: 'stacked', type: 'boolean', default: 'false', description: 'Stack series (area and bar).' },
        { name: 'showGrid / showYAxis / showTooltip', type: 'boolean', default: 'true', description: 'Toggle each part.' },
        { name: 'showLegend', type: 'boolean', default: 'series.length > 1', description: 'Show the legend.' },
        { name: 'formatX / formatY / formatValue', type: 'function', description: 'Format x labels, y ticks (default 1.2K style) and tooltip values.' },
        { name: 'label', type: 'string', description: 'Accessible description of the chart.' },
      ] },
    ],
    accessibility: [
      'The SVG has role="img" and your label. A visually hidden table next to it lists every value, so screen reader users get the data.',
      'The tooltip follows the pointer. It is a visual aid only; the same values are in the table.',
      'Series use --primary and --chart-2 to --chart-5, so charts follow the active theme and dark mode. Pick colors with enough contrast against your background.',
    ],
  },
  {
    slug: 'sparkline',
    title: 'Sparkline',
    description: 'A tiny inline chart with no axes, for tables and stat cards.',
    category: 'Charts',
    isNew: true,
    examples: [{ name: 'sparkline-demo' }, { name: 'sparkline-types', title: 'Types' }],
    usage: {
      import: `import { Sparkline } from '@kerdosui/react'`,
      code: `<Sparkline data={[3, 5, 4, 8, 6, 9]} type="area" className="h-8 w-24 text-primary" />`,
    },
    api: [
      { name: 'Sparkline', props: [
        { name: 'data', type: 'number[]', description: 'Values, oldest first.' },
        { name: 'type', type: '"line" | "area" | "bar"', default: '"line"', description: 'Chart style.' },
        { name: 'curve', type: '"smooth" | "linear"', default: '"smooth"', description: 'Line shape.' },
        { name: 'strokeWidth', type: 'number', default: '2', description: 'Stays constant when resized.' },
        { name: 'label', type: 'string', description: 'Accessible description. Without it the chart is hidden from screen readers.' },
        className,
      ] },
    ],
    accessibility: ['Draws in currentColor and fills its box, so set size and color with classes such as h-8 w-24 text-primary.'],
  },
  {
    slug: 'stat-card',
    title: 'Stat Card',
    description: 'A metric with a trend indicator and an optional sparkline.',
    category: 'Charts',
    isNew: true,
    examples: [{ name: 'stat-card-demo' }, { name: 'stat-card-trends', title: 'Trend direction', description: 'Use invertTrend when a decrease is good news, such as latency or churn.' }],
    usage: {
      import: `import { StatCard } from '@kerdosui/react'`,
      code: `<StatCard
  title="Revenue"
  value="$45,231"
  change={12.5}
  changeLabel="vs last month"
  sparkline={[3, 5, 4, 8, 6, 9]}
/>`,
    },
    api: [
      { name: 'StatCard', props: [
        { name: 'title', type: 'ReactNode', description: 'What is measured.' },
        { name: 'value', type: 'ReactNode', description: 'The headline number, already formatted.' },
        { name: 'change', type: 'number', description: 'Percent change. Positive is up.' },
        { name: 'changeLabel', type: 'string', description: 'What the change compares to.' },
        { name: 'invertTrend', type: 'boolean', default: 'false', description: 'Treat a decrease as good.' },
        { name: 'sparkline', type: 'number[]', description: 'Values for the small trend chart.' },
        { name: 'icon', type: 'ReactNode', description: 'Icon at the top right.' },
        { name: 'description', type: 'ReactNode', description: 'Supporting text.' },
      ] },
    ],
    accessibility: ['The arrow is decorative. Screen readers hear "Up" or "Down" followed by the percentage.'],
  },
]
