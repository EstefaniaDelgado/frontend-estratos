import {
  Bell,
  ChartNoAxesColumn,
  Droplet,
  Flame,
  House,
  type LucideIcon,
  Router,
  Settings,
  Users,
  Zap,
} from 'lucide-react'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'

const { sections } = t.dashboard

export type NavLink = { label: string; href: string; icon?: LucideIcon; iconClass?: string }
export type NavGroup = {
  id: string
  label: string
  icon: LucideIcon
  isOpenByDefault: boolean
  links: NavLink[]
}
export type NavItem = (NavLink & { icon: LucideIcon }) | NavGroup

const COMMON: NavItem[] = [
  { label: sections.overview, href: ROUTES.dashboard, icon: House },
  {
    id: 'devices',
    label: sections.devices,
    icon: Router,
    isOpenByDefault: true,
    links: [
      { label: sections.water, href: ROUTES.water, icon: Droplet, iconClass: 'text-water' },
      { label: sections.gas, href: ROUTES.gas, icon: Flame, iconClass: 'text-gas' },
      { label: sections.energy, href: ROUTES.energy, icon: Zap, iconClass: 'text-energy' },
    ],
  },
  { label: sections.alerts, href: ROUTES.alerts, icon: Bell },
  { label: sections.reports, href: ROUTES.reports, icon: ChartNoAxesColumn },
]

const ADMIN_ONLY: NavItem[] = [
  { label: sections.users, href: ROUTES.users, icon: Users },
  {
    id: 'admin',
    label: sections.admin,
    icon: Settings,
    isOpenByDefault: false,
    links: [
      { label: sections.sites, href: ROUTES.sites },
      { label: sections.alertRules, href: ROUTES.alertRules },
      { label: sections.ingestion, href: ROUTES.ingestion },
      { label: sections.auditLog, href: ROUTES.auditLog },
    ],
  },
]

export function getNavItems(role: 'ADMIN' | 'CLIENT') {
  return role === 'ADMIN' ? [...COMMON, ...ADMIN_ONLY] : COMMON
}

/** Also inside the section (for example, the detail of a meter). */
export function isActiveLink(href: string, pathname: string) {
  if (href === ROUTES.dashboard) return pathname === href
  return pathname === href || pathname.startsWith(`${href}/`)
}
