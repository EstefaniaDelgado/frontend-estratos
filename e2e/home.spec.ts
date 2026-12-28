import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('landing loads in Spanish, without public sign-up or console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => message.type() === 'error' && errors.push(message.text()))
  await page.goto('/')

  await expect(page.locator('html')).toHaveAttribute('lang', 'es-MX')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Monitorea lo que importa, en tiempo real',
  )
  await expect(page.getByText(/crear cuenta|regístrate/i)).toHaveCount(0)
  expect(errors).toEqual([])
})

test('every internal link has a destination', async ({ page, request }) => {
  await page.goto('/')
  const hrefs = await page
    .locator('a[href]')
    .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href')!))])

  for (const href of hrefs) {
    const [path, hash] = href.split('#')
    if (hash) await expect(page.locator(`[id="${hash}"]`)).toHaveCount(1)
    else expect((await request.get(path || '/')).status(), href).toBe(200)
  }
})

test('questions open with the keyboard', async ({ page }) => {
  await page.goto('/')
  const answer = page.getByText('Sí. El panel permite ver todos los sitios o filtrar uno.')
  await expect(answer).toBeHidden()

  await page.locator('summary', { hasText: '¿Puedo ver varios sitios a la vez?' }).focus()
  await page.keyboard.press('Enter')

  await expect(answer).toBeVisible()
})

test('the skip link is the first stop of the keyboard', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')

  await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused()
})

test('has no horizontal scroll at any width of the design', async ({ page }) => {
  await page.goto('/')
  for (const width of [360, 390, 768, 1024, 1200, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow, `at ${width}px`).toBe(0)
  }
})

test.describe('menu below 1200px', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('opens, takes to a section and closes', async ({ page }) => {
    await page.goto('/')
    const menu = page.getByRole('dialog', { name: 'Menú' })

    await page.getByRole('button', { name: 'Abrir menú' }).click()
    await expect(menu).toBeVisible()
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

    await menu.getByRole('link', { name: 'Sectores' }).click()
    await expect(menu).toBeHidden()
    await expect(
      page.getByRole('heading', { name: 'Hecho para quien administra varios puntos' }),
    ).toBeInViewport()
  })

  test('closes with Escape, the backdrop and when the window grows', async ({ page }) => {
    await page.goto('/')
    const menu = page.getByRole('dialog', { name: 'Menú' })
    const open = page.getByRole('button', { name: 'Abrir menú' })

    await open.click()
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(open).toBeFocused()

    await open.click()
    await page.mouse.click(10, 400)
    await expect(menu).toBeHidden()

    await open.click()
    await page.setViewportSize({ width: 1440, height: 900 })
    await expect(menu).toBeHidden()
  })
})
