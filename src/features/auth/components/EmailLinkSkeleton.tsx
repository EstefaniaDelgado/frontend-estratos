import { Logo } from '@/components/layout/Logo'
import { Skeleton } from '@/components/ui/Skeleton'
import { t } from '@/texts/es'

/** Shape of the form while the link is checked. */
export function EmailLinkSkeleton() {
  return (
    <div role="status" className="flex flex-col items-center gap-4.5">
      <Logo size="lg" />
      <p className="sr-only">{t.auth.emailLink.checking}</p>
      <Skeleton className="h-9 w-4/5" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="mt-3 h-14 w-full" />
      <Skeleton className="h-12.5 w-full" />
      <Skeleton className="h-12.5 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  )
}
