/**
 * Kerdos UI Design Tokens
 * Core design system values for colors, spacing, typography, and more
 */

export const colors = {
  kerdos: {
    background: '#0a0e1a',
    foreground: '#f0ede8',
    card: '#12161f',
    'card-foreground': '#f0ede8',
    popover: '#12161f',
    'popover-foreground': '#f0ede8',
    primary: '#e8c97e',
    'primary-foreground': '#0a0e1a',
    secondary: '#1e2535',
    'secondary-foreground': '#f0ede8',
    muted: '#1e2535',
    'muted-foreground': '#8b92a7',
    accent: '#2a3142',
    'accent-foreground': '#f0ede8',
    destructive: '#ef4444',
    'destructive-foreground': '#fef2f2',
    border: '#1e2535',
    input: '#1e2535',
    ring: '#e8c97e',
  },
  obsidian: {
    background: '#000000',
    foreground: '#ffffff',
    card: '#0a0a0a',
    'card-foreground': '#ffffff',
    popover: '#0a0a0a',
    'popover-foreground': '#ffffff',
    primary: '#ffffff',
    'primary-foreground': '#000000',
    secondary: '#1a1a1a',
    'secondary-foreground': '#ffffff',
    muted: '#1a1a1a',
    'muted-foreground': '#737373',
    accent: '#262626',
    'accent-foreground': '#ffffff',
    destructive: '#dc2626',
    'destructive-foreground': '#fef2f2',
    border: '#262626',
    input: '#1a1a1a',
    ring: '#ffffff',
  },
  aurelius: {
    background: '#1a1410',
    foreground: '#f5f1e8',
    card: '#221c16',
    'card-foreground': '#f5f1e8',
    popover: '#221c16',
    'popover-foreground': '#f5f1e8',
    primary: '#d4a574',
    'primary-foreground': '#1a1410',
    secondary: '#2d2419',
    'secondary-foreground': '#f5f1e8',
    muted: '#2d2419',
    'muted-foreground': '#a89984',
    accent: '#3a2f22',
    'accent-foreground': '#f5f1e8',
    destructive: '#dc2626',
    'destructive-foreground': '#fef2f2',
    border: '#3a2f22',
    input: '#2d2419',
    ring: '#d4a574',
  },
  helios: {
    background: '#0a1420',
    foreground: '#e0f2fe',
    card: '#0f1b2a',
    'card-foreground': '#e0f2fe',
    popover: '#0f1b2a',
    'popover-foreground': '#e0f2fe',
    primary: '#06b6d4',
    'primary-foreground': '#0a1420',
    secondary: '#1e293b',
    'secondary-foreground': '#e0f2fe',
    muted: '#1e293b',
    'muted-foreground': '#94a3b8',
    accent: '#0e7490',
    'accent-foreground': '#e0f2fe',
    destructive: '#ef4444',
    'destructive-foreground': '#fef2f2',
    border: '#1e293b',
    input: '#1e293b',
    ring: '#06b6d4',
  },
  verdant: {
    background: '#0a1410',
    foreground: '#ecfdf5',
    card: '#0f1a15',
    'card-foreground': '#ecfdf5',
    popover: '#0f1a15',
    'popover-foreground': '#ecfdf5',
    primary: '#10b981',
    'primary-foreground': '#0a1410',
    secondary: '#1a2e23',
    'secondary-foreground': '#ecfdf5',
    muted: '#1a2e23',
    'muted-foreground': '#86a896',
    accent: '#047857',
    'accent-foreground': '#ecfdf5',
    destructive: '#ef4444',
    'destructive-foreground': '#fef2f2',
    border: '#1a2e23',
    input: '#1a2e23',
    ring: '#10b981',
  },
} as const

export const spacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
} as const

export const radii = {
  none: '0',
  sm: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  '3xl': '1.5rem',
  full: '9999px',
} as const

export const fontSizes = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
  '5xl': '3rem',
  '6xl': '3.75rem',
  '7xl': '4.5rem',
  '8xl': '6rem',
  '9xl': '8rem',
} as const

export const fontWeights = {
  thin: '100',
  extralight: '200',
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
  black: '900',
} as const

export const lineHeights = {
  none: '1',
  tight: '1.25',
  snug: '1.375',
  normal: '1.5',
  relaxed: '1.625',
  loose: '2',
} as const

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  none: 'none',
} as const

export const zIndices = {
  0: '0',
  10: '10',
  20: '20',
  30: '30',
  40: '40',
  50: '50',
  auto: 'auto',
} as const

export type ThemeName = keyof typeof colors
export type ColorToken = keyof (typeof colors)['kerdos']
export type SpacingToken = keyof typeof spacing
export type RadiusToken = keyof typeof radii
export type FontSizeToken = keyof typeof fontSizes
export type FontWeightToken = keyof typeof fontWeights
export type LineHeightToken = keyof typeof lineHeights
export type ShadowToken = keyof typeof shadows
export type ZIndexToken = keyof typeof zIndices

/**
 * Convert a hex color (#rgb or #rrggbb) to bare HSL channels ("H S% L%").
 * Kerdos CSS variables store channels so Tailwind can apply opacity
 * modifiers through `hsl(var(--primary) / 0.5)`.
 * Returns the input unchanged if it is not a hex color.
 */
export function hexToHsl(value: string): string {
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim())
  if (!match) return value
  let hex = match[1]
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((c) => c + c)
      .join('')
  }
  const r = parseInt(hex.slice(0, 2), 16) / 255
  const g = parseInt(hex.slice(2, 4), 16) / 255
  const b = parseInt(hex.slice(4, 6), 16) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const l = (max + min) / 2
  const d = max - min
  let h = 0
  let s = 0
  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1))
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`
}

/**
 * Generate CSS custom properties for a theme (dark palette).
 * The default `kerdos` theme has no class of its own, so its dark palette
 * is emitted under `.dark`.
 */
export function generateThemeCSS(themeName: ThemeName): string {
  const selector =
    themeName === 'kerdos' ? '.dark' : `.theme-${themeName}.dark`
  const cssVars = Object.entries(colors[themeName])
    .map(([key, value]) => `  --${key}: ${hexToHsl(value)};`)
    .join('\n')
  return `${selector} {\n${cssVars}\n}`
}

/**
 * Create custom theme CSS variables from overrides.
 * Hex colors are converted to HSL channels; other values (such as
 * `radius`) pass through unchanged. Apply the result as inline style or
 * inside a CSS rule.
 *
 * @example
 * createKerdosTheme({ primary: '#6366f1', radius: '0.75rem' })
 * // { '--primary': '239 84% 67%', '--radius': '0.75rem' }
 */
export function createKerdosTheme(
  overrides: Partial<Record<ColorToken | 'radius', string>> &
    Record<string, string | undefined>
): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined) continue
    vars[`--${key}`] = key === 'radius' ? value : hexToHsl(value)
  }
  return vars
}
