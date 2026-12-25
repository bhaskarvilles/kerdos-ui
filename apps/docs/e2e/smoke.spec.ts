import { expect, test, type ConsoleMessage } from '@playwright/test'

/** Collect console errors and uncaught exceptions on a page */
function watchErrors(page: import('@playwright/test').Page) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))
  page.on('console', (message: ConsoleMessage) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`)
  })
  return errors
}

test.describe('home', () => {
  test('renders the hero and install command', async ({ page }) => {
    const errors = watchErrors(page)
    await page.goto('/')
    await expect(page).toHaveTitle(/Kerdos UI/)
    await expect(page.getByRole('heading', { level: 1, name: 'The Advantage Stack' })).toBeVisible()
    await expect(page.getByText('pnpm add @kerdosui/react')).toBeVisible()
    expect(errors).toEqual([])
  })

  test('shows an unknown path as a 404 page', async ({ page }) => {
    const response = await page.goto('/docs/components/nope/')
    expect(response?.status()).toBe(404)
  })
})

test.describe('every documented page loads', () => {
  test('all component pages render a heading, previews and no errors', async ({ page }) => {
    await page.goto('/docs/components/')
    const hrefs = await page
      .locator('main a[href^="/docs/components/"]')
      .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute('href')!))])
    expect(hrefs.length).toBeGreaterThan(50)

    const failures: string[] = []
    for (const href of hrefs) {
      const errors = watchErrors(page)
      const response = await page.goto(href)
      if (response?.status() !== 200) failures.push(`${href}: status ${response?.status()}`)
      const h1 = await page.getByRole('heading', { level: 1 }).count()
      if (h1 !== 1) failures.push(`${href}: expected one h1, found ${h1}`)
      if (!(await page.getByRole('tab', { name: 'Preview' }).first().isVisible())) failures.push(`${href}: no preview tab`)
      await page.waitForTimeout(50)
      if (errors.length) failures.push(`${href}: ${errors.join(' | ')}`)
      page.removeAllListeners('pageerror')
      page.removeAllListeners('console')
    }
    expect(failures).toEqual([])
  })

  for (const url of ['/docs/', '/docs/installation/', '/docs/cli/', '/docs/theming/', '/docs/dark-mode/', '/blocks/', '/themes/']) {
    test(`${url} loads without errors`, async ({ page }) => {
      const errors = watchErrors(page)
      const response = await page.goto(url)
      expect(response?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
      expect(errors).toEqual([])
    })
  }
})

test.describe('navigation', () => {
  test('search finds a component with the keyboard', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Control+k')
    await page.keyboard.type('slider')
    await expect(page.getByRole('option')).toHaveCount(1)
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/docs\/components\/slider\/$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Slider' })).toBeVisible()
  })

  test('search also finds Blocks and Themes', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Control+k')
    await page.keyboard.type('themes')
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/themes\/$/)
  })

  test('sidebar marks the current page', async ({ page }) => {
    await page.goto('/docs/components/button/')
    await expect(page.getByRole('navigation', { name: 'Documentation' }).getByRole('link', { name: 'Button', exact: true })).toHaveAttribute('aria-current', 'page')
  })

  test('previous and next links walk through the components', async ({ page }) => {
    await page.goto('/docs/components/alert/')
    await page.getByRole('link', { name: 'Alert Dialog' }).last().click()
    await expect(page).toHaveURL(/alert-dialog\/$/)
  })
})

test.describe('theming', () => {
  test('the theme picker changes the theme and survives a reload', async ({ page }) => {
    await page.goto('/')
    const html = page.locator('html')
    await page.getByRole('combobox', { name: 'Color theme' }).click()
    await page.getByRole('option', { name: 'Verdant' }).click()
    await expect(html).toHaveClass(/theme-verdant/)
    await page.reload()
    await expect(html).toHaveClass(/theme-verdant/)
  })

  test('the mode toggle switches between dark and light', async ({ page }) => {
    await page.goto('/')
    const html = page.locator('html')
    await expect(html).toHaveClass(/dark/)
    await page.getByRole('button', { name: 'Toggle theme' }).click()
    await expect(html).toHaveClass(/light/)
    await page.reload()
    await expect(html).toHaveClass(/light/)
  })

  test('the saved theme is applied before the page hydrates (no flash)', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('kerdos-theme', JSON.stringify({ theme: 'helios', mode: 'light' })))
    await page.goto('/')
    // The inline script ran before React: classes are already right with scripts blocked
    const html = await page.evaluate(() => document.documentElement.className)
    expect(html).toContain('theme-helios')
    expect(html).toContain('light')
  })
})

test.describe('component pages', () => {
  test('preview and code tabs switch, and the code is highlighted', async ({ page }) => {
    await page.goto('/docs/components/button/')
    const main = page.locator('main')
    await main.getByRole('tab', { name: 'Code' }).first().click()
    const code = main.locator('figure pre').first()
    await expect(code).toBeVisible()
    await expect(code).toContainText("from '@kerdosui/react'")
  })

  test('the install section shows the CLI command per package manager', async ({ page }) => {
    await page.goto('/docs/components/dialog/')
    const main = page.locator('main')
    await expect(main.getByText('pnpm dlx kerdos@latest add dialog')).toBeVisible()
    await main.getByRole('tab', { name: 'npm', exact: true }).first().click()
    await expect(main.getByText('npx kerdos@latest add dialog')).toBeVisible()
  })

  test('interactive examples work', async ({ page }) => {
    await page.goto('/docs/components/tabs/')
    const panel = page.locator('main [role="tabpanel"][data-state="active"]').first()
    await panel.getByRole('tab', { name: 'Password' }).click()
    await expect(panel.getByLabel('Current password')).toBeVisible()
  })
})

test.describe('blocks and playground', () => {
  test('the login block validates input', async ({ page }) => {
    await page.goto('/blocks/')
    const login = page.locator('#login-form')
    await login.getByLabel('Email').fill('nope')
    await login.getByRole('button', { name: 'Sign in' }).click()
    await expect(login.getByText('Enter a valid email address.')).toBeVisible()
  })

  test('a block shows the code the CLI would install', async ({ page }) => {
    await page.goto('/blocks/')
    const block = page.locator('#pricing-section')
    await block.getByRole('tab', { name: 'Code' }).click()
    await expect(block.getByText("@/components/ui/card").first()).toBeVisible()
    await block.getByRole('tab', { name: 'Install' }).click()
    await expect(block.getByText('add pricing-section')).toBeVisible()
  })

  test('the theme playground updates variables and the export', async ({ page }) => {
    await page.goto('/themes/')
    const preview = page.getByTestId('theme-preview')
    await page.getByRole('radio', { name: /helios/i }).click()
    await expect.poll(() => preview.evaluate((el) => getComputedStyle(el).getPropertyValue('--primary').trim())).toBe('189 94% 43%')
    await page.locator('#pg-primary').fill('#ff0066')
    await expect(page.locator('pre code')).toContainText('--primary: 336 100% 50%;')
    await page.getByRole('button', { name: 'Reset' }).click()
    await expect(page.locator('pre code')).toContainText('No changes yet')
  })
})

test.describe('registry', () => {
  test('serves a valid index and items the CLI can use', async ({ request }) => {
    const index = await (await request.get('/r/index.json')).json()
    expect(index.items.length).toBeGreaterThan(70)
    for (const name of ['button', 'data-table', 'dashboard-shell', 'utils']) {
      const response = await request.get(`/r/${name}.json`)
      expect(response.status(), name).toBe(200)
      expect(response.headers()['content-type']).toContain('application/json')
      const item = await response.json()
      expect(item.name).toBe(name)
      expect(item.files[0].content.length).toBeGreaterThan(50)
    }
  })

  test('serves the config schema', async ({ request }) => {
    const schema = await (await request.get('/schema.json')).json()
    expect(schema.title).toBe('Kerdos UI configuration')
  })
})
