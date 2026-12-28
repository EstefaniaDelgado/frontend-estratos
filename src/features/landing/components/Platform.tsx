import { ArrowRight } from 'lucide-react'
import desktopDark from '@/assets/landing/dashboard-desktop-dark.webp'
import desktopLight from '@/assets/landing/dashboard-desktop-light.webp'
import mobileDark from '@/assets/landing/dashboard-mobile-dark.webp'
import mobileLight from '@/assets/landing/dashboard-mobile-light.webp'
import { ThemedPicture } from '@/components/ui/ThemedPicture'
import { LANDING_SECTIONS } from '@/lib/routes'
import { t } from '@/texts/es'
import { CheckList } from './CheckList'
import { DemoRequestButton } from './DemoRequestButton'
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
        <DemoRequestButton className="max-md:w-full">
          <ArrowRight aria-hidden size={18} strokeWidth={2.4} />
        </DemoRequestButton>
      </div>
      <div className="rounded-card shadow-float">
        <div className="rounded-card glass p-3">
          <ThemedPicture
            alt={image}
            light={{ mobile: mobileLight, desktop: desktopLight }}
            dark={{ mobile: mobileDark, desktop: desktopDark }}
            mobileSizes="calc(100vw - 4rem)"
            desktopSizes="(min-width: 1440px) 780px, (min-width: 1024px) 60vw, 92vw"
            // The shape is fixed so the page does not move when the theme changes.
            className="aspect-[532/1156] w-full rounded-filter object-cover object-top md:aspect-square"
          />
        </div>
      </div>
    </Section>
  )
}
