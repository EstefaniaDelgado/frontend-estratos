import type { Metadata } from 'next'
import { ComingSoon } from '@/components/layout/ComingSoon'
import { Card } from '@/components/ui/Card'
import { MAIN_CONTENT_ID, ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'

export const metadata: Metadata = { title: `${t.dashboard.title} · ${t.brand.name}` }

// Placeholder until sprint 4.
export default function DashboardPage() {
  return (
    <main id={MAIN_CONTENT_ID} className="mx-auto max-w-145 px-5 py-24">
      <Card className="p-6">
        <ComingSoon
          title={t.dashboard.title}
          linkHref={ROUTES.login}
          linkLabel={t.dashboard.signOut}
        />
      </Card>
    </main>
  )
}
