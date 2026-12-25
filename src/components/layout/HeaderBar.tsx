import Link from 'next/link'
import type { ReactNode } from 'react'
import { ROUTES } from '@/lib/routes'
import { Logo } from './Logo'

/** Glass header of the public pages: the logo on the left, and the children after it. */
export function HeaderBar({ children }: { children: ReactNode }) {
  return (
    <header className="mx-3 my-3.5 flex h-18 shrink-0 items-center justify-between gap-3 rounded-card glass px-4 md:mx-6 md:gap-5 md:px-6">
      <Link href={ROUTES.home} className="min-w-0 rounded-tag">
        <Logo />
      </Link>
      {children}
    </header>
  )
}
