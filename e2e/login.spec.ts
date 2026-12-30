import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { fakeApi, PASSWORD, setHourOf } from './helpers'

test('signs in from the landing and signs out from the dashboard', async ({ page }) => {
  await fakeApi(page)
  await page.goto('/')
  await page.getByRole('main').getByRole('link', { name: 'Iniciar sesión' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Bienvenido' })).toBeVisible()

  // By role: Next keeps the landing page hidden, and its form has an email too.
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('ana@empresa.com')
  await page.getByLabel('Contraseña', { exact: true }).fill(PASSWORD)
  await page.keyboard.press('Enter')

  await expect(page).toHaveURL('/dashboard')
  await expect(page.getByRole('heading', { level: 1, name: 'Vista general' })).toBeVisible()

  await page.getByRole('button', { name: 'Mi cuenta' }).click()
  await page.getByRole('group', { name: 'Mi cuenta' }).getByText('Cerrar sesión').click()
  await expect(page).toHaveURL('/login')

  // The back button does not bring the closed session back.
  await page.goBack()
  await expect(page.getByText('Ana', { exact: true })).toHaveCount(0)
  await page.goto('/dashboard')
  await expect(page).toHaveURL('/login')
})

test('who already has a session does not see the login', async ({ page }) => {
  await fakeApi(page, { isSignedIn: true })
  await page.goto('/login')

  await expect(page).toHaveURL('/dashboard')
})

test('the form does not move when the field errors appear', async ({ page }) => {
  await page.goto('/login')
  const button = page.getByRole('button', { name: 'Iniciar sesión' })
  const before = await button.boundingBox()

  await button.click()

  await expect(page.getByText('Escribe tu correo')).toBeVisible()
  expect(await button.boundingBox()).toEqual(before)
})

test('does not offer sign-up, "remember me" or social access', async ({ page }) => {
  await page.goto('/login')

  await expect(page.getByText(/regístrate|recordarme|google|microsoft/i)).toHaveCount(0)
})

test('fits every width of the design', async ({ page }) => {
  await page.goto('/login')
  for (const width of [360, 390, 768, 1024, 1200, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    expect(overflow, `at ${width}px`).toBe(0)
  }
})

for (const theme of ['light', 'dark'] as const) {
  test.describe(`theme: ${theme}`, () => {
    test('has no accessibility issues, also with errors', async ({ page }) => {
      await setHourOf(page, theme)
      await fakeApi(page)
      await page.goto('/login')
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

      await page.getByLabel('Correo electrónico').fill('otra@empresa.com')
      await page.getByLabel('Contraseña', { exact: true }).fill('incorrecta')
      await page.getByRole('button', { name: 'Iniciar sesión' }).click()
      await expect(page.getByText('El correo o la contraseña no coinciden')).toBeVisible()

      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    })
  })
}

for (const theme of ['light', 'dark'] as const) {
  test(`shows the product photo of the ${theme} theme`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await setHourOf(page, theme)
    await page.goto('/login')
    const photo = page.getByRole('img', { name: /^Panel de Stratos/ })
    await expect(photo).toHaveCount(1)
    await expect
      .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth && img.currentSrc))
      .toContain(`product-${theme}`)
  })
}
