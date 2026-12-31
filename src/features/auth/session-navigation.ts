import { ROUTES } from '@/lib/routes'

/*
 * Signing in and out load the page again on purpose. Next keeps the visited pages in memory, and
 * without this the data of one person could be shown to the next one. Both replace the entry in
 * the history, so the back button does not return to the form or to the closed session.
 */

export function enterPlatform() {
  window.location.replace(ROUTES.dashboard)
}

export function leavePlatform() {
  window.location.replace(ROUTES.login)
}
