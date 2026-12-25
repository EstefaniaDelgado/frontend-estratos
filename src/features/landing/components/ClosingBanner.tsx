import { Button } from '@/components/ui/Button'
import { LANDING_SECTIONS } from '@/lib/routes'
import { t } from '@/texts/es'
import { Section } from './Section'

const { title, description } = t.landing.closing

export function ClosingBanner() {
  return (
    <Section id={LANDING_SECTIONS.demo}>
      <div className="flex flex-col gap-8 rounded-card bg-brand-gradient px-6 py-10 text-white shadow-banner md:px-14 md:py-13 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="text-heading-section-sm md:text-heading-page">{title}</h2>
          <p className="text-subtitle">{description}</p>
        </div>
        {/* TODO: no destination yet. The client has to define it (form, email or calendar). */}
        <Button variant="inverse" size="lg" className="shrink-0">
          {t.landing.actions.requestDemo}
        </Button>
      </div>
    </Section>
  )
}
