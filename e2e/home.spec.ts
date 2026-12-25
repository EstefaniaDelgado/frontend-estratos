import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('home page loads in Spanish', async ({ page }) => {
  await page.goto('/')

  await expect(page.locator('html')).toHaveAttribute('lang', 'es')
  await expect(page.getByRole('heading', { level: 1, name: 'Stratos' })).toBeVisible()
})

test('home page has no detectable accessibility issues', async ({ page }) => {
  await page.goto('/')

  const { violations } = await new AxeBuilder({ page }).analyze()

  expect(violations).toEqual([])
})
