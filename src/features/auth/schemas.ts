import { z } from 'zod'
import { emailSchema } from '@/lib/email-schema'
import { t } from '@/texts/es'
import { isAcceptablePassword, PASSWORD_MAX_LENGTH } from './password-rules'

const { errors } = t.auth

// The password rules are only checked when creating it: here an old one must still work.
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, { error: errors.passwordRequired }),
})

export type LoginValues = z.infer<typeof loginSchema>

export const forgotPasswordSchema = z.object({ email: emailSchema })

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>

export const newPasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, { error: errors.passwordRequired, abort: true })
      .max(PASSWORD_MAX_LENGTH, { error: errors.passwordTooLong, abort: true })
      .refine(isAcceptablePassword, { error: errors.passwordWeak }),
    confirmation: z.string().min(1, { error: errors.confirmationRequired }),
  })
  .refine(({ password, confirmation }) => password === confirmation, {
    path: ['confirmation'],
    error: errors.confirmationMismatch,
    // Also with a weak password, so both problems are seen at once.
    when: ({ value }) => Boolean((value as { confirmation?: string }).confirmation),
  })

export type NewPasswordValues = z.infer<typeof newPasswordSchema>
