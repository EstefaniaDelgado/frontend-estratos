'use client'

import { ChevronDown } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useId, useState } from 'react'
import { cn } from '@/lib/cn'
import { isActiveLink, type NavGroup } from '../nav-items'
import { getNavItemClasses, SidebarLink } from './SidebarLink'

const toStorageKey = (id: string) => `stratos-nav-${id}`

// Private browsing modes can block the storage: then the group is not remembered.
function readIsOpen({ id, isOpenByDefault }: NavGroup) {
  try {
    const stored = localStorage.getItem(toStorageKey(id))
    return stored ? stored === 'open' : isOpenByDefault
  } catch {
    return isOpenByDefault
  }
}

function saveIsOpen(id: string, isOpen: boolean) {
  try {
    localStorage.setItem(toStorageKey(id), isOpen ? 'open' : 'closed')
  } catch {
    // It still opens and closes, but it is lost on reload.
  }
}

/**
 * Remembers if it is open, and opens itself when the current page is inside. It reads the storage
 * on its first render, so it must not be rendered on the server.
 */
export function SidebarGroup({ group, onNavigate }: { group: NavGroup; onNavigate?: () => void }) {
  const linksId = useId()
  const pathname = usePathname()
  const isActive = group.links.some((link) => isActiveLink(link.href, pathname))
  const [isOpen, setIsOpen] = useState(() => isActive || readIsOpen(group))
  const [wasActive, setWasActive] = useState(isActive)
  if (isActive !== wasActive) {
    setWasActive(isActive)
    if (isActive) setIsOpen(true)
  }

  function toggle() {
    setIsOpen(!isOpen)
    saveIsOpen(group.id, !isOpen)
  }

  return (
    <>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={linksId}
        onClick={toggle}
        className={cn(getNavItemClasses(false), isActive && 'text-fg')}
      >
        <group.icon aria-hidden size={19} strokeWidth={1.9} className="shrink-0" />
        {group.label}
        <ChevronDown
          aria-hidden
          size={16}
          strokeWidth={2.2}
          className={cn('ml-auto shrink-0 transition-transform', !isOpen && '-rotate-90')}
        />
      </button>
      <ul
        id={linksId}
        hidden={!isOpen}
        className="mt-1 mb-1 ml-5.75 flex flex-col gap-0.5 border-l-[1.5px] border-line pl-2.5 [[hidden]]:hidden"
      >
        {group.links.map((link) => (
          <li key={link.href}>
            <SidebarLink {...link} isNested onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </>
  )
}
