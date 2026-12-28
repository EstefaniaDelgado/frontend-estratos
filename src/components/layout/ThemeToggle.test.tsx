import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { THEME_ATTRIBUTE, THEME_SCRIPT, THEME_STORAGE_KEY } from '@/lib/theme'
import { ThemeSync } from './ThemeSync'
import { ThemeToggle } from './ThemeToggle'

// Mexico City: in January the sun rises around 7:10 and sets around 18:15 (UTC-6).
const NOON = new Date('2027-01-15T18:00:00Z')
const NIGHT = new Date('2027-01-16T03:00:00Z')
const HOUR = 3_600_000

const getTheme = () => document.documentElement.getAttribute(THEME_ATTRIBUTE)
const isPressed = (name: string) =>
  screen.getByRole('button', { name }).getAttribute('aria-pressed') === 'true'
const pass = (time: number) => act(() => vi.advanceTimersByTimeAsync(time))

function openApp(at: Date) {
  vi.setSystemTime(at)
  render(
    <>
      <ThemeSync />
      <ThemeToggle />
    </>,
  )
}

async function choose(name: string) {
  fireEvent.click(screen.getByRole('button', { name }))
  await pass(0)
}

beforeEach(() => {
  vi.useFakeTimers()
  sessionStorage.clear()
  document.documentElement.removeAttribute(THEME_ATTRIBUTE)
})
afterEach(() => vi.useRealTimers())

test.each([
  [NOON, 'light', 'Tema claro'],
  [NIGHT, 'dark', 'Tema oscuro'],
])('starts with the theme of the hour: %s', async (at, theme, button) => {
  openApp(at)
  await pass(0)

  expect(getTheme()).toBe(theme)
  expect(isPressed(button)).toBe(true)
})

test('changes by itself at sunset and at sunrise', async () => {
  openApp(NOON)

  await pass(8 * HOUR)
  expect(getTheme()).toBe('dark')
  expect(isPressed('Tema oscuro')).toBe(true)

  await pass(12 * HOUR)
  expect(getTheme()).toBe('light')
})

test('the manual choice lasts until the next sunrise or sunset', async () => {
  openApp(NIGHT)
  await choose('Tema claro')
  expect(getTheme()).toBe('light')

  await pass(5 * HOUR)
  expect(getTheme()).toBe('light')

  // After sunrise it follows the sun again, so the next sunset turns it dark.
  await pass(20 * HOUR)
  expect(getTheme()).toBe('dark')
})

test('the script of the first paint respects the choice, but not an expired one', () => {
  const paintAt = (date: Date) => {
    vi.setSystemTime(date)
    window.eval(THEME_SCRIPT)
    return getTheme()
  }
  expect(paintAt(NOON)).toBe('light')

  const save = (until: number) =>
    sessionStorage.setItem(THEME_STORAGE_KEY, JSON.stringify({ theme: 'dark', until }))
  save(NOON.getTime() + HOUR)
  expect(paintAt(NOON)).toBe('dark')

  save(NOON.getTime() - HOUR)
  expect(paintAt(NOON)).toBe('light')

  sessionStorage.setItem(THEME_STORAGE_KEY, 'not json')
  expect(paintAt(NIGHT)).toBe('dark')
})
