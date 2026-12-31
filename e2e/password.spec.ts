import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'
import { fakeApi, PASSWORD, setHourOf } from './helpers'

async function fillPasswords(page: Page) {
  await page.getByLabel('Nueva contraseña').fill(PASSWORD)
  await page.getByLabel('Confirmar contraseña').fill(PASSWORD)
}

test('asks for the recovery link', async ({ page }) => {
  const calls = await fakeApi(page)
  await page.goto('/login')
  await page.getByRole('link', { name: '¿Olvidaste tu contraseña?' }).click()

  await expect(page.getByRole('heading', { name: 'Recupera tu contraseña' })).toBeVisible()

  // By role: Next keeps the login hidden, and it has an email too.
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('ana@empresa.com')
  await page.getByRole('button', { name: 'Enviar enlace de recuperación' }).click()

  await expect(page.getByRole('heading', { level: 1, name: 'Revisa tu correo' })).toBeFocused()
  await expect(page.getByText('ana@empresa.com')).toBeVisible()
  expect(calls).toContain('/auth/forgot-password')
})

test('sends the recovery link again after a minute', async ({ page }) => {
  await page.clock.install()
  const calls = await fakeApi(page)
  const timesSent = () => calls.filter((path) => path === '/auth/forgot-password').length
  await page.goto('/forgot-password')
  await page.getByRole('textbox', { name: 'Correo electrónico' }).fill('ana@empresa.com')
  await page.getByRole('button', { name: 'Enviar enlace de recuperación' }).click()

  const resend = page.getByRole('button', { name: /^Reenviar enlace/ })
  await expect(resend).toHaveAttribute('aria-disabled', 'true')
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await resend.click({ force: true })
  expect(timesSent()).toBe(1)

  await page.clock.runFor(61_000)
  await expect(resend).toHaveText('Reenviar enlace')
  await resend.click()

  await expect(page.getByText('Listo, volvimos a enviarlo.')).toBeVisible()
  await expect(resend).toBeFocused()
  await expect(resend).toHaveAttribute('aria-disabled', 'true')
  expect(timesSent()).toBe(2)
})

test('saves a new password from the recovery link', async ({ page }) => {
  await fakeApi(page)
  await page.goto('/reset-password?token=valid')
  await fillPasswords(page)
  await page.getByRole('button', { name: 'Guardar contraseña' }).click()

  await expect(page.getByRole('heading', { level: 1, name: 'Contraseña guardada' })).toBeVisible()
  await page.getByRole('link', { name: 'Iniciar sesión' }).click()
  await expect(page).toHaveURL('/login')
})

test('an invitation ends inside the platform', async ({ page }) => {
  await fakeApi(page)
  await page.goto('/accept-invite?token=valid')
  await fillPasswords(page)
  await page.getByRole('button', { name: 'Crear contraseña e ingresar' }).click()

  await expect(page).toHaveURL('/dashboard')
  await expect(page.getByRole('heading', { level: 1, name: 'Vista general' })).toBeVisible()
})

for (const path of ['/accept-invite', '/reset-password?token=used']) {
  test(`explains that the link is not valid: ${path}`, async ({ page }) => {
    await fakeApi(page)
    await page.goto(path)

    await expect(
      page.getByRole('heading', { level: 1, name: 'Este enlace ya no es válido' }),
    ).toBeVisible()
  })
}

for (const theme of ['light', 'dark'] as const) {
  test(`access pages are accessible and fit the screen (${theme})`, async ({ page }) => {
    await setHourOf(page, theme)
    await fakeApi(page)
    for (const [path, title] of [
      ['/forgot-password', 'Recupera tu contraseña'],
      ['/accept-invite?token=valid', 'Crea tu contraseña'],
      ['/reset-password?token=used', 'Este enlace ya no es válido'],
    ] as const) {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
      expect((await new AxeBuilder({ page }).analyze()).violations, path).toEqual([])
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, path).toBe(0)
    }
  })
}
