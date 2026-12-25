import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder'
import { LANDING_SECTIONS, toSection } from '@/lib/routes'
import { t } from '@/texts/es'
import { CheckList } from './CheckList'
import { Section, SectionHeading } from './Section'

const { eyebrow, title, description, features, image } = t.landing.platform

export function Platform() {
  return (
    <Section
      id={LANDING_SECTIONS.platform}
      className="grid items-center gap-8 lg:grid-cols-[4fr_7fr] lg:gap-12"
    >
      <div className="flex flex-col items-start gap-6.5">
        <SectionHeading align="start" eyebrow={eyebrow} title={title} description={description} />
        <CheckList items={features} />
        <ButtonLink href={toSection('demo')} className="max-md:w-full">
          {t.landing.actions.requestDemo}
          <ArrowRight aria-hidden size={18} strokeWidth={2.4} />
        </ButtonLink>
      </div>
      <div className="rounded-card shadow-float">
        <div className="rounded-card glass p-3">
          <ImagePlaceholder label={image} className="aspect-square w-full rounded-filter" />
        </div>
      </div>
    </Section>
  )
}
