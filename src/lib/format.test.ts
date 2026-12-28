import { describe, expect, test } from 'vitest'
import {
  formatConsumption,
  formatDate,
  formatDateRange,
  formatDateTime,
  formatNumber,
  formatPercent,
  formatRelativeTime,
  formatVariation,
  NO_DATA,
} from './format'

// Non-breaking spaces are intentional; the expectations are easier to read without them.
const plain = (text: string) => text.replaceAll('\u00A0', ' ')

describe('numbers', () => {
  test('groups thousands with a comma, also in 4-digit numbers', () => {
    expect(formatNumber(1240)).toBe('1,240')
    expect(formatNumber(1234567)).toBe('1,234,567')
  })

  test('uses a point and one decimal at most', () => {
    expect(formatNumber(18.44)).toBe('18.4')
    expect(formatNumber(126)).toBe('126')
  })

  test('adds the unit of the resource', () => {
    expect(plain(formatConsumption(1240, 'energy'))).toBe('1,240 kWh')
    expect(plain(formatConsumption(18.4, 'water'))).toBe('18.4 m³')
    expect(plain(formatConsumption(84, 'gas'))).toBe('84 m³')
  })

  test('shows percentages without decimals and variations with their sign', () => {
    expect(plain(formatPercent(96.2))).toBe('96%')
    expect(plain(formatVariation(3))).toBe('+3%')
    expect(plain(formatVariation(-4))).toBe('−4%')
    expect(plain(formatVariation(0))).toBe('0%')
    expect(plain(formatVariation(-0.2))).toBe('0%')
  })

  test('shows a dash when there is no data, but keeps a real zero', () => {
    for (const value of [null, undefined, NaN]) {
      expect(formatNumber(value)).toBe(NO_DATA)
      expect(formatConsumption(value, 'water')).toBe(NO_DATA)
      expect(formatVariation(value)).toBe(NO_DATA)
    }
    expect(plain(formatConsumption(0, 'water'))).toBe('0 m³')
  })
})

describe('dates', () => {
  const now = new Date('2026-12-21T20:00:00Z')
  const minutesAgo = (minutes: number) => new Date(now.getTime() - minutes * 60_000)

  test('is relative up to 24 hours', () => {
    expect(formatRelativeTime(minutesAgo(0), now)).toBe('hace un momento')
    expect(plain(formatRelativeTime(minutesAgo(28), now))).toBe('hace 28 min')
    expect(plain(formatRelativeTime(minutesAgo(60), now))).toBe('hace 1 h')
    expect(plain(formatRelativeTime(minutesAgo(24 * 60 - 1), now))).toBe('hace 23 h')
    expect(formatRelativeTime(minutesAgo(24 * 60), now)).toBe('20/12/2026, 14:00')
  })

  test('uses the time of Mexico City and a 24-hour clock', () => {
    expect(formatDateTime(new Date('2026-12-13T05:05:00Z'))).toBe('12/12/2026, 23:05')
    expect(formatDate(new Date('2026-12-13T05:59:00Z'))).toBe('12/12/2026')
    expect(formatDateTime(new Date('2026-12-13T06:00:00Z'))).toBe('13/12/2026, 00:00')
  })

  test('shows ranges', () => {
    const day = (iso: string) => new Date(`${iso}T18:00:00Z`)
    expect(formatDateRange(day('2026-12-01'), day('2026-12-07'))).toBe('01/12/2026 – 07/12/2026')
    expect(formatDateRange(day('2026-12-01'), day('2026-12-01'))).toBe('01/12/2026')
  })
})
