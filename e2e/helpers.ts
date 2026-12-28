import type { Page } from '@playwright/test'

/** In Mexico City: the theme depends on the sun there. */
export const HOURS = {
  light: new Date('2027-01-15T18:00:00Z'), // 12:00
  dark: new Date('2027-01-16T03:00:00Z'), // 21:00
} as const

/** Call it before opening the page. Timers keep running. */
export function setHourOf(page: Page, theme: keyof typeof HOURS) {
  return page.clock.setFixedTime(HOURS[theme])
}
