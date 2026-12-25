import { z } from 'zod'
import { t } from '@/texts/es'

const { errors } = t.auth

export const emailSchema = z
  .string()
  .trim()
  .min(1, { error: errors.emailRequired, abort: true })
  .pipe(z.email({ error: errors.emailInvalid }))

// The password rules are only checked when creating it: here an old one must still work.
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, { error: errors.passwordRequired }),
})

export type LoginValues = z.infer<typeof loginSchema>
