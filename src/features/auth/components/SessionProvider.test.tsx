import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { ApiError } from '@/lib/api'
import { getProfile, type Profile, signOut } from '../api'
import { leavePlatform } from '../session-navigation'
import { SessionProvider, useSession } from './SessionProvider'

vi.mock('../api', () => ({ getProfile: vi.fn(), signOut: vi.fn() }))
vi.mock('../session-navigation', () => ({ leavePlatform: vi.fn() }))

function PrivatePage() {
  const { profile, signOut, hasSignOutFailed } = useSession()
  return (
    <>
      <p>Hola, {profile.firstName}</p>
      {hasSignOutFailed && <p>No se cerró</p>}
      <button onClick={signOut}>Salir</button>
    </>
  )
}

const renderPage = () =>
  render(
    <SessionProvider
      loading={<p>Cargando</p>}
      renderError={(retry) => <button onClick={retry}>Reintentar</button>}
    >
      <PrivatePage />
    </SessionProvider>,
  )

beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(getProfile).mockResolvedValue({ firstName: 'Ana' } as Profile)
})

test('without a session it goes to the login and shows nothing private', async () => {
  vi.mocked(getProfile).mockRejectedValue(new ApiError(401, 'INVALID_SESSION'))
  renderPage()

  await vi.waitFor(() => expect(leavePlatform).toHaveBeenCalledOnce())
  expect(screen.getByText('Cargando')).toBeInTheDocument()
  expect(screen.queryByText(/Hola/)).not.toBeInTheDocument()
})

test('if the API does not answer it does not close the session: it can be retried', async () => {
  vi.mocked(getProfile).mockRejectedValueOnce(new TypeError('network'))
  renderPage()

  await userEvent.click(await screen.findByRole('button', { name: 'Reintentar' }))

  expect(await screen.findByText('Hola, Ana')).toBeInTheDocument()
  expect(leavePlatform).not.toHaveBeenCalled()
})

test('signs out and leaves', async () => {
  renderPage()
  await userEvent.click(await screen.findByRole('button', { name: 'Salir' }))

  expect(signOut).toHaveBeenCalledOnce()
  expect(leavePlatform).toHaveBeenCalledOnce()
})

test('if it cannot sign out it says so and stays', async () => {
  vi.mocked(signOut).mockRejectedValue(new TypeError('network'))
  renderPage()
  await userEvent.click(await screen.findByRole('button', { name: 'Salir' }))

  expect(await screen.findByText('No se cerró')).toBeInTheDocument()
  expect(leavePlatform).not.toHaveBeenCalled()
})
