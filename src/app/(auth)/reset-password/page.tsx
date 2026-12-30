import type { Metadata } from 'next'
import { Suspense } from 'react'
import { EmailLinkPassword } from '@/features/auth/components/EmailLinkPassword'
import { EmailLinkSkeleton } from '@/features/auth/components/EmailLinkSkeleton'
import { t } from '@/texts/es'

export const metadata: Metadata = {
  title: `${t.auth.resetPassword.title} · ${t.brand.name}`,
  // The address carries a personal token.
  robots: { index: false },
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<EmailLinkSkeleton />}>
      <EmailLinkPassword kind="reset-password" />
    </Suspense>
  )
}
