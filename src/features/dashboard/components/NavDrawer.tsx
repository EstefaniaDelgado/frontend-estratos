'use client'

import { Menu, X } from 'lucide-react'
import { type MouseEvent, useEffect, useRef } from 'react'
import { Logo } from '@/components/layout/Logo'
import { IconButton } from '@/components/ui/IconButton'
import { t } from '@/texts/es'
import { SidebarContent } from './SidebarContent'

/** Same value as --breakpoint-xl: from here on the sidebar is always visible. */
const DESKTOP_QUERY = '(min-width: 1200px)'

/** Menu below 1200px. The native dialog handles the focus, Escape and the inert page. */
export function NavDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const close = () => dialogRef.current?.close()

  useEffect(() => {
    const dialog = dialogRef.current
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const closeOnDesktop = () => desktop.matches && dialog?.close()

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
        className="fixed inset-y-0 right-auto left-0 m-0 h-dvh max-h-none w-72 max-w-[85vw] bg-solid text-fg backdrop:bg-[rgb(12_11_36/0.55)]"
      >
        <div className="flex min-h-full flex-col gap-5 px-3.5 py-4">
          <div className="flex items-center justify-between gap-3 pl-1.5">
            <Logo />
            <IconButton icon={X} label={t.nav.closeMenu} onClick={close} />
          </div>
          <SidebarContent onNavigate={close} />
        </div>
      </dialog>
    </div>
  )
}
