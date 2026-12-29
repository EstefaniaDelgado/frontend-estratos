import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { cn } from '@/lib/cn'
import { ROUTES, toSection } from '@/lib/routes'
import { t } from '@/texts/es'
import { HeroImage } from './HeroImage'
import { CONTAINER } from './Section'

const { hero, actions } = t.landing

/** The photo is always the background.
 * Phones: the text is over the sky, on a light panel, and the buttons are right under the
 * dashboard of the photo: their bottom space follows its position. The height is
 * the one of the photo (9:16), within limits.
 * From 768px: the text is on the left, over a veil. Above 1024px it is 576px high at 1440px and a
 * little more on bigger screens, so the photo is not cut. */
export function Hero() {
  return (
    <section className="relative overflow-hidden max-md:flex max-md:min-h-[clamp(42.5rem,177.8vw+3.5rem,52rem)] max-md:flex-col md:max-[1025px]:h-140 min-[1025px]:h-[clamp(36rem,40vw,45rem)]">
      <div
        className={cn(
          CONTAINER,
          'relative z-1 max-md:flex max-md:grow max-md:flex-col max-md:pt-3 max-md:pb-[calc(min(56.6vw,25.2rem-35.8vw)-5.65rem)] max-[359px]:pb-12 md:max-[1025px]:pt-5 min-[1025px]:pt-10',
        )}
      >
        <div className="flex max-w-150 grow flex-col justify-between gap-7 md:gap-6 min-[1025px]:gap-7">
          <div className="flex flex-col gap-3 max-md:rounded-card max-md:hero-panel max-md:p-4 md:gap-4 min-[1025px]:gap-5">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="text-display-sm md:max-w-80 md:text-display-md min-[1025px]:max-w-110 xl:max-w-none xl:text-display">
              {hero.title} <span className="block text-accent">{hero.titleHighlight}</span>
            </h1>
            <p className="max-w-107.5 text-subtitle md:max-w-80 md:text-lead min-[1025px]:max-w-107.5">
              {hero.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 max-md:*:grow max-md:*:px-2.5 md:max-[1025px]:*:px-4 min-[1025px]:gap-3.5 max-md:[&>:last-child]:bg-solid">
            <ButtonLink href={toSection('platform')} size="lg">
              {actions.seePlatform}
              <ArrowRight aria-hidden size={18} strokeWidth={2.4} />
            </ButtonLink>
            <ButtonLink href={ROUTES.login} variant="secondary" size="lg">
              {actions.signIn}
            </ButtonLink>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 md:max-[1025px]:mask-[linear-gradient(transparent,#000_5.5rem)]">
        <HeroImage />
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 hidden w-100 hero-veil md:block min-[1025px]:w-170"
        />
      </div>
    </section>
  )
}
