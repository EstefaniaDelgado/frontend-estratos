import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { THEME_ATTRIBUTE, THEME_STORAGE_KEY } from '@/lib/theme'
import { ThemeProvider } from './ThemeProvider'
import { ThemeToggle } from './ThemeToggle'

function mockSystemTheme(theme: 'light' | 'dark') {
  // jsdom has no matchMedia.
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: theme === 'dark',
    media: query,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
}

function renderToggle() {
  render(
    <ThemeProvider>
      <ThemeToggle />
    </ThemeProvider>,
  )
}

beforeEach(() => {
  localStorage.clear()
  document.documentElement.removeAttribute(THEME_ATTRIBUTE)
  mockSystemTheme('light')
})

test('starts with the system preference', () => {
  mockSystemTheme('dark')
  renderToggle()

  expect(screen.getByRole('button', { name: 'Tema oscuro' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  expect(document.documentElement).toHaveAttribute(THEME_ATTRIBUTE, 'dark')
})

test('changes the theme and remembers the choice', async () => {
  const user = userEvent.setup()
  renderToggle()

  await user.click(screen.getByRole('button', { name: 'Tema oscuro' }))

  expect(document.documentElement).toHaveAttribute(THEME_ATTRIBUTE, 'dark')
  expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
  expect(screen.getByRole('button', { name: 'Tema claro' })).toHaveAttribute(
    'aria-pressed',
    'false',
  )
})
