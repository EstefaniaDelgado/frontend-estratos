import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Card } from '@/components/ui/Card'
import { MAIN_CONTENT_ID, ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'

export const metadata: Metadata = { title: `${t.login.title} · ${t.brand.name}` }

// Placeholder until sprint 3, so the links of the landing page are not broken.
export default function LoginPage() {
  return (
    <main id={MAIN_CONTENT_ID} className="mx-auto max-w-145 px-5 py-24">
      <Card className="flex flex-col items-center gap-4 p-6 text-center">
        <h1 className="text-heading-page">{t.login.title}</h1>
        <p className="text-muted">{t.login.soon}</p>
        <ButtonLink href={ROUTES.home} variant="secondary">
          {t.login.backHome}
        </ButtonLink>
      </Card>
    </main>
  )
}
