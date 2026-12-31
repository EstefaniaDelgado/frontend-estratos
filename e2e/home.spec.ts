import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { fakeApi, setHourOf } from './helpers'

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

test('the header stays on screen and does not cover the sections', async ({ page }) => {
  await page.goto('/')
  const header = page.locator('header')
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }),
  )
  await expect(header).toBeInViewport({ ratio: 1 })

  await page.goto('/#sectores')
  const title = page.getByRole('heading', { name: 'Hecho para quien administra varios puntos' })
  await expect(title).toBeInViewport()
  const headerBox = (await header.boundingBox())!
  await expect
    .poll(async () => (await title.boundingBox())!.y)
    .toBeGreaterThan(headerBox.y + headerBox.height)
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

for (const theme of ['light', 'dark'] as const) {
  test(`demo request (${theme}): opens, warns, is sent and starts again`, async ({ page }) => {
    await setHourOf(page, theme)
    const calls = await fakeApi(page)
    await page.goto('/')
    const open = page.getByRole('main').getByRole('button', { name: 'Solicitar demostración' })
    const dialog = page.getByRole('dialog', { name: 'Solicita una demostración' })

    await open.last().click()
    await dialog.getByRole('button', { name: 'Enviar solicitud' }).click()
    await expect(dialog.getByText('Escribe tu nombre')).toBeVisible()
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

    // Closing by mistake does not lose what was written.
    await dialog.getByLabel('Nombre').fill('Ana Ruiz')
    await page.keyboard.press('Escape')
    await open.last().click()
    await expect(dialog.getByLabel('Nombre')).toHaveValue('Ana Ruiz')

    await dialog.getByLabel('Empresa').fill('Torre Norte')
    await dialog.getByLabel('Correo electrónico').fill('ana@empresa.com')
    await dialog.getByRole('button', { name: 'Enviar solicitud' }).click()

    const sent = page.getByRole('dialog', { name: 'Recibimos tu solicitud' })
    await expect(sent.getByRole('heading')).toBeFocused()
    expect(calls).toEqual(['/demo-requests'])
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

    await sent.getByRole('button', { name: 'Cerrar' }).last().click()
    await open.last().click()
    await expect(dialog.getByLabel('Nombre')).toHaveValue('')
  })
}

for (const width of [360, 1440]) {
  test(`demo request closes with its button and the backdrop at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const open = page.getByRole('main').getByRole('button', { name: 'Solicitar demostración' })
    const dialog = page.getByRole('dialog', { name: 'Solicita una demostración' })

    await open.last().click()
    await dialog.getByRole('button', { name: 'Cerrar' }).click()
    await expect(dialog).toBeHidden()

    // Selecting text and releasing outside keeps it open.
    await open.last().click()
    await dialog.getByLabel('Nombre').hover()
    await page.mouse.down()
    await page.mouse.move(5, 5)
    await page.mouse.up()
    await expect(dialog).toBeVisible()

    await page.mouse.click(5, 5)
    await expect(dialog).toBeHidden()
  })
}

test('search engines only find the landing page', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  const robots = await (await request.get('/robots.txt')).text()

  expect(sitemap.match(/<loc>.*?<\/loc>/g)).toEqual(['<loc>https://stratos-iot.com</loc>'])
  expect(robots).toContain('Disallow: /dashboard')
})

test('has icons and an image to share', async ({ page, request }) => {
  await page.goto('/')
  const urls = [
    await page.locator('link[rel="icon"][type="image/svg+xml"]').getAttribute('href'),
    await page.locator('link[rel="apple-touch-icon"]').getAttribute('href'),
    await page.locator('meta[property="og:image"]').getAttribute('content'),
  ]
  for (const url of [...urls, '/favicon.ico']) {
    // The image to share has the address of the public site.
    const { pathname, search } = new URL(url!, page.url())
    const response = await request.get(pathname + search)
    expect(response.status(), pathname).toBe(200)
    expect(response.headers()['content-type']).toContain('image/')
  }
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  )
})

test('the logo does not touch the buttons of the header on small phones', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  for (const path of ['/', '/login']) {
    await page.goto(path)
    const header = page.locator('header')
    const logo = await header.getByRole('img', { name: 'Stratos' }).boundingBox()
    const button = await header.getByRole('button').first().boundingBox()
    expect(logo!.x + logo!.width).toBeLessThan(button!.x)
  }
})

test('tablets have their own hero photo', async ({ page }) => {
  await setHourOf(page, 'light')
  const photo = page.getByRole('img', { name: /^Medidores con señal/ })
  for (const [width, name] of [
    [768, 'hero-tablet-light'],
    [1024, 'hero-tablet-light'],
    [1025, 'hero-desktop-light'],
  ] as const) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect
      .poll(() => photo.evaluate((img: HTMLImageElement) => img.currentSrc))
      .toContain(name)
  }

  // The tall hero of the phones must not reach bigger screens.
  await page.setViewportSize({ width: 1440, height: 900 })
  const hero = page.locator('section').filter({ has: page.locator('h1') })
  expect((await hero.boundingBox())?.height).toBe(576)
})

for (const theme of ['light', 'dark'] as const) {
  test(`only downloads the photos of the ${theme} theme`, async ({ page, isMobile }) => {
    const photos = new Set<string>()
    page.on('request', (request) => {
      const name = /(?:hero|dashboard|sector)-[a-z]+-(?:light|dark)/.exec(request.url())
      if (name) photos.add(name[0])
    })
    await setHourOf(page, theme)
    await page.goto('/')

    const sectors = page.locator('#sectores img:visible')
    await expect(sectors).toHaveCount(4)
    const photosInView = [
      page.getByRole('img', { name: /^Medidores con señal/ }),
      page.getByRole('img', { name: /^Panel de control/ }),
      ...(await sectors.all()),
    ]
    for (const photo of photosInView) {
      await photo.scrollIntoViewIfNeeded()
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth))
        .toBeGreaterThan(0)
    }
    const shape = isMobile ? 'mobile' : 'desktop'
    expect([...photos].sort()).toEqual([
      `dashboard-${shape}-${theme}`,
      `hero-${shape}-${theme}`,
      `sector-companies-${theme}`,
      `sector-industry-${theme}`,
      `sector-properties-${theme}`,
      `sector-residential-${theme}`,
    ])
  })
}
