import desktopDark from '@/assets/landing/hero-desktop-dark.webp'
import desktopLight from '@/assets/landing/hero-desktop-light.webp'
import mobileDark from '@/assets/landing/hero-mobile-dark.webp'
import mobileLight from '@/assets/landing/hero-mobile-light.webp'
import { ThemedPicture } from '@/components/ui/ThemedPicture'
import { t } from '@/texts/es'

export function HeroImage() {
  return (
    <div className="aspect-4/5 w-full max-lg:mask-[linear-gradient(transparent,#000_12%)] md:aspect-auto md:h-100 lg:h-full">
      <ThemedPicture
        isMain
        alt={t.landing.hero.image}
        light={{ mobile: mobileLight, desktop: desktopLight }}
        dark={{ mobile: mobileDark, desktop: desktopDark }}
        mobileSizes="100vw"
        // From 1024px the height is fixed, so the photo is wider than the screen until 1440px.
        desktopSizes="(min-width: 1024px) max(100vw, 1480px), 1024px"
        className="size-full object-cover object-bottom md:object-right-bottom lg:object-[20%_100%]"
      />
    </div>
  )
}
