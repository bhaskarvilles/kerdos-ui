// @vitest-environment node
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

// Every theme, in light and dark, must meet WCAG 2.1 AA (4.5:1 for text)
// for the pairs the components actually render.
// Vitest runs from packages/core
const css = readFileSync(path.resolve(process.cwd(), '../tokens/src/tokens.css'), 'utf8')

type Vars = Record<string, string>
const palettes = new Map<string, Vars>() // "theme/mode" -> variables

for (const block of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const selector = block[1].replace(/\/\*[\s\S]*?\*\//g, '').trim()
  const vars: Vars = {}
  for (const v of block[2].matchAll(/--([\w-]+):\s*([^;]+);/g)) vars[v[1]] = v[2].trim()
  if (!vars.background) continue
  const mode = selector.includes('.dark') ? 'dark' : 'light'
  const theme = /\.theme-(\w+)/.exec(selector)?.[1] ?? 'kerdos'
  palettes.set(`${theme}/${mode}`, vars)
}

/** "239 84% 67%" -> relative luminance */
function luminance(hsl: string): number {
  const [h, s, l] = hsl.match(/-?[\d.]+/g)!.map(Number)
  const sat = s / 100
  const light = l / 100
  const a = sat * Math.min(light, 1 - light)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    return light - a * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1)))
  }
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * lin(f(0)) + 0.7152 * lin(f(8)) + 0.0722 * lin(f(4))
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// [text variable, background variable, why]
const pairs: [string, string, string][] = [
  ['foreground', 'background', 'body text'],
  ['card-foreground', 'card', 'text on cards'],
  ['popover-foreground', 'popover', 'text in menus and popovers'],
  ['primary-foreground', 'primary', 'primary buttons and badges'],
  ['secondary-foreground', 'secondary', 'secondary buttons'],
  ['accent-foreground', 'accent', 'hovered and selected items'],
  ['destructive-foreground', 'destructive', 'destructive buttons and badges'],
  ['muted-foreground', 'background', 'helper text'],
  ['muted-foreground', 'card', 'helper text on cards'],
  ['muted-foreground', 'muted', 'inactive tabs and muted panels'],
  ['muted-foreground', 'secondary', 'helper text on secondary surfaces'],
  // muted-foreground never sits on accent: menu shortcuts switch to accent-foreground when highlighted
  ['destructive', 'background', 'error text'],
  ['destructive', 'card', 'error text on cards'],
  ['primary', 'background', 'links and accents drawn as text'],
]

describe('theme tokens meet WCAG AA contrast', () => {
  it('finds all five themes in both modes', () => {
    expect([...palettes.keys()].sort()).toEqual(
      ['aurelius', 'helios', 'kerdos', 'obsidian', 'verdant'].flatMap((t) => [`${t}/dark`, `${t}/light`]).sort()
    )
  })

  for (const [name, vars] of palettes) {
    describe(name, () => {
      for (const [fg, bg, why] of pairs) {
        it(`${fg} on ${bg} (${why})`, () => {
          const ratio = contrast(vars[fg], vars[bg])
          expect(ratio, `${name}: ${fg} ${vars[fg]} on ${bg} ${vars[bg]} is ${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(4.5)
        })
      }
    })
  }
})
