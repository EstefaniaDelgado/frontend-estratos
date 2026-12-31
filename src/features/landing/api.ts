import { api } from '@/lib/api'
import type { DemoRequestValues } from './schemas'

/** Emails the request to the sales address. Throws if it could not be sent. */
export function sendDemoRequest(values: DemoRequestValues) {
  return api('/demo-requests', { method: 'POST', body: values })
}
