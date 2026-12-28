'use client'

import { useEffect } from 'react'
import { refreshTheme } from '@/lib/theme'

/** Changes the theme at sunrise and sunset while the app is open. */
export function ThemeSync() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    function refresh() {
      clearTimeout(timer)
      timer = setTimeout(refresh, refreshTheme() - Date.now())
    }
    // Timers stop while the computer sleeps: check again when the person comes back.
    const refreshWhenVisible = () => document.visibilityState === 'visible' && refresh()

    refresh()
    document.addEventListener('visibilitychange', refreshWhenVisible)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refreshWhenVisible)
    }
  }, [])

  return null
}
