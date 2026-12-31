import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'

export function BackToLogin() {
  return (
    <Link
      href={ROUTES.login}
      className="mx-auto mt-4 flex min-h-11 w-fit items-center gap-2 rounded-tag text-body-sm font-bold text-accent transition-colors hover:text-accent-strong"
    >
      <ArrowLeft aria-hidden size={18} strokeWidth={1.9} />
      {t.auth.forgotPassword.backToLogin}
    </Link>
  )
}
