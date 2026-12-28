import { z } from 'zod'
import { t } from '@/texts/es'

const { emailRequired, emailInvalid } = t.validation

export const emailSchema = z
  .string()
  .trim()
  .min(1, { error: emailRequired, abort: true })
  .pipe(z.email({ error: emailInvalid }))
