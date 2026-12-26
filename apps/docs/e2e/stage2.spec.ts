import { expect, test } from '@playwright/test'

const preview = (page: import('@playwright/test').Page) => page.locator('main [role="tabpanel"][data-state="active"]').first()

test.describe('AI elements and trees', () => {
  test('Tree View works with the keyboard alone', async ({ page }) => {
    await page.goto('/docs/components/tree-view/')
    const tree = preview(page).getByRole('tree', { name: 'Documentation' })
    // The selected item is the tree's one tab stop
    await tree.getByRole('treeitem', { name: 'Installation' }).focus()
    await page.keyboard.press('ArrowLeft')
    const start = tree.getByRole('treeitem', { name: 'Getting started' })
    await expect(start).toBeFocused()
    await page.keyboard.press('ArrowLeft')
    await expect(start).toHaveAttribute('aria-expanded', 'false')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('ArrowRight')
    const components = tree.getByRole('treeitem', { name: 'Components', exact: true })
    await expect(components).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('ArrowRight')
    await expect(tree.getByRole('treeitem', { name: 'Forms' })).toBeFocused()
    await page.keyboard.type('o')
    await expect(tree.getByRole('treeitem', { name: 'Overlay' })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(tree.getByRole('treeitem', { name: 'Overlay' })).toHaveAttribute('aria-selected', 'true')
    await expect(preview(page).getByText('Selected: overlay')).toBeVisible()
    await page.keyboard.press('End')
    await expect(tree.getByRole('treeitem', { name: 'Themes' })).toBeFocused()
    await expect(tree.getByRole('treeitem', { name: 'Themes' })).toHaveAttribute('aria-disabled', 'true')
  })

  test('File Tree opens files and only expands folders', async ({ page }) => {
    await page.goto('/docs/components/file-tree/')
    const tree = preview(page).getByRole('tree', { name: 'Project files' })
    await tree.getByRole('treeitem', { name: 'components' }).click()
    await tree.getByRole('treeitem', { name: 'starter.tsx' }).click()
    await expect(preview(page).getByText('src/components/starter.tsx', { exact: true })).toBeVisible()
  })

  test('Confirmation moves focus to the result after approving', async ({ page }) => {
    await page.goto('/docs/components/confirmation/')
    await preview(page).getByRole('button', { name: 'Approve' }).click()
    const status = preview(page).getByRole('status')
    await expect(status).toHaveText('Approved. Running the command.')
    await expect(status).toBeFocused()
  })

  test('Model Selector filters and picks a model', async ({ page }) => {
    await page.goto('/docs/components/model-selector/')
    await preview(page).getByRole('combobox', { name: 'Model: Claude Sonnet' }).click()
    await page.keyboard.type('gemini')
    await page.keyboard.press('Enter')
    await expect(preview(page).getByRole('combobox', { name: 'Model: Gemini Pro' })).toBeVisible()
    await expect(preview(page).getByText('gemini-pro')).toBeVisible()
  })

  test('Inline Citation opens its sources from the keyboard', async ({ page }) => {
    await page.goto('/docs/components/inline-citation/')
    const chip = preview(page).getByRole('button', { name: 'Sources: ui.kerdos.in +1' })
    await chip.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog').getByRole('link', { name: /Theming/ })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(chip).toBeFocused()
  })

  test('Terminal streams output and keeps it copyable', async ({ page }) => {
    await page.goto('/docs/components/terminal/')
    const log = preview(page).getByRole('log', { name: 'pnpm test output' })
    await expect(log).toContainText('131 passed')
    await preview(page).getByRole('button', { name: 'Run again' }).click()
    await expect(log).toHaveAttribute('aria-busy', 'true')
    await expect(log).toContainText('131 passed', { timeout: 10_000 })
    await expect(log).toHaveAttribute('aria-busy', 'false')
  })
})
