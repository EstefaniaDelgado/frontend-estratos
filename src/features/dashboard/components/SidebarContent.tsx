'use client'

import { CircleHelp, LoaderCircle, LogOut } from 'lucide-react'
import { useSession } from '@/features/auth/components/SessionProvider'
import { cn } from '@/lib/cn'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'
import { getNavItems } from '../nav-items'
import { SidebarGroup } from './SidebarGroup'
import { getNavItemClasses, SidebarLink } from './SidebarLink'

/** Menu of the platform: the same in the sidebar and in the drawer of the small screens. */
export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { profile } = useSession()

  return (
    <nav aria-label={t.nav.main} className="flex flex-1 flex-col justify-between gap-6">
      <ul className="flex flex-col gap-1">
        {getNavItems(profile.role).map((item) => (
          <li key={item.label}>
            {'links' in item ? (
              <SidebarGroup group={item} onNavigate={onNavigate} />
            ) : (
              <SidebarLink {...item} onNavigate={onNavigate} />
            )}
          </li>
        ))}
      </ul>
      <ul className="flex flex-col gap-1 border-t border-line pt-3">
        <li>
          <SidebarLink
            label={t.dashboard.sections.help}
            href={ROUTES.help}
            icon={CircleHelp}
            onNavigate={onNavigate}
          />
        </li>
        <li>
          <SignOutButton onClick={onNavigate} />
        </li>
      </ul>
    </nav>
  )
}

export function SignOutButton({ onClick }: { onClick?: () => void }) {
  const { signOut, isSigningOut } = useSession()
  const Icon = isSigningOut ? LoaderCircle : LogOut

  return (
    <button
      type="button"
      aria-disabled={isSigningOut || undefined}
      onClick={() => {
        onClick?.()
        void signOut()
      }}
      className={getNavItemClasses(false)}
    >
      <Icon
        aria-hidden
        size={19}
        strokeWidth={1.9}
        className={cn('shrink-0', isSigningOut && 'animate-spin')}
      />
      {isSigningOut ? t.dashboard.signingOut : t.dashboard.signOut}
    </button>
  )
}
