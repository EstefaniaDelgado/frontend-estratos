import { describe, expect, test } from 'vitest'
import { loginSchema, newPasswordSchema } from './schemas'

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

describe('newPasswordSchema', () => {
  const getProblems = (password: string, confirmation = password) => {
    const result = newPasswordSchema.safeParse({ password, confirmation })
    return result.success ? [] : result.error.issues.map((issue) => issue.message)
  }

  test.each(['Clave-2026', 'Ñandú 2026!', 'ÁRBOL_99'])('accepts %s', (password) => {
    expect(getProblems(password)).toEqual([])
  })

  // An accent or a space does not count as a symbol, as in the API.
  test.each(['Cl-2026', 'clave-2026', 'Clave-dos', 'Clave2026', 'Clavé 2026'])(
    'rejects %s',
    (password) => {
      expect(getProblems(password)).toEqual(['La contraseña no cumple los requisitos'])
    },
  )

  test('both passwords must match, also if the first one is weak', () => {
    expect(getProblems('Clave-2026', 'Clave-2027')).toEqual(['Las contraseñas no coinciden'])
    expect(getProblems('corta', 'otra')).toEqual([
      'La contraseña no cumple los requisitos',
      'Las contraseñas no coinciden',
    ])
    expect(getProblems('Clave-2026', '')).toEqual(['Vuelve a escribir la contraseña'])
  })
})
