import type { Page, Route } from '@playwright/test'

/** In Mexico City: the theme depends on the sun there. */
export const HOURS = {
  light: new Date('2027-01-15T18:00:00Z'), // 12:00
  dark: new Date('2027-01-16T03:00:00Z'), // 21:00
} as const

/** Call it before opening the page. Timers keep running. */
export function setHourOf(page: Page, theme: keyof typeof HOURS) {
  return page.clock.setFixedTime(HOURS[theme])
}

export const PASSWORD = 'Clave-2026'

const ADMIN = {
  id: '6f1c1d0e-0000-4000-8000-000000000001',
  firstName: 'Ana',
  lastName: 'Ruiz',
  email: 'ana@empresa.com',
  phone: null,
  company: 'Torre Norte',
  role: 'ADMIN',
}

type FakeApiOptions = { role?: 'ADMIN' | 'CLIENT'; isSignedIn?: boolean }

/**
 * Answers like the API, so the tests need no backend. The accounts are the ones of `ADMIN` with
 * `PASSWORD`, and the links of the emails are valid with `?token=valid`. Call it before opening
 * the page. Returns the paths that were called.
 */
export async function fakeApi(
  page: Page,
  { role = 'ADMIN', isSignedIn = false }: FakeApiOptions = {},
) {
  const profile = { ...ADMIN, role }
  const calls: string[] = []
  let hasSession = isSignedIn

  await page.route('http://localhost:3001/**', async (route: Route) => {
    const request = route.request()
    const path = new URL(request.url()).pathname
    const headers = {
      'Access-Control-Allow-Origin': new URL(page.url()).origin,
      'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Allow-Headers': 'content-type',
      'Access-Control-Allow-Methods': 'GET, POST',
    }
    const reply = (status: number, json?: object) =>
      route.fulfill({
        status,
        headers,
        ...(json && { contentType: 'application/json', body: JSON.stringify(json) }),
      })
    if (request.method() === 'OPTIONS') return reply(204)

    calls.push(path)
    const body = request.postDataJSON() as Record<string, string> | null
    const isLinkValid = body?.token === 'valid'
    switch (path) {
      case '/me':
        return hasSession ? reply(200, profile) : reply(401, { code: 'UNAUTHORIZED' })
      case '/auth/refresh':
        return reply(401, { code: 'INVALID_SESSION' })
      case '/auth/login':
        hasSession = body?.email === ADMIN.email && body?.password === PASSWORD
        return hasSession ? reply(200, profile) : reply(401, { code: 'INVALID_CREDENTIALS' })
      case '/auth/logout':
        hasSession = false
        return reply(204)
      case '/auth/accept-invite/verify':
      case '/auth/reset-password/verify':
        return isLinkValid ? reply(200, profile) : reply(400, { code: 'LINK_INVALID' })
      case '/auth/accept-invite':
        hasSession = isLinkValid
        return isLinkValid ? reply(200, profile) : reply(400, { code: 'INVITATION_LINK_INVALID' })
      default:
        // forgot-password, reset-password and demo-requests.
        return reply(204)
    }
  })
  return calls
}
