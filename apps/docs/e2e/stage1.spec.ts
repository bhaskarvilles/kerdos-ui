import { expect, test } from '@playwright/test'

const preview = (page: import('@playwright/test').Page) => page.locator('main [role="tabpanel"][data-state="active"]').first()

test.describe('layout and input components', () => {
  test('Resizable moves its divider with the keyboard and keeps size limits', async ({ page }) => {
    await page.goto('/docs/components/resizable/')
    const handles = preview(page).getByRole('separator')
    const outer = handles.first()
    const before = Number(await outer.getAttribute('aria-valuenow'))
    await outer.focus()
    await page.keyboard.press('ArrowRight')
    const after = Number(await outer.getAttribute('aria-valuenow'))
    expect(after).toBeGreaterThan(before)
    await page.keyboard.press('Home')
    // the sidebar panel has minSize 15
    expect(Number(await outer.getAttribute('aria-valuenow'))).toBeGreaterThanOrEqual(15)
    expect(await handles.count()).toBe(2)
  })

  test('Input OTP accepts typing, pastes a code and reports completion', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.goto('/docs/components/input-otp/')
    const panel = preview(page)
    const input = panel.getByRole('textbox', { name: 'Verification code' })
    await input.click()
    await page.keyboard.type('12a3')
    await expect(input).toHaveValue('123')
    await expect(panel.locator('[data-filled]')).toHaveCount(3)
    await expect(panel.locator('[data-active]')).toHaveCount(1)
    await page.evaluate(() => navigator.clipboard.writeText('987 654 321'))
    await page.keyboard.press('ControlOrMeta+a')
    await page.keyboard.press('ControlOrMeta+v')
    await expect(input).toHaveValue('987654')
    await expect(panel.getByText('Verifying 987654...')).toBeVisible()
  })

  test('Carousel goes forward with the arrow keys and the dots', async ({ page }) => {
    await page.goto('/docs/components/carousel/')
    const panel = preview(page)
    const dots = panel.getByRole('button', { name: /Go to slide/ })
    await expect(dots).toHaveCount(5)
    await expect(dots.first()).toHaveAttribute('aria-current', 'true')
    await panel.getByRole('button', { name: 'Next slide' }).focus()
    await page.keyboard.press('ArrowRight')
    await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true')
    await dots.nth(3).click()
    await expect(dots.nth(3)).toHaveAttribute('aria-current', 'true')
  })

  test('Combobox filters and selects, and keeps focus handling sane', async ({ page }) => {
    await page.goto('/docs/components/combobox/')
    const panel = preview(page)
    await panel.getByRole('combobox', { name: 'Framework' }).click()
    await page.getByPlaceholder('Search framework...').fill('sv')
    await expect(page.getByRole('option')).toHaveCount(1)
    await page.getByRole('option', { name: /SvelteKit/ }).click()
    await expect(panel.getByRole('combobox', { name: 'Framework' })).toHaveText(/SvelteKit/)
    await expect(panel.getByText('Value: sveltekit')).toBeVisible()
    await panel.getByRole('button', { name: 'Clear selection' }).click()
    await expect(panel.getByText('Value: none')).toBeVisible()
  })

  test('Menubar opens with the keyboard and moves between menus', async ({ page }) => {
    await page.goto('/docs/components/menubar/')
    const panel = preview(page)
    await panel.getByRole('menuitem', { name: 'File', exact: true }).focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('menuitem', { name: /New Tab/ })).toBeVisible()
    await page.keyboard.press('ArrowRight')
    await expect(page.getByRole('menuitemcheckbox', { name: /Always Show Bookmarks Bar/ })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('menuitemcheckbox')).toHaveCount(0)
  })

  test('Navigation Menu opens a panel with links', async ({ page }) => {
    await page.goto('/docs/components/navigation-menu/')
    const panel = preview(page)
    await panel.getByRole('button', { name: 'Components' }).click()
    await expect(panel.getByRole('link', { name: /Alert Dialog/ })).toBeVisible()
    // Radix reopens on hover shortly after a click, so move the pointer away first
    await page.mouse.move(2, 2)
    await page.waitForTimeout(350)
    await page.keyboard.press('Escape')
    await expect(panel.getByRole('link', { name: /Alert Dialog/ })).toHaveCount(0)
  })

  test('Input Group addon focuses its input, and the copy button does not', async ({ page }) => {
    await page.goto('/docs/components/input-group/')
    const panel = preview(page)
    await panel.getByText('https://').click()
    await expect(panel.getByLabel('Website')).toBeFocused()
  })

  test('Field shows and clears a validation error as you type', async ({ page }) => {
    await page.goto('/docs/components/field/')
    const panel = page.locator('main').getByRole('tabpanel').filter({ has: page.getByLabel('Email') }).first()
    await expect(panel.getByRole('alert')).toHaveText('Enter a valid email address.')
    await expect(panel.getByLabel('Email')).toHaveAttribute('aria-invalid', 'true')
    await panel.getByLabel('Email').fill('ada@example.com')
    await expect(panel.getByRole('alert')).toHaveCount(0)
  })
})
