import { describe, expect, test } from 'vitest'
import {
  formatConsumption,
  formatDateRange,
  formatDateTime,
  formatNumber,
  formatPercent,
  formatRelativeTime,
  formatVariation,
  NO_DATA,
} from './format'

const BOGOTA = 'America/Bogota'
// Non-breaking spaces are intentional; the expectations are easier to read without them.
const plain = (text: string) => text.replaceAll('\u00A0', ' ')

describe('numbers', () => {
  test('groups thousands with a dot, also in 4-digit numbers', () => {
    expect(formatNumber(1240)).toBe('1.240')
    expect(formatNumber(1234567)).toBe('1.234.567')
  })

  test('uses a comma and one decimal at most', () => {
    expect(formatNumber(18.44)).toBe('18,4')
    expect(formatNumber(126)).toBe('126')
  })

  test('adds the unit of the resource', () => {
    expect(plain(formatConsumption(1240, 'energy'))).toBe('1.240 kWh')
    expect(plain(formatConsumption(18.4, 'water'))).toBe('18,4 m³')
    expect(plain(formatConsumption(84, 'gas'))).toBe('84 m³')
  })

  test('shows percentages without decimals and variations with their sign', () => {
    expect(plain(formatPercent(96.2))).toBe('96 %')
    expect(plain(formatVariation(3))).toBe('+3 %')
    expect(plain(formatVariation(-4))).toBe('−4 %')
    expect(plain(formatVariation(0))).toBe('0 %')
    expect(plain(formatVariation(-0.2))).toBe('0 %')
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
  const now = new Date('2026-12-21T19:00:00Z')
  const minutesAgo = (minutes: number) => new Date(now.getTime() - minutes * 60_000)

  test('is relative up to 24 hours', () => {
    expect(formatRelativeTime(minutesAgo(0), now, BOGOTA)).toBe('hace un momento')
    expect(plain(formatRelativeTime(minutesAgo(28), now, BOGOTA))).toBe('hace 28 min')
    expect(plain(formatRelativeTime(minutesAgo(60), now, BOGOTA))).toBe('hace 1 h')
    expect(plain(formatRelativeTime(minutesAgo(24 * 60 - 1), now, BOGOTA))).toBe('hace 23 h')
    expect(formatRelativeTime(minutesAgo(24 * 60), now, BOGOTA)).toBe('20 dic, 14:00')
  })

  test('uses the time zone of the site and a 24-hour clock', () => {
    const date = new Date('2026-12-13T04:05:00Z')
    expect(formatDateTime(date, BOGOTA)).toBe('12 dic, 23:05')
    expect(formatDateTime(date, 'UTC')).toBe('13 dic, 04:05')
  })

  test('shortens ranges', () => {
    const day = (iso: string) => new Date(`${iso}T12:00:00Z`)
    expect(formatDateRange(day('2026-12-01'), day('2026-12-07'), BOGOTA)).toBe('1–7 dic')
    expect(formatDateRange(day('2026-12-01'), day('2026-12-01'), BOGOTA)).toBe('1 dic')
    expect(formatDateRange(day('2026-11-28'), day('2026-12-04'), BOGOTA)).toBe('28 nov – 4 dic')
    expect(formatDateRange(day('2026-12-28'), day('2027-01-03'), BOGOTA)).toBe(
      '28 dic 2026 – 3 ene 2027',
    )
  })
})
