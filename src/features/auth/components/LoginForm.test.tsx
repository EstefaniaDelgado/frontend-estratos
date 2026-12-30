import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { ApiError } from '@/lib/api'
import { getProfile, type Profile, signIn } from '../api'
import { enterPlatform } from '../session-navigation'
import { LoginForm } from './LoginForm'

vi.mock('../api', () => ({ getProfile: vi.fn(), signIn: vi.fn() }))
vi.mock('../session-navigation', () => ({ enterPlatform: vi.fn() }))

const getEmail = () => screen.getByLabelText('Correo electrónico')
const getPassword = () => screen.getByLabelText('Contraseña')

async function submit(email: string, password: string) {
  const user = userEvent.setup()
  render(<LoginForm />)
  if (email) await user.type(getEmail(), email)
  if (password) await user.type(getPassword(), password)
  // Enter from a field, as most people do.
  await user.type(getPassword(), '{Enter}')
}

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(getProfile).mockRejectedValue(new ApiError(401, 'UNAUTHORIZED'))
})

test('shows the errors, focuses the first one and does not call the service', async () => {
  await submit('', '')

  expect(await screen.findByText('Escribe tu correo')).toBeInTheDocument()
  expect(screen.getByText('Escribe tu contraseña')).toBeInTheDocument()
  expect(getEmail()).toHaveFocus()
  expect(signIn).not.toHaveBeenCalled()
})

test('goes to the dashboard and clears the password', async () => {
  vi.mocked(signIn).mockResolvedValue({ ok: true })

  await submit('ana@empresa.com', 'Secreta1')

  await vi.waitFor(() => expect(enterPlatform).toHaveBeenCalledOnce())
  expect(signIn).toHaveBeenCalledWith({ email: 'ana@empresa.com', password: 'Secreta1' })
  expect(getPassword()).toHaveValue('')
})

test('with wrong credentials it explains it and keeps the email', async () => {
  vi.mocked(signIn).mockResolvedValue({ ok: false, reason: 'invalid-credentials' })

  await submit('ana@empresa.com', 'otra')

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'El correo o la contraseña no coinciden',
  )
  expect(getEmail()).toHaveValue('ana@empresa.com')
  expect(getPassword()).toHaveFocus()
  expect(enterPlatform).not.toHaveBeenCalled()
})

test('says when the account is disabled', async () => {
  vi.mocked(signIn).mockResolvedValue({ ok: false, reason: 'account-disabled' })

  await submit('ana@empresa.com', 'Secreta1')

  expect(await screen.findByRole('alert')).toHaveTextContent('Tu cuenta está desactivada')
  expect(enterPlatform).not.toHaveBeenCalled()
})

test('says when the invitation is pending', async () => {
  vi.mocked(signIn).mockResolvedValue({ ok: false, reason: 'invitation-pending' })

  await submit('ana@empresa.com', 'Secreta1')

  expect(await screen.findByRole('alert')).toHaveTextContent('Tu invitación está pendiente')
})

test('asks to wait after too many attempts', async () => {
  vi.mocked(signIn).mockRejectedValue(new ApiError(429, 'TOO_MANY_REQUESTS'))

  await submit('ana@empresa.com', 'Secreta1')

  expect(await screen.findByRole('alert')).toHaveTextContent('Hiciste demasiados intentos')
})

test('who already has a session goes straight in', async () => {
  vi.mocked(getProfile).mockResolvedValue({} as Profile)

  render(<LoginForm />)

  await vi.waitFor(() => expect(enterPlatform).toHaveBeenCalledOnce())
})

test('if the service fails it says so and lets you try again', async () => {
  vi.mocked(signIn).mockRejectedValue(new Error('network'))

  await submit('ana@empresa.com', 'Secreta1')

  expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos iniciar sesión')
  expect(screen.getByRole('button', { name: 'Iniciar sesión' })).toBeEnabled()
})

test('does not send twice while it is loading', async () => {
  vi.mocked(signIn).mockReturnValue(new Promise(() => {}))
  await submit('ana@empresa.com', 'Secreta1')

  const button = await screen.findByRole('button', { name: 'Iniciando sesión' })
  await userEvent.click(button)

  expect(button).toHaveAttribute('aria-busy', 'true')
  expect(signIn).toHaveBeenCalledOnce()
})
