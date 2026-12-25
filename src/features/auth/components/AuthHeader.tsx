import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { HeaderBar } from '@/components/layout/HeaderBar'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'

export function AuthHeader() {
  return (
    <HeaderBar>
      <div className="flex shrink-0 items-center gap-3">
        <ThemeToggle />
        <Link
          href={ROUTES.home}
          className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-tag text-body-sm font-bold text-accent transition-colors hover:text-accent-strong"
        >
          <ArrowLeft aria-hidden size={18} strokeWidth={1.9} />
          {/* On phones there is only room for the arrow. */}
          <span className="sr-only md:not-sr-only">{t.auth.backHome}</span>
        </Link>
      </div>
    </HeaderBar>
  )
}
