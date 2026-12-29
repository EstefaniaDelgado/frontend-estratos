import desktopDark from '@/assets/landing/hero-desktop-dark.webp'
import desktopLight from '@/assets/landing/hero-desktop-light.webp'
import mobileDark from '@/assets/landing/hero-mobile-dark.webp'
import mobileLight from '@/assets/landing/hero-mobile-light.webp'
import tabletDark from '@/assets/landing/hero-tablet-dark.webp'
import tabletLight from '@/assets/landing/hero-tablet-light.webp'
import { ThemedPicture } from '@/components/ui/ThemedPicture'
import { t } from '@/texts/es'

export function HeroImage() {
  return (
    <div className="absolute inset-x-0 bottom-0 max-md:top-14 max-md:mask-[linear-gradient(transparent,#000_12%)] md:top-0">
      <ThemedPicture
        isMain
        alt={t.landing.hero.image}
        light={{ mobile: mobileLight, tablet: tabletLight, desktop: desktopLight }}
        dark={{ mobile: mobileDark, tablet: tabletDark, desktop: desktopDark }}
        mobileSizes="100vw"
        // The height is fixed, so the photo is wider than the screen until 840px on tablets and
        // until 1440px on bigger screens.
        tabletSizes="max(100vw, 840px)"
        desktopSizes="max(100vw, 1480px)"
        className="size-full object-cover max-md:object-[50%_48%] md:object-left min-[1025px]:object-[20%_100%]"
      />
    </div>
  )
}
