'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/cn'
import { isActiveLink, type NavLink } from '../nav-items'

/** Shared by the links and the buttons of the menu. */
export function getNavItemClasses(isActive: boolean, isNested = false) {
  return cn(
    'flex w-full cursor-pointer items-center rounded-control text-left text-body-sm transition-colors',
    isNested ? 'min-h-11 gap-2.75 px-3 py-1.5 xl:min-h-9' : 'h-11 gap-3.25 px-3.5',
    isActive
      ? 'bg-accent-soft font-extrabold text-accent'
      : 'font-semibold text-muted hover:bg-accent-soft hover:text-fg',
  )
}

type SidebarLinkProps = NavLink & { isNested?: boolean; onNavigate?: () => void }

export function SidebarLink({
  label,
  href,
  icon: Icon,
  iconClass,
  isNested = false,
  onNavigate,
}: SidebarLinkProps) {
  const isActive = isActiveLink(href, usePathname())

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      onClick={onNavigate}
      className={getNavItemClasses(isActive, isNested)}
    >
      {Icon && (
        <Icon
          aria-hidden
          size={isNested ? 16 : 19}
          strokeWidth={1.9}
          className={cn('shrink-0', iconClass)}
        />
      )}
      {label}
    </Link>
  )
}
