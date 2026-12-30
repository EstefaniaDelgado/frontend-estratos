import { api, ApiError, type ApiSchemas, isApiError } from '@/lib/api'
import type { LoginValues } from './schemas'

export type Profile = ApiSchemas['ProfileDto']
export type EmailLinkOwner = ApiSchemas['EmailLinkOwnerDto']
/** Emails with a link to define the password. They are also the paths of the API. */
export type EmailLinkKind = 'accept-invite' | 'reset-password'

const REJECTIONS = {
  INVALID_CREDENTIALS: 'invalid-credentials',
  ACCOUNT_DISABLED: 'account-disabled',
  INVITATION_PENDING: 'invitation-pending',
} as const

export type SignInRejection = (typeof REJECTIONS)[keyof typeof REJECTIONS]
export type SignInResult = { ok: true } | { ok: false; reason: SignInRejection }

const post = (path: string, body?: object) => api(path, { method: 'POST', body })

/** Throws when the service fails. */
export async function signIn(values: LoginValues): Promise<SignInResult> {
  try {
    await post('/auth/login', values)
    return { ok: true }
  } catch (error) {
    if (error instanceof ApiError && error.code in REJECTIONS) {
      return { ok: false, reason: REJECTIONS[error.code as keyof typeof REJECTIONS] }
    }
    throw error
  }
}

export const signOut = () => post('/auth/logout')

/** Throws a 401 if there is no session. */
export const getProfile = () => api<Profile>('/me')

/** Answers the same whether the account exists or not. */
export const requestPasswordReset = (email: string) => post('/auth/forgot-password', { email })

/** Who the link belongs to, or `null` if it expired or was already used. It does not use it up. */
export async function getEmailLinkOwner(kind: EmailLinkKind, token: string) {
  // The API rejects an empty or cut token too, but as invalid data.
  if (!token) return null
  try {
    return await api<EmailLinkOwner>(`/auth/${kind}/verify`, { method: 'POST', body: { token } })
  } catch (error) {
    if (isApiError(error, 400)) return null
    throw error
  }
}

/** Uses up the link. Returns false if it stopped being valid. An invitation also signs in. */
export async function setPassword(kind: EmailLinkKind, token: string, password: string) {
  try {
    await post(`/auth/${kind}`, { token, password })
    return true
  } catch (error) {
    if (error instanceof ApiError && error.code.endsWith('_LINK_INVALID')) return false
    throw error
  }
}
