'use client'

import { ShieldAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Card } from '@/components/ui/Card'
import { useSession } from '@/features/auth/components/SessionProvider'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'
import { EmptyState } from './EmptyState'

const { noAccess } = t.dashboard

/** Explains it to a client who opens the address of an administrator. The API denies the data. */
export function AdminOnly({ children }: { children: ReactNode }) {
  const { profile } = useSession()
  if (profile.role === 'ADMIN') return children

  return (
    <Card>
      <EmptyState
        as="h1"
        icon={ShieldAlert}
        title={noAccess.title}
        description={noAccess.description}
        action={
          <ButtonLink href={ROUTES.dashboard} variant="secondary">
            {noAccess.back}
          </ButtonLink>
        }
      />
    </Card>
  )
}
