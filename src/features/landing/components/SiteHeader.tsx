import Link from 'next/link'
import { HeaderBar } from '@/components/layout/HeaderBar'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'
import { DemoRequestButton } from './DemoRequestButton'
import { MobileMenu } from './MobileMenu'
import { NAV_LINKS } from './nav-links'

export function SiteHeader() {
  return (
    <HeaderBar isSticky>
      <nav aria-label={t.nav.main} className="hidden xl:block">
        <ul className="flex items-center gap-8 text-body font-bold">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex h-11 items-center rounded-tag transition-colors hover:text-accent"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex shrink-0 items-center gap-3">
        <ThemeToggle />
        <div className="hidden items-center gap-3 xl:flex">
          <DemoRequestButton variant="secondary" size="sm" />
          <ButtonLink href={ROUTES.login} size="sm">
            {t.landing.actions.signIn}
          </ButtonLink>
        </div>
        <MobileMenu />
      </div>
    </HeaderBar>
  )
}
