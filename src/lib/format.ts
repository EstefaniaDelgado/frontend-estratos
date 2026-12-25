import { t } from '@/texts/es'

export type Resource = 'water' | 'gas' | 'energy'

/** Shown when there is no reading. Never use 0 for missing data. */
export const NO_DATA = '—'

const LOCALE = 'es'
// Keeps the number and its unit on the same line.
const NBSP = '\u00A0'
const MINUS = '\u2212'
const MINUTE = 60_000
const HOUR = 60 * MINUTE

const UNITS: Record<Resource, string> = { water: 'm³', gas: 'm³', energy: 'kWh' }

type MaybeNumber = number | null | undefined

function isNumber(value: MaybeNumber): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function toLocaleNumber(value: number, maximumFractionDigits: number) {
  return new Intl.NumberFormat(LOCALE, {
    maximumFractionDigits,
    // Spanish does not group 4-digit numbers by default (1240 → 1.240).
    useGrouping: 'always',
    signDisplay: 'negative',
  })
    .format(value)
    .replace('-', MINUS)
}

/** 1240 → "1.240" · 18.44 → "18,4" */
export function formatNumber(value: MaybeNumber) {
  return isNumber(value) ? toLocaleNumber(value, 1) : NO_DATA
}

export function getUnit(resource: Resource) {
  return UNITS[resource]
}

/** (1240, 'energy') → "1.240 kWh" */
export function formatConsumption(value: MaybeNumber, resource: Resource) {
  return isNumber(value) ? `${formatNumber(value)}${NBSP}${getUnit(resource)}` : NO_DATA
}

/** 96 → "96 %" */
export function formatPercent(value: MaybeNumber) {
  return isNumber(value) ? `${toLocaleNumber(value, 0)}${NBSP}%` : NO_DATA
}

/** 3 → "+3 %" · -4 → "−4 %" */
export function formatVariation(value: MaybeNumber) {
  const isIncrease = isNumber(value) && Math.round(value) > 0
  return `${isIncrease ? '+' : ''}${formatPercent(value)}`
}

function getDateParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat(LOCALE, {
    timeZone,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? ''

  return {
    day: get('day'),
    month: get('month'),
    year: get('year'),
    time: `${get('hour')}:${get('minute')}`,
  }
}

/** "12 dic, 14:00", in the time zone of the site (not the browser). */
export function formatDateTime(date: Date, timeZone: string) {
  const { day, month, time } = getDateParts(date, timeZone)
  return `${day} ${month}, ${time}`
}

/** "hace 28 min" or "hace 1 h" up to 24 hours; after that, the date and time. */
export function formatRelativeTime(date: Date, now: Date, timeZone: string) {
  const elapsed = now.getTime() - date.getTime()

  if (elapsed < MINUTE) return t.time.now
  if (elapsed < HOUR) return `hace ${Math.floor(elapsed / MINUTE)}${NBSP}min`
  if (elapsed < 24 * HOUR) return `hace ${Math.floor(elapsed / HOUR)}${NBSP}h`
  return formatDateTime(date, timeZone)
}

/** "1–7 dic" · "28 nov – 4 dic" · "28 dic 2026 – 3 ene 2027" */
export function formatDateRange(from: Date, to: Date, timeZone: string) {
  const start = getDateParts(from, timeZone)
  const end = getDateParts(to, timeZone)

  if (start.year !== end.year) {
    return `${start.day} ${start.month} ${start.year} – ${end.day} ${end.month} ${end.year}`
  }
  if (start.month !== end.month) {
    return `${start.day} ${start.month} – ${end.day} ${end.month}`
  }
  return start.day === end.day ? `${end.day} ${end.month}` : `${start.day}–${end.day} ${end.month}`
}
