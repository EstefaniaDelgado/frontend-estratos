import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Button } from './Button'
import { ButtonLink } from './ButtonLink'
import { IconButton } from './IconButton'
import { Bell } from 'lucide-react'

test('runs the action, and does not submit forms by default', async () => {
  const onClick = vi.fn()
  render(<Button onClick={onClick}>Guardar</Button>)

  const button = screen.getByRole('button', { name: 'Guardar' })
  await userEvent.click(button)

  expect(onClick).toHaveBeenCalledOnce()
  expect(button).toHaveAttribute('type', 'button')
})

test('while loading it keeps the focus but blocks clicks and submits', async () => {
  const onClick = vi.fn()
  const onSubmit = vi.fn((event) => event.preventDefault())
  render(
    <form onSubmit={onSubmit}>
      <input aria-label="Correo" />
      <Button type="submit" isLoading onClick={onClick}>
        Guardando
      </Button>
    </form>,
  )
  const user = userEvent.setup()

  const button = screen.getByRole('button', { name: 'Guardando' })
  await user.click(button)
  await user.type(screen.getByRole('textbox'), '{Enter}')

  expect(onClick).not.toHaveBeenCalled()
  expect(onSubmit).not.toHaveBeenCalled()
  expect(button).toBeEnabled()
  expect(button).toHaveAttribute('aria-busy', 'true')
})

test('disabled does not run the action', async () => {
  const onClick = vi.fn()
  render(
    <Button disabled onClick={onClick}>
      Guardar
    </Button>,
  )

  await userEvent.click(screen.getByRole('button'))

  expect(onClick).not.toHaveBeenCalled()
})

test('ButtonLink is a real link', () => {
  render(<ButtonLink href="/login">Iniciar sesión</ButtonLink>)

  expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', '/login')
})

test('IconButton has an accessible name', () => {
  render(<IconButton icon={Bell} label="Notificaciones" />)

  expect(screen.getByRole('button', { name: 'Notificaciones' })).toBeInTheDocument()
})
