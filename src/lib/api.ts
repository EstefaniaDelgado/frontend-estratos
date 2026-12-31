import type { components } from './api-types'

/** Types of the API, generated from its contract with `pnpm api:types`. */
export type ApiSchemas = components['schemas']

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

/** The API answered with an error. If it could not be reached, `fetch` throws a TypeError. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    /** Stable identifier, such as `INVALID_CREDENTIALS`. */
    readonly code: string,
  ) {
    super(`${status} ${code}`)
    this.name = 'ApiError'
  }
}

export function isApiError(error: unknown, status: number) {
  return error instanceof ApiError && error.status === status
}

type RequestOptions = { method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'; body?: object }

/**
 * Calls the API. The session travels in cookies that this code cannot read. If the access one
 * expired, it renews the session once and repeats the call: a 401 here means there is no session.
 */
export async function api<T = void>(path: string, options: RequestOptions = {}): Promise<T> {
  try {
    return await send<T>(path, options)
  } catch (error) {
    // In /auth a 401 is the answer itself (for example, a wrong password).
    if (!isApiError(error, 401) || path.startsWith('/auth/')) throw error
  }
  await renewSession()
  return send<T>(path, options)
}

let renewal: Promise<void> | null = null

/** The renewal token works only once, so simultaneous calls share the same renewal. */
function renewSession() {
  renewal ??= send('/auth/refresh', { method: 'POST' })
    .catch((error: unknown) => {
      // 409: another tab has just renewed it, and the browser already has the new cookies.
      if (!isApiError(error, 409)) throw error
    })
    .finally(() => {
      renewal = null
    })
  return renewal
}

async function send<T = void>(path: string, { method = 'GET', body }: RequestOptions): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    credentials: 'include',
    cache: 'no-store',
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  })
  if (!response.ok) {
    // The body is not ours if a proxy answered.
    const error: Partial<ApiSchemas['ErrorDto']> = await response.json().catch(() => ({}))
    throw new ApiError(response.status, error.code ?? 'UNKNOWN')
  }
  return (response.status === 204 ? undefined : await response.json()) as T
}
