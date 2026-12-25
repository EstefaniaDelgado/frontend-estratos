import { ChevronDown } from 'lucide-react'
import { LANDING_SECTIONS } from '@/lib/routes'
import { t } from '@/texts/es'
import { Section, SectionHeading } from './Section'

const { eyebrow, title, description, items } = t.landing.faq

/** Native <details>: works with the keyboard and announces its state without JavaScript. */
export function Faq() {
  return (
    <Section
      id={LANDING_SECTIONS.resources}
      className="grid items-start gap-8 lg:grid-cols-[4fr_7fr] lg:gap-12"
    >
      <SectionHeading align="start" eyebrow={eyebrow} title={title} description={description} />
      <div className="flex flex-col gap-3">
        {items.map(({ question, answer }, index) => (
          <details key={question} open={index === 0} className="group rounded-card glass">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-card px-5.5 py-4.5 text-body font-extrabold [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown
                aria-hidden
                size={18}
                strokeWidth={2.4}
                className="shrink-0 text-accent transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="px-5.5 pb-4.5 text-body-sm text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
