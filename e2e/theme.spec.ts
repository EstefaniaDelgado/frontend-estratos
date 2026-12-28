import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { HOURS, setHourOf } from './helpers'

const PAGE_COLOR = { light: 'rgb(232, 236, 253)', dark: 'rgb(12, 11, 36)' } as const

for (const theme of ['light', 'dark'] as const) {
  // The system preference is the opposite one, to check that it is ignored.
  test.describe(`hour of the ${theme} theme`, () => {
    test.use({ colorScheme: theme === 'light' ? 'dark' : 'light' })

    test('is applied, with no accessibility issues', async ({ page }) => {
      await setHourOf(page, theme)
      await page.goto('/')

      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      await expect(page.locator('html')).toHaveCSS('background-color', PAGE_COLOR[theme])

      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations).toEqual([])
    })
  })
}

test('the manual choice survives a reload, before the first paint', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  page.on('pageerror', (error) => errors.push(error.message))
  await setHourOf(page, 'light')

  await page.goto('/')
  await page.getByRole('button', { name: 'Tema oscuro' }).click()
  await expect(page.locator('html')).toHaveCSS('background-color', PAGE_COLOR.dark)

  // Records the theme as soon as <body> gets its first content, before hydration.
  await page.addInitScript(() => {
    new MutationObserver((_, observer) => {
      if (!document.querySelector('main')) return
      document.documentElement.dataset.themeAtFirstContent = document.documentElement.dataset.theme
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

test('the manual choice is lost when the browser is closed', async ({ browser }) => {
  const html = async (choose: boolean) => {
    const context = await browser.newContext()
    const page = await context.newPage()
    await setHourOf(page, 'light')
    await page.goto('/')
    if (choose) await page.getByRole('button', { name: 'Tema oscuro' }).click()
    const theme = await page.locator('html').getAttribute('data-theme')
    await context.close()
    return theme
  }

  expect(await html(true)).toBe('dark')
  expect(await html(false)).toBe('light')
})

test('changes by itself at sunset with the app open', async ({ page }) => {
  await page.clock.install({ time: HOURS.light })
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Tema claro' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )

  await page.clock.fastForward('08:00:00')

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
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
