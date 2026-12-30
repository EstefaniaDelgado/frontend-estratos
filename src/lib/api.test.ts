import { beforeEach, expect, test, vi } from 'vitest'
import { api, ApiError } from './api'

const fetchMock = vi.fn<(url: string, options: RequestInit) => Promise<Response>>()
vi.stubGlobal('fetch', fetchMock)

const reply = (status: number, body?: object) =>
  new Response(body && JSON.stringify(body), { status })
const getPaths = () => fetchMock.mock.calls.map(([url]) => new URL(url).pathname)

beforeEach(() => {
  fetchMock.mockReset()
})

test('sends the session cookies and returns the body', async () => {
  fetchMock.mockResolvedValue(reply(200, { id: '1' }))

  await expect(api('/me')).resolves.toEqual({ id: '1' })
  expect(fetchMock.mock.calls[0]?.[1]).toMatchObject({ method: 'GET', credentials: 'include' })
})

test('throws the status and the code of the error', async () => {
  fetchMock.mockResolvedValue(reply(403, { code: 'ACCOUNT_DISABLED' }))

  await expect(api('/auth/login', { method: 'POST' })).rejects.toEqual(
    new ApiError(403, 'ACCOUNT_DISABLED'),
  )
})

test('understands an error that does not come from the API', async () => {
  fetchMock.mockResolvedValue(new Response('<html>Bad gateway</html>', { status: 502 }))

  await expect(api('/me')).rejects.toMatchObject({ status: 502, code: 'UNKNOWN' })
})

test.each([204, 409])('renews the session (%i) and repeats the call', async (status) => {
  fetchMock
    .mockResolvedValueOnce(reply(401))
    .mockResolvedValueOnce(reply(status, status === 409 ? {} : undefined))
    .mockResolvedValueOnce(reply(200, { id: '1' }))

  await expect(api('/me')).resolves.toEqual({ id: '1' })
  expect(getPaths()).toEqual(['/me', '/auth/refresh', '/me'])
})

test('if the session ended it throws the 401 and does not insist', async () => {
  fetchMock.mockImplementation(async () => reply(401, { code: 'INVALID_SESSION' }))

  await expect(api('/me')).rejects.toMatchObject({ status: 401 })
  expect(getPaths()).toEqual(['/me', '/auth/refresh'])
})

test('a wrong password does not try to renew the session', async () => {
  fetchMock.mockResolvedValue(reply(401, { code: 'INVALID_CREDENTIALS' }))

  await expect(api('/auth/login', { method: 'POST' })).rejects.toMatchObject({ status: 401 })
  expect(getPaths()).toEqual(['/auth/login'])
})

test('simultaneous calls renew the session only once', async () => {
  let isRenewed = false
  fetchMock.mockImplementation(async (url) => {
    if (url.endsWith('/auth/refresh')) {
      isRenewed = true
      return reply(204)
    }
    return isRenewed ? reply(200, {}) : reply(401)
  })

  await Promise.all([api('/me'), api('/sites')])
  expect(getPaths().filter((path) => path === '/auth/refresh')).toHaveLength(1)
})
