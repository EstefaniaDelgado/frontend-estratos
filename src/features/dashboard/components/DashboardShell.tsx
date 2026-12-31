'use client'

import { CloudOff } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { Logo } from '@/components/layout/Logo'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { SessionProvider, useSession } from '@/features/auth/components/SessionProvider'
import { MAIN_CONTENT_ID, ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'
import { DashboardFrame } from './DashboardFrame'
import { DashboardHeader } from './DashboardHeader'
import { EmptyState } from './EmptyState'
import { SidebarContent } from './SidebarContent'

/** Layout of the private pages. */
export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <SessionProvider
      loading={<ShellSkeleton />}
      renderError={(retry) => <ConnectionError onRetry={retry} />}
    >
      <Shell>{children}</Shell>
    </SessionProvider>
  )
}

function Shell({ children }: { children: ReactNode }) {
  const { hasSignOutFailed } = useSession()

  return (
    <DashboardFrame
      sidebar={
        <>
          <Link href={ROUTES.dashboard} className="mx-1.5 rounded-tag">
            <Logo />
          </Link>
          <SidebarContent />
        </>
      }
      header={<DashboardHeader />}
    >
      {hasSignOutFailed && (
        <div className="mb-4">
          <Alert>{t.dashboard.signOutFailed}</Alert>
        </div>
      )}
      {children}
    </DashboardFrame>
  )
}

function ShellSkeleton() {
  return (
    <DashboardFrame
      sidebar={
        <>
          <div className="mx-1.5">
            <Logo />
          </div>
          <div className="flex flex-col gap-2">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-10" />
            ))}
          </div>
        </>
      }
      header={
        <div className="flex justify-between gap-3">
          <Skeleton className="h-11 w-40 md:w-60" />
          <Skeleton className="h-11 w-32 md:w-72" />
        </div>
      }
    >
      <p role="status" className="sr-only">
        {t.dashboard.loading}
      </p>
      <Skeleton className="mt-2 h-10 w-60" />
      <Skeleton className="mt-6 h-72" />
    </DashboardFrame>
  )
}

function ConnectionError({ onRetry }: { onRetry: () => void }) {
  return (
    <main id={MAIN_CONTENT_ID} className="flex min-h-dvh items-center justify-center p-3">
      <Card className="w-full max-w-145">
        <EmptyState
          as="h1"
          icon={CloudOff}
          title={t.errors.connection}
          description={t.errors.connectionHelp}
          action={
            <Button variant="secondary" onClick={onRetry}>
              {t.errors.retry}
            </Button>
          }
        />
      </Card>
    </main>
  )
}
