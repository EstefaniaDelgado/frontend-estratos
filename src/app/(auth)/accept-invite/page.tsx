import type { Metadata } from 'next'
import { Suspense } from 'react'
import { EmailLinkPassword } from '@/features/auth/components/EmailLinkPassword'
import { EmailLinkSkeleton } from '@/features/auth/components/EmailLinkSkeleton'
import { t } from '@/texts/es'

export const metadata: Metadata = {
  title: `${t.auth.acceptInvite.title} · ${t.brand.name}`,
  // The address carries a personal token.
  robots: { index: false },
}

export default function AcceptInvitePage() {
  return (
    <Suspense fallback={<EmailLinkSkeleton />}>
      <EmailLinkPassword kind="accept-invite" />
    </Suspense>
  )
}
