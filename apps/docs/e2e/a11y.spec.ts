import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Pages that cover the main layouts and the denser components.
const pages = [
  '/',
  '/docs/',
  '/docs/installation/',
  '/docs/components/button/',
  '/docs/components/data-table/',
  '/docs/components/form/',
  '/docs/components/multi-select/',
  '/docs/components/file-upload/',
  '/docs/components/chart/',
  '/docs/components/calendar/',
  '/docs/components/input-otp/',
  '/docs/components/input-group/',
  '/docs/components/field/',
  '/docs/components/combobox/',
  '/docs/components/carousel/',
  '/docs/components/resizable/',
  '/docs/components/menubar/',
  '/docs/components/navigation-menu/',
  '/docs/components/item/',
  '/docs/components/empty/',
  '/docs/components/tool/',
  '/docs/components/plan/',
  '/docs/components/chain-of-thought/',
  '/docs/components/sources/',
  '/docs/components/inline-citation/',
  '/docs/components/confirmation/',
  '/docs/components/token-usage/',
  '/docs/components/model-selector/',
  '/docs/components/terminal/',
  '/docs/components/attachment/',
  '/docs/components/checkpoint/',
  '/docs/components/shimmer/',
  '/docs/components/tree-view/',
  '/docs/components/file-tree/',
  '/docs/components/button-group/',
  '/docs/components/native-select/',
  '/blocks/',
  '/themes/',
]

for (const mode of ['dark', 'light'] as const) {
  test.describe(`accessibility (${mode})`, () => {
    for (const url of pages) {
      test(`${url} has no serious or critical violations`, async ({ page }) => {
        await page.addInitScript(
          (m) => localStorage.setItem('kerdos-theme', JSON.stringify({ theme: 'kerdos', mode: m })),
          mode
        )
        await page.goto(url)
        await page.waitForLoadState('networkidle')
        const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
        const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
        expect(
          serious.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s), e.g. ${v.nodes[0]?.target.join(' ')}`)
        ).toEqual([])
      })
    }
  })
}
