import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const PAGE_COLOR = { light: 'rgb(232, 236, 253)', dark: 'rgb(12, 11, 36)' } as const

for (const theme of ['light', 'dark'] as const) {
  test.describe(`system preference: ${theme}`, () => {
    test.use({ colorScheme: theme })

    test('is applied, with no accessibility issues', async ({ page }) => {
      await page.goto('/')

      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      await expect(page.locator('html')).toHaveCSS('background-color', PAGE_COLOR[theme])

      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations).toEqual([])
    })
  })
}

test.describe('manual choice', () => {
  test.use({ colorScheme: 'light' })

  test('survives a reload and is applied before the first paint', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto('/')
    await page.getByRole('button', { name: 'Tema oscuro' }).click()
    await expect(page.locator('html')).toHaveCSS('background-color', PAGE_COLOR.dark)

    // Records the theme as soon as <body> gets its first content, before hydration.
    await page.addInitScript(() => {
      new MutationObserver((_, observer) => {
        if (!document.querySelector('main')) return
        document.documentElement.dataset.themeAtFirstContent =
          document.documentElement.dataset.theme
        observer.disconnect()
      }).observe(document, { childList: true, subtree: true })
    })
    await page.reload()

    await expect(page.locator('html')).toHaveAttribute('data-theme-at-first-content', 'dark')
    await expect(page.getByRole('button', { name: 'Tema oscuro' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(errors).toEqual([])
  })
})

test('rendered sizes match the design in pixels', async ({ page }) => {
  await page.goto('/ui')

  await expect(page.locator('body')).toHaveCSS('font-size', '15px')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('font-size', '36px')

  const button = page.getByRole('button', { name: 'Tema claro' })
  const touchArea = await button.evaluate((element) => {
    const { width, height } = getComputedStyle(element, '::before')
    return { width, height }
  })
  expect(await button.boundingBox()).toMatchObject({ width: 34, height: 34 })
  expect(touchArea).toEqual({ width: '44px', height: '44px' })
})
