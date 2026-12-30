'use client'

import { createContext, type ReactNode, useContext, useEffect, useState } from 'react'
import { isApiError } from '@/lib/api'
import { getProfile, type Profile, signOut } from '../api'
import { leavePlatform } from '../session-navigation'

type Session = {
  profile: Profile
  signOut: () => Promise<void>
  isSigningOut: boolean
  hasSignOutFailed: boolean
}

const SessionContext = createContext<Session | null>(null)

/** Person who signed in. Only inside the private pages. */
export function useSession() {
  const session = useContext(SessionContext)
  if (!session) throw new Error('useSession needs a SessionProvider')
  return session
}

type SessionProviderProps = {
  children: ReactNode
  loading: ReactNode
  /** The API did not answer: it is not known if there is a session. */
  renderError: (retry: () => void) => ReactNode
}

/**
 * Shows the private pages only with a session; without one it goes to the login. The session is
 * checked in the browser because its cookies belong to the API: the web server never sees them.
 * This only decides what is shown. What protects the data is that the API checks every call.
 */
export function SessionProvider({ children, loading, renderError }: SessionProviderProps) {
  const [state, setState] = useState<Profile | 'loading' | 'error'>('loading')
  const [signOutStatus, setSignOutStatus] = useState<'idle' | 'loading' | 'failed'>('idle')
  const isLoading = state === 'loading'

  useEffect(() => {
    if (!isLoading) return
    let isCurrent = true
    getProfile().then(
      (profile) => isCurrent && setState(profile),
      (error: unknown) => {
        if (!isCurrent) return
        if (isApiError(error, 401)) leavePlatform()
        else setState('error')
      },
    )
    return () => {
      isCurrent = false
    }
  }, [isLoading])

  // The back button can bring back a page as it was, even after signing out.
  useEffect(() => {
    const reloadIfRestored = (event: PageTransitionEvent) => {
      if (event.persisted) window.location.reload()
    }
    window.addEventListener('pageshow', reloadIfRestored)
    return () => window.removeEventListener('pageshow', reloadIfRestored)
  }, [])

  async function handleSignOut() {
    if (signOutStatus === 'loading') return
    setSignOutStatus('loading')
    try {
      await signOut()
      leavePlatform()
    } catch {
      // The session is still open: saying otherwise would be dangerous on a shared computer.
      setSignOutStatus('failed')
    }
  }

  if (state === 'loading') return loading
  if (state === 'error') return renderError(() => setState('loading'))
  return (
    <SessionContext
      value={{
        profile: state,
        signOut: handleSignOut,
        isSigningOut: signOutStatus === 'loading',
        hasSignOutFailed: signOutStatus === 'failed',
      }}
    >
      {children}
    </SessionContext>
  )
}
