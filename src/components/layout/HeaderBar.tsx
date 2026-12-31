import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { ROUTES } from '@/lib/routes'
import { Logo } from './Logo'

type HeaderBarProps = {
  /** Stays on top while scrolling. Less transparent, so the page does not show through the links. */
  isSticky?: boolean
  children: ReactNode
}

/** Glass header of the public pages: the logo on the left, and the children after it. */
export function HeaderBar({ isSticky = false, children }: HeaderBarProps) {
  return (
    <header
      data-sticky={isSticky || undefined}
      className={cn(
        'mx-3 my-3.5 flex h-18 shrink-0 items-center justify-between gap-3 rounded-card glass px-4 md:mx-6 md:gap-5 md:px-6',
        isSticky && 'sticky top-3.5 z-30 bg-solid/85',
      )}
    >
      <Link href={ROUTES.home} className="min-w-0 rounded-tag">
        <Logo />
      </Link>
      {children}
    </header>
  )
}
