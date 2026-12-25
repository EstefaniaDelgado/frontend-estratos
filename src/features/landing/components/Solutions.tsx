import { Droplet, Flame, Zap } from 'lucide-react'
import { IconTile } from '@/components/ui/IconTile'
import { TONE_CLASSES } from '@/components/ui/tones'
import { cn } from '@/lib/cn'
import { getUnit } from '@/lib/format'
import { LANDING_SECTIONS } from '@/lib/routes'
import { t } from '@/texts/es'
import { CheckList } from './CheckList'
import { Section, SectionHeading } from './Section'

const { eyebrow, title, description, water, gas, energy } = t.landing.solutions

// The curves are decorative: they do not represent real readings.
const SOLUTIONS = [
  {
    ...water,
    resource: 'water',
    icon: Droplet,
    chartColor: 'text-water',
    curve: 'M0 50C40 50 45 22 80 28S130 55 165 40S220 8 250 24S285 34 300 18',
  },
  {
    ...gas,
    resource: 'gas',
    icon: Flame,
    chartColor: 'text-gas',
    curve: 'M0 40C30 55 60 58 90 38S135 14 170 30S225 60 255 40S285 20 300 26',
  },
  {
    ...energy,
    resource: 'energy',
    icon: Zap,
    chartColor: 'text-energy',
    curve: 'M0 55C35 45 50 15 85 20S125 50 160 46S205 12 240 16S280 45 300 36',
  },
] as const

export function Solutions() {
  return (
    <Section id={LANDING_SECTIONS.solutions} className="flex flex-col gap-9">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <ul className="grid gap-5 lg:grid-cols-3">
        {SOLUTIONS.map(({ resource, icon, chartColor, curve, ...solution }) => (
          // The subgrid keeps charts and lists aligned even if the texts take more lines.
          <li
            key={resource}
            className="row-span-4 grid grid-rows-subgrid gap-4 rounded-card glass p-6 md:p-7"
          >
            <div className="flex items-center gap-3.5">
              <IconTile icon={icon} tone={resource} size="lg" />
              <h3 className="text-heading-feature">{solution.title}</h3>
              <span
                className={cn(
                  'ml-auto rounded-tag px-2.5 py-1.25 text-label',
                  TONE_CLASSES[resource],
                )}
              >
                {getUnit(resource)}
              </span>
            </div>
            <p className="text-muted">{solution.description}</p>
            <svg aria-hidden viewBox="0 0 300 70" className={cn('h-auto w-full', chartColor)}>
              <path d={`${curve}V70H0Z`} fill="currentColor" fillOpacity={0.13} />
              <path
                d={curve}
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
              />
            </svg>
            <CheckList items={solution.features} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
