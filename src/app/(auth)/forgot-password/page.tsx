import type { Metadata } from 'next'
import { ComingSoon } from '@/components/layout/ComingSoon'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'

const { forgotPassword } = t.auth

export const metadata: Metadata = { title: `${forgotPassword.title} · ${t.brand.name}` }

// Placeholder until view 3 is built.
export default function ForgotPasswordPage() {
  return (
    <ComingSoon
      title={forgotPassword.title}
      linkHref={ROUTES.login}
      linkLabel={forgotPassword.backToLogin}
    />
  )
}
