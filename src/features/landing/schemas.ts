import { z } from 'zod'
import { emailSchema } from '@/lib/email-schema'
import { t } from '@/texts/es'

const { errors } = t.landing.demoRequest
const MAX_MESSAGE_LENGTH = 1000

export const demoRequestSchema = z.object({
  name: z.string().trim().min(1, { error: errors.nameRequired }),
  company: z.string().trim().min(1, { error: errors.companyRequired }),
  email: emailSchema,
  phone: z
    .string()
    .trim()
    // Ten digits in Mexico; up to 15 with the country code. Spaces and signs are allowed.
    .refine((phone) => phone === '' || /^\+?(?:[\s().-]*\d){10,15}$/.test(phone), {
      error: errors.phoneInvalid,
    }),
  message: z.string().trim().max(MAX_MESSAGE_LENGTH, { error: errors.messageTooLong }),
})

export type DemoRequestValues = z.infer<typeof demoRequestSchema>
