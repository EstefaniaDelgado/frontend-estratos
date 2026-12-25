import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { Field } from './Field'
import { PasswordField } from './PasswordField'

test('links the label and the error message with the input', () => {
  render(<Field label="Correo" hint="El de tu empresa" error="Escribe un correo válido" />)

  const input = screen.getByLabelText('Correo')

  expect(input).toBeInvalid()
  expect(input).toHaveAccessibleDescription('Escribe un correo válido')
})

test('without messages it is valid and has no description', () => {
  render(<Field label="Correo" />)

  const input = screen.getByLabelText('Correo')

  expect(input).toBeValid()
  expect(input).not.toHaveAttribute('aria-describedby')
})

test('shows and hides the password without losing what was typed', async () => {
  const user = userEvent.setup()
  render(<PasswordField label="Contraseña" />)
  const input = screen.getByLabelText('Contraseña')
  await user.type(input, 'Secreta1')

  expect(input).toHaveAttribute('type', 'password')
  await user.click(screen.getByRole('button', { name: 'Mostrar contraseña' }))
  expect(input).toHaveAttribute('type', 'text')
  expect(input).toHaveValue('Secreta1')

  await user.click(screen.getByRole('button', { name: 'Ocultar contraseña' }))
  expect(input).toHaveAttribute('type', 'password')
})
