import AxeBuilder from '@axe-core/playwright'
import { expect, type Page, test } from '@playwright/test'
import { fakeApi, setHourOf } from './helpers'

/** Opens the drawer where there is no sidebar, and returns the menu. */
async function openMenu(page: Page) {
  await expect(page.getByRole('button', { name: 'Notificaciones' })).toBeVisible()
  const opener = page.getByRole('button', { name: 'Abrir menú' })
  if (await opener.isVisible()) await opener.click()
  return page.getByRole('navigation', { name: 'Principal' })
}

test('without a session every private page goes to the login', async ({ page }) => {
  await fakeApi(page)
  for (const path of ['/dashboard', '/dashboard/devices/water', '/dashboard/admin/sites']) {
    await page.goto(path)
    await expect(page, path).toHaveURL('/login')
  }
})

test('an administrator can open every section of the menu', async ({ page }) => {
  await fakeApi(page, { isSignedIn: true })
  await page.goto('/dashboard')

  for (const name of [
    'Agua',
    'Gas',
    'Energía',
    'Alertas',
    'Reportes',
    'Usuarios',
    'Sitios',
    'Reglas y umbrales de alertas',
    'Estado de la ingesta',
    'Bitácora',
    'Ayuda',
    'Vista general',
  ]) {
    const menu = await openMenu(page)
    const group = menu.getByRole('button', { name: 'Administración' })
    if ((await group.getAttribute('aria-expanded')) === 'false') await group.click()
    await menu.getByRole('link', { name, exact: true }).click()
    await expect(page.getByRole('heading', { level: 1, name, exact: true })).toBeVisible()
    await expect(page).toHaveTitle(`${name} · Stratos`)
  }
})

test('a client does not see the sections of the administrator', async ({ page }) => {
  await fakeApi(page, { role: 'CLIENT', isSignedIn: true })
  await page.goto('/dashboard')
  const menu = await openMenu(page)
  await expect(menu.getByRole('link', { name: 'Agua' })).toBeVisible()
  await expect(menu.getByText(/^(Usuarios|Administración)$/)).toHaveCount(0)

  await page.goto('/dashboard/admin/sites')
  await expect(page.getByRole('heading', { name: 'No tienes acceso a esta sección' })).toBeVisible()
})

test('remembers the open groups of the menu', async ({ page }) => {
  await fakeApi(page, { isSignedIn: true })
  await page.goto('/dashboard')
  await (await openMenu(page)).getByRole('button', { name: 'Dispositivos' }).click()

  await page.reload()
  const menu = await openMenu(page)
  await expect(menu.getByRole('link', { name: 'Agua' })).toBeHidden()

  // The page is inside the group: it opens by itself.
  await page.goto('/dashboard/devices/gas')
  await expect((await openMenu(page)).getByRole('link', { name: 'Gas' })).toHaveAttribute(
    'aria-current',
    'page',
  )
})

test('if the API does not answer it offers to try again', async ({ page }) => {
  await page.route('http://localhost:3001/**', (route) => route.abort())
  await page.goto('/dashboard')
  await expect(
    page.getByRole('heading', { level: 1, name: 'No pudimos conectar con Stratos' }),
  ).toBeVisible()

  await page.unroute('http://localhost:3001/**')
  await fakeApi(page, { isSignedIn: true })
  await page.getByRole('button', { name: 'Reintentar' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Vista general' })).toBeVisible()
})

for (const theme of ['light', 'dark'] as const) {
  test(`is accessible and fits every width (${theme})`, async ({ page }) => {
    await setHourOf(page, theme)
    await fakeApi(page, { isSignedIn: true })
    await page.goto('/dashboard')
    await expect(page.getByRole('heading', { level: 1, name: 'Vista general' })).toBeVisible()
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

    await page.getByRole('button', { name: 'Mi cuenta' }).click()
    await expect(page.getByRole('group', { name: 'Mi cuenta' })).toBeInViewport({ ratio: 1 })
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

    for (const width of [360, 390, 768, 1024, 1200, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 })
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, `at ${width}px`).toBe(0)
    }
  })
}
