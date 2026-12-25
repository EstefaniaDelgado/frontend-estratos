import type { LoginValues } from './schemas'

export type SignInResult = { ok: true } | { ok: false; reason: 'invalid-credentials' }

/** Demo account. It protects nothing: it only lets us walk through the flow without an API. */
const DEMO_ACCOUNT = { email: 'demo@stratos.com', password: 'Stratos2026' }
const MOCK_DELAY = 500

/** Simulated until the API exists. Throws when the service fails. */
export async function signIn({ email, password }: LoginValues): Promise<SignInResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY))

  const isValid = email.toLowerCase() === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password
  return isValid ? { ok: true } : { ok: false, reason: 'invalid-credentials' }
}
