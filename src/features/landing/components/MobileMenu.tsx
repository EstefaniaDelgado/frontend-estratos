'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { type MouseEvent, useEffect, useRef } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { IconButton } from '@/components/ui/IconButton'
import { ROUTES, toSection } from '@/lib/routes'
import { t } from '@/texts/es'
import { NAV_LINKS } from './nav-links'

/** Same value as --breakpoint-xl: from here on the header shows the links. */
const DESKTOP_QUERY = '(min-width: 1200px)'

/** Side menu below 1200px. The native dialog handles the focus, Escape and the inert page. */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const close = () => dialogRef.current?.close()

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const closeOnDesktop = () => desktop.matches && dialogRef.current?.close()

    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    // The content covers the whole dialog, so a click on the dialog itself is on the backdrop.
    if (event.target === event.currentTarget) close()
  }

  return (
    <div className="xl:hidden">
      <IconButton
        icon={Menu}
        label={t.nav.openMenu}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      />
      <dialog
        ref={dialogRef}
        aria-label={t.nav.menu}
        onClick={closeOnBackdrop}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-80 max-w-[85vw] bg-solid text-fg backdrop:bg-[rgb(12_11_36/0.55)]"
      >
        <div className="flex min-h-full flex-col gap-6 p-5">
          <IconButton icon={X} label={t.nav.closeMenu} onClick={close} className="self-end" />
          <nav aria-label={t.nav.main}>
            <ul className="flex flex-col text-heading-card">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href} className="border-b border-line">
                  <Link
                    href={href}
                    onClick={close}
                    className="flex h-13 items-center rounded-tag transition-colors hover:text-accent"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-3">
            <ButtonLink href={ROUTES.login} onClick={close} fullWidth>
              {t.landing.actions.signIn}
            </ButtonLink>
            <ButtonLink href={toSection('demo')} onClick={close} variant="secondary" fullWidth>
              {t.landing.actions.requestDemo}
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </div>
  )
}
