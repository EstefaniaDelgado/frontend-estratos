'use client'

import { Bell, ChevronDown, CircleUser, MapPin } from 'lucide-react'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { useSession } from '@/features/auth/components/SessionProvider'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'
import { HeaderPopover } from './HeaderPopover'
import { NavDrawer } from './NavDrawer'
import { SignOutButton } from './SidebarContent'
import { SidebarLink } from './SidebarLink'

const { notifications, roles, sections, site } = t.dashboard

export function DashboardHeader() {
  return (
    <header className="flex shrink-0 flex-wrap items-center gap-2 md:gap-3">
      <NavDrawer />
      {/* On phones there is no room next to the buttons: it goes to its own row. */}
      <div className="max-md:order-last max-md:w-full md:w-60">
        <SiteSelector />
      </div>
      <div className="ml-auto flex items-center gap-2 md:gap-3">
        <ThemeToggle />
        <Notifications />
        <AccountMenu />
      </div>
    </header>
  )
}

/** The sites of the person will come from the API. Until then there is only "all". */
function SiteSelector() {
  return (
    <div className="relative">
      <MapPin
        aria-hidden
        size={16}
        strokeWidth={1.9}
        className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2"
      />
      <select
        aria-label={site.label}
        className="h-11 w-full cursor-pointer appearance-none rounded-control border border-line bg-solid pr-10 pl-10 text-body-sm font-semibold"
      >
        <option value="">{site.all}</option>
      </select>
      <ChevronDown
        aria-hidden
        size={16}
        strokeWidth={2.2}
        className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
      />
    </div>
  )
}

function Notifications() {
  return (
    <HeaderPopover
      label={notifications.title}
      triggerClass="size-11"
      trigger={<Bell aria-hidden size={20} strokeWidth={1.9} />}
    >
      <div className="p-3">
        <p className="text-body font-extrabold">{notifications.title}</p>
        <p className="mt-1 text-body-sm text-muted">{notifications.empty}</p>
      </div>
    </HeaderPopover>
  )
}

function AccountMenu() {
  const { profile } = useSession()
  const fullName = `${profile.firstName} ${profile.lastName}`.trim()
  const initials = [profile.firstName, profile.lastName]
    .map((name) => Array.from(name)[0] ?? '')
    .join('')
    .toLocaleUpperCase('es-MX')

  return (
    <HeaderPopover
      label={sections.account}
      triggerClass="h-11 gap-2.5 p-1 md:pr-3.5"
      trigger={
        <>
          <span
            aria-hidden
            className="flex size-8.5 items-center justify-center rounded-filter bg-brand-gradient text-label text-white"
          >
            {initials}
          </span>
          <span className="hidden text-left md:block">
            <span className="block max-w-40 truncate text-label">{profile.firstName}</span>
            <span className="block text-caption text-muted">{roles[profile.role]}</span>
          </span>
        </>
      }
    >
      <div className="border-b border-line px-3.5 pt-2 pb-3">
        <p className="text-body font-extrabold break-words">{fullName}</p>
        <p className="text-body-sm break-words text-muted">{profile.email}</p>
      </div>
      <div className="flex flex-col gap-1 pt-2">
        <SidebarLink label={sections.account} href={ROUTES.account} icon={CircleUser} />
        <SignOutButton />
      </div>
    </HeaderPopover>
  )
}
