import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { sendDemoRequest } from '../api'
import { DemoRequestForm } from './DemoRequestForm'

vi.mock('../api', () => ({ sendDemoRequest: vi.fn() }))

const onSent = vi.fn()
const send = () => userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))

async function fillRequired() {
  await userEvent.type(screen.getByLabelText('Nombre'), 'Ana Ruiz')
  await userEvent.type(screen.getByLabelText('Empresa'), 'Torre Norte')
  await userEvent.type(screen.getByLabelText('Correo electrónico'), 'ana@empresa.com')
}

beforeEach(() => {
  vi.clearAllMocks()
  render(<DemoRequestForm onSent={onSent} />)
})

test('asks for the name, the company and the email', async () => {
  await send()

  expect(await screen.findByText('Escribe tu nombre')).toBeInTheDocument()
  expect(screen.getByText('Escribe el nombre de tu empresa')).toBeInTheDocument()
  expect(screen.getByText('Escribe tu correo')).toBeInTheDocument()
  expect(screen.getByLabelText('Nombre')).toHaveFocus()
  expect(sendDemoRequest).not.toHaveBeenCalled()
})

test('sends it without the optional fields', async () => {
  await fillRequired()
  await send()

  await vi.waitFor(() => expect(onSent).toHaveBeenCalledOnce())
  expect(sendDemoRequest).toHaveBeenCalledWith({
    name: 'Ana Ruiz',
    company: 'Torre Norte',
    email: 'ana@empresa.com',
    phone: '',
    message: '',
  })
})

test('checks the phone only if there is one', async () => {
  await fillRequired()
  const phone = screen.getByLabelText('Teléfono (opcional)')

  await userEvent.type(phone, '12345')
  await send()
  expect(await screen.findByText('Escribe un teléfono válido')).toBeInTheDocument()

  await userEvent.clear(phone)
  await userEvent.type(phone, '+52 (55) 1234-5678')
  await send()
  await vi.waitFor(() => expect(onSent).toHaveBeenCalledOnce())
})

test('if the service fails it says so and keeps what was written', async () => {
  vi.mocked(sendDemoRequest).mockRejectedValue(new Error('network'))
  await fillRequired()
  await send()

  expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos enviar tu solicitud')
  expect(screen.getByLabelText('Nombre')).toHaveValue('Ana Ruiz')
  expect(onSent).not.toHaveBeenCalled()
})
