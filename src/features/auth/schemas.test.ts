import { describe, expect, test } from 'vitest'
import { loginSchema } from './schemas'

function getErrors(values: { email: string; password: string }) {
  const result = loginSchema.safeParse(values)
  return result.success ? [] : result.error.issues.map((issue) => issue.message)
}

describe('loginSchema', () => {
  test('accepts a valid email and ignores the spaces around it', () => {
    const result = loginSchema.parse({ email: ' ana@empresa.com ', password: 'x' })

    expect(result.email).toBe('ana@empresa.com')
  })

  test('shows one message per field', () => {
    expect(getErrors({ email: '', password: '' })).toEqual([
      'Escribe tu correo',
      'Escribe tu contraseña',
    ])
    expect(getErrors({ email: 'ana@', password: 'x' })).toEqual(['Escribe un correo válido'])
  })
})
