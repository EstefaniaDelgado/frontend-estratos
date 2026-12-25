'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import { t } from '@/texts/es'

const OPTIONS = [
  { value: 'light', label: t.theme.light, Icon: Sun },
  { value: 'dark', label: t.theme.dark, Icon: Moon },
] as const

const subscribe = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  // The server does not know the theme: nothing is marked until hydration ends.
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )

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
          aria-pressed={isHydrated && resolvedTheme === value}
          onClick={() => setTheme(value)}
          // Drawn at 34px; the ::before grows the touch area to 44px without overlapping.
          className="relative flex size-8.5 cursor-pointer items-center justify-center rounded-tag text-fg transition-colors before:absolute before:-inset-y-1.25 before:-right-px before:-left-px first:before:-left-2.25 last:before:-right-2.25 hover:bg-accent-soft aria-pressed:bg-accent-soft"
        >
          <Icon aria-hidden size={18} strokeWidth={1.9} />
        </button>
      ))}
    </div>
  )
}
