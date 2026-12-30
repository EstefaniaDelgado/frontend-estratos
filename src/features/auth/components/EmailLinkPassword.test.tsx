import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { type EmailLinkKind, getEmailLinkOwner, setPassword } from '../api'
import { enterPlatform } from '../session-navigation'
import { EmailLinkPassword } from './EmailLinkPassword'

vi.mock('next/navigation', () => ({ useSearchParams: () => new URLSearchParams('token=abc') }))
// Outside Next, the imported images have no size.
vi.mock('@/components/layout/Logo', () => ({ Logo: () => null }))
vi.mock('../api', () => ({ getEmailLinkOwner: vi.fn(), setPassword: vi.fn() }))
vi.mock('../session-navigation', () => ({ enterPlatform: vi.fn() }))

const OWNER = { firstName: 'Ana', lastName: 'Ruiz', email: 'ana@empresa.com' }

async function save(kind: EmailLinkKind) {
  render(<EmailLinkPassword kind={kind} />)
  await userEvent.type(await screen.findByLabelText('Nueva contraseña'), 'Clave-2026')
  await userEvent.type(screen.getByLabelText('Confirmar contraseña'), 'Clave-2026{Enter}')
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(getEmailLinkOwner).mockResolvedValue(OWNER)
  vi.mocked(setPassword).mockResolvedValue(true)
})

test('an invitation shows the account, creates the password and signs in', async () => {
  await save('accept-invite')

  await vi.waitFor(() => expect(enterPlatform).toHaveBeenCalledOnce())
  expect(screen.getByText('ana@empresa.com')).toBeInTheDocument()
  expect(setPassword).toHaveBeenCalledWith('accept-invite', 'abc', 'Clave-2026')
})

test('a recovery saves the password and asks to sign in', async () => {
  await save('reset-password')

  expect(await screen.findByRole('heading', { name: 'Contraseña guardada' })).toHaveFocus()
  expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', '/login')
  expect(enterPlatform).not.toHaveBeenCalled()
})

test.each([
  ['accept-invite', 'Pide al administrador', 0],
  ['reset-password', 'Pide uno nuevo', 1],
] as const)('an invalid link of %s explains what to do', async (kind, text, requestLinks) => {
  vi.mocked(getEmailLinkOwner).mockResolvedValue(null)

  render(<EmailLinkPassword kind={kind} />)

  expect(await screen.findByText(new RegExp(text))).toBeInTheDocument()
  expect(screen.queryAllByRole('link', { name: 'Pedir un enlace nuevo' })).toHaveLength(
    requestLinks,
  )
})

test('the link can stop being valid while the form is open', async () => {
  vi.mocked(setPassword).mockResolvedValue(false)

  await save('reset-password')

  expect(await screen.findByText('Este enlace ya no es válido')).toBeInTheDocument()
})

test('without connection it can be checked again', async () => {
  vi.mocked(getEmailLinkOwner).mockRejectedValueOnce(new TypeError('network'))

  render(<EmailLinkPassword kind="reset-password" />)
  await userEvent.click(await screen.findByRole('button', { name: 'Reintentar' }))

  expect(await screen.findByLabelText('Nueva contraseña')).toBeInTheDocument()
})
