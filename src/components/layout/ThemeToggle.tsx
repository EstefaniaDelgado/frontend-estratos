'use client'

import { Moon, Sun } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { chooseTheme, THEME_ATTRIBUTE } from '@/lib/theme'
import { t } from '@/texts/es'

const OPTIONS = [
  { value: 'light', label: t.theme.light, Icon: Sun },
  { value: 'dark', label: t.theme.dark, Icon: Moon },
] as const

// The attribute of <html> is the only source: it also changes at sunrise and sunset.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: [THEME_ATTRIBUTE] })
  return () => observer.disconnect()
}
const getTheme = () => document.documentElement.getAttribute(THEME_ATTRIBUTE)
// The server does not know the theme: nothing is marked until hydration ends.
const getServerTheme = () => null

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme)

  return (
    <div
      role="group"
      aria-label={t.theme.label}
      className="flex w-fit gap-0.5 rounded-control border border-line bg-glass p-1"
    >
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={theme === value}
          onClick={() => chooseTheme(value)}
          // Drawn at 34px; the ::before grows the touch area to 44px without overlapping.
          className="relative flex size-8.5 cursor-pointer items-center justify-center rounded-tag text-fg transition-colors before:absolute before:-inset-y-1.25 before:-right-px before:-left-px first:before:-left-2.25 last:before:-right-2.25 hover:bg-accent-soft aria-pressed:bg-accent-soft"
        >
          <Icon aria-hidden size={18} strokeWidth={1.9} />
        </button>
      ))}
    </div>
  )
}
