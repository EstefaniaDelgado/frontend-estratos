import { toSection } from '@/lib/routes'
import { t } from '@/texts/es'

export const NAV_LINKS = [
  { href: toSection('solutions'), label: t.landing.links.solutions },
  { href: toSection('sectors'), label: t.landing.links.sectors },
  { href: toSection('resources'), label: t.landing.links.resources },
  { href: toSection('about'), label: t.landing.links.about },
] as const
