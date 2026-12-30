import { t } from '@/texts/es'
import { isApiError } from './api'

/** Text for an error with no specific message: too many attempts, or the one of each form. */
export function getErrorMessage(error: unknown, fallback: string) {
  return isApiError(error, 429) ? t.errors.tooManyAttempts : fallback
}
