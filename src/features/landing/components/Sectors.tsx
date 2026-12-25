import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder'
import { LANDING_SECTIONS } from '@/lib/routes'
import { t } from '@/texts/es'
import { Section, SectionHeading } from './Section'

const { eyebrow, title, description, items } = t.landing.sectors

export function Sectors() {
  return (
    <Section id={LANDING_SECTIONS.sectors} className="flex flex-col gap-9">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {items.map((sector) => (
          <li key={sector.title} className="flex flex-col gap-3.5 rounded-card glass p-2.5 pb-5.5">
            <ImagePlaceholder label={sector.title} className="h-42.5 w-full rounded-filter" />
            <div className="flex flex-col gap-1.5 px-2.5">
              <h3 className="text-heading-card">{sector.title}</h3>
              <p className="text-body-sm text-muted">{sector.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
