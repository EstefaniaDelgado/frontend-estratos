import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder'
import { cn } from '@/lib/cn'
import { ROUTES, toSection } from '@/lib/routes'
import { t } from '@/texts/es'
import { CONTAINER } from './Section'

const { hero, actions } = t.landing

/** Below 1024px the image goes under the text; from there on it is the background. */
export function Hero() {
  return (
    <section className="relative flex flex-col gap-8 lg:block lg:h-144 lg:overflow-hidden">
      <div className={cn(CONTAINER, 'relative z-1 pt-6 lg:pt-10')}>
        <div className="flex max-w-150 flex-col gap-5">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="text-display-sm md:text-display-md xl:text-display">
            {hero.title} <span className="block text-accent">{hero.titleHighlight}</span>
          </h1>
          <p className="max-w-107.5 text-subtitle md:text-lead">{hero.description}</p>
          <div className="mt-2 flex flex-col gap-3.5 md:flex-row">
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
      <div className="lg:absolute lg:inset-0">
        <ImagePlaceholder label={hero.image} className="h-70 w-full lg:h-full lg:pl-[50%]" />
        <div aria-hidden className="absolute inset-y-0 left-0 hidden w-170 hero-veil lg:block" />
      </div>
    </section>
  )
}
