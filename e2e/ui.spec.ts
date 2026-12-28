import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { setHourOf } from './helpers'

for (const theme of ['light', 'dark'] as const) {
  test.describe(`design system: ${theme}`, () => {
    test('components have no accessibility issues and fit the screen', async ({ page }) => {
      await setHourOf(page, theme)
      await page.goto('/ui')
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)

      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations).toEqual([])

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow).toBe(0)
    })
  })
}

test('controls have the heights of the design', async ({ page }) => {
  await page.goto('/ui')
  const heightOf = async (name: string) =>
    (await page.getByRole('button', { name, exact: true }).first().boundingBox())?.height

  expect(await heightOf('Guardar')).toBe(48)
  expect(await heightOf('Exportar')).toBe(44)
  expect(await heightOf('Notificaciones')).toBe(44)
  expect((await page.getByRole('link', { name: 'Hero' }).boundingBox())?.height).toBe(54)
  expect((await page.getByLabel('Correo corporativo').boundingBox())?.height).toBe(50)
})
