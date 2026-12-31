import { t } from '@/texts/es'

const { rules } = t.auth.strength

export const PASSWORD_MAX_LENGTH = 128

/** The same policy that the API enforces. */
export const PASSWORD_RULES = [
  { ...rules.length, test: (password: string) => Array.from(password).length >= 8 },
  { ...rules.uppercase, test: (password: string) => /\p{Lu}/u.test(password) },
  { ...rules.number, test: (password: string) => /\p{Nd}/u.test(password) },
  // Anything but letters (with their accents), numbers and spaces.
  { ...rules.symbol, test: (password: string) => /[^\p{L}\p{M}\p{N}\s]/u.test(password) },
] as const

export const isAcceptablePassword = (password: string) =>
  PASSWORD_RULES.every((rule) => rule.test(password))
