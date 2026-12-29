import { Activity, Bell, Router, Wifi } from 'lucide-react'
import type { CSSProperties } from 'react'
import { LANDING_SECTIONS } from '@/lib/routes'
import { t } from '@/texts/es'
import { Section, SectionHeading } from './Section'

const { eyebrow, title, description, step, measure, transmit, analyze, act } = t.landing.steps

const STEPS = [
  { ...measure, icon: Router },
  { ...transmit, icon: Wifi },
  { ...analyze, icon: Activity },
  { ...act, icon: Bell },
] as const

/** Seconds between the halo of a step and the next one. */
const HALO_STEP = 0.6

/** Vertical timeline on phones, horizontal from 768px. */
export function Steps() {
  return (
    <Section id={LANDING_SECTIONS.about} className="flex flex-col gap-11">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <div className="relative px-2 md:px-0">
        <div
          aria-hidden
          className="absolute top-9.5 bottom-9.5 left-11.25 w-0.5 overflow-hidden md:right-[12.5%] md:bottom-auto md:left-[12.5%] md:h-0.5 md:w-auto"
        >
          <div className="resource-flow max-md:resource-flow-y md:resource-flow-x" />
        </div>
        <ol className="grid gap-8 md:grid-cols-4 md:gap-5">
          {STEPS.map(({ icon: Icon, ...item }, index) => (
            <li
              key={item.title}
              className="relative flex items-center gap-6 md:flex-col md:gap-5 md:text-center"
            >
              <span
                aria-hidden
                style={{ '--halo-delay': `${index * HALO_STEP}s` } as CSSProperties}
                className="node-halo flex size-19 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-solid text-accent"
              >
                <Icon size={32} strokeWidth={1.9} />
              </span>
              <div className="flex flex-col gap-2 md:items-center">
                <p className="text-eyebrow text-muted uppercase">
                  {step} {index + 1}
                </p>
                <h3 className="text-heading-card">{item.title}</h3>
                <p className="max-w-62.5 text-body-sm text-muted">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
