import type { DemoRequestValues } from './schemas'

const MOCK_DELAY = 500

/**
 * Simulated: nothing is sent yet. It becomes `POST /demo-requests`, which emails the request to
 * the sales address. Do not publish the landing page before that.
 */
export async function sendDemoRequest(values: DemoRequestValues): Promise<void> {
  void values
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY))
}
