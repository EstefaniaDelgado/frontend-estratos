import Image from 'next/image'
import companiesDark from '@/assets/landing/sector-companies-dark.webp'
import companiesLight from '@/assets/landing/sector-companies-light.webp'
import industryDark from '@/assets/landing/sector-industry-dark.webp'
import industryLight from '@/assets/landing/sector-industry-light.webp'
import propertiesDark from '@/assets/landing/sector-properties-dark.webp'
import propertiesLight from '@/assets/landing/sector-properties-light.webp'
import residentialDark from '@/assets/landing/sector-residential-dark.webp'
import residentialLight from '@/assets/landing/sector-residential-light.webp'
import { cn } from '@/lib/cn'
import { LANDING_SECTIONS } from '@/lib/routes'
import { t } from '@/texts/es'
import { Section, SectionHeading } from './Section'

const { eyebrow, title, description, residential, companies, industry, properties } =
  t.landing.sectors

/** `position` keeps the subject of each photo in view when the card crops it. */
const SECTORS = [
  { ...residential, light: residentialLight, dark: residentialDark, position: 'object-bottom' },
  { ...companies, light: companiesLight, dark: companiesDark, position: 'object-bottom' },
  { ...industry, light: industryLight, dark: industryDark, position: 'object-center' },
  { ...properties, light: propertiesLight, dark: propertiesDark, position: 'object-center' },
]

const PHOTO_SIZES = '(min-width: 1200px) 290px, (min-width: 768px) 48vw, 92vw'

export function Sectors() {
  return (
    <Section id={LANDING_SECTIONS.sectors} className="flex flex-col gap-9">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {SECTORS.map((sector) => {
          const photoClass = cn(
            'h-42.5 w-full rounded-filter object-cover lg:max-xl:h-62.5',
            sector.position,
          )
          return (
            <li
              key={sector.title}
              className="flex flex-col gap-3.5 rounded-card glass p-2.5 pb-5.5"
            >
              {/* No alt text: the title below already names the sector. */}
              <Image
                src={sector.light}
                alt=""
                sizes={PHOTO_SIZES}
                className={cn('theme-light-only', photoClass)}
              />
              <Image
                src={sector.dark}
                alt=""
                sizes={PHOTO_SIZES}
                className={cn('theme-dark-only', photoClass)}
              />
              <div className="flex flex-col gap-1.5 px-2.5">
                <h3 className="text-heading-card">{sector.title}</h3>
                <p className="text-body-sm text-muted">{sector.description}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
