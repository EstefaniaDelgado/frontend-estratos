import { getTimes } from 'suncalc'
import { describe, expect, test } from 'vitest'
import { getSolarTheme } from './solar-theme'

const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE
const PLACES = {
  'Mexico City': [19.4326, -99.1332],
  Tijuana: [32.5149, -117.0382],
  Cancún: [21.1619, -86.8515],
} as const

describe.each(Object.entries(PLACES))('%s', (_, [latitude, longitude]) => {
  test('matches SunCalc all year round', () => {
    const start = Date.UTC(2027, 0, 1, 18)

    for (let day = 0; day < 365; day += 5) {
      const { sunrise, sunset } = getTimes(new Date(start + day * DAY), latitude, longitude)
      const [rise, set] = [sunrise!.getTime(), sunset!.getTime()]

      expect(getSolarTheme(rise - 5 * MINUTE, latitude, longitude).theme).toBe('dark')
      expect(getSolarTheme(rise + 5 * MINUTE, latitude, longitude).theme).toBe('light')
      expect(getSolarTheme(set - 5 * MINUTE, latitude, longitude).theme).toBe('light')
      expect(getSolarTheme(set + 5 * MINUTE, latitude, longitude).theme).toBe('dark')

      const { until } = getSolarTheme(rise + 5 * MINUTE, latitude, longitude)
      // SunCalc 2 is about two minutes more precise: nobody notices it in the theme.
      expect(Math.abs(until - set)).toBeLessThan(3 * MINUTE)
    }
  })
})

test('always finds the next change, at any hour', () => {
  const [latitude, longitude] = PLACES['Mexico City']
  const start = Date.UTC(2027, 5, 1)

  for (let hour = 0; hour < 48; hour++) {
    const now = start + hour * 60 * MINUTE
    const { until } = getSolarTheme(now, latitude, longitude)
    expect(until).toBeGreaterThan(now)
    expect(until - now).toBeLessThan(14 * 60 * MINUTE)
  }
})

test('stays light where the sun does not set', () => {
  expect(getSolarTheme(Date.UTC(2027, 5, 21), 78.2, 15.6).theme).toBe('light')
})
