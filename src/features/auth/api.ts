import type { LoginValues } from './schemas'

export type SignInResult =
  { ok: true } | { ok: false; reason: 'invalid-credentials' | 'account-disabled' }

/** Demo accounts. They protect nothing: they only let us walk through the flow without an API. */
const DEMO_PASSWORD = 'Stratos2026'
const DEMO_ACCOUNTS: Record<string, 'active' | 'disabled'> = {
  'demo@stratos.com': 'active',
  'desactivada@stratos.com': 'disabled',
}
const MOCK_DELAY = 500

/** Simulated until the API exists. Throws when the service fails. */
export async function signIn({ email, password }: LoginValues): Promise<SignInResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY))

  const status = DEMO_ACCOUNTS[email.toLowerCase()]
  if (!status || password !== DEMO_PASSWORD) return { ok: false, reason: 'invalid-credentials' }
  // Only with the right password, so it does not reveal who has an account.
  if (status === 'disabled') return { ok: false, reason: 'account-disabled' }
  return { ok: true }
}
