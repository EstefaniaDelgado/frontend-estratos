import { Droplet, Flame, Zap } from 'lucide-react'
import Image from 'next/image'
import productDark from '@/assets/auth/product-dark.webp'
import productLight from '@/assets/auth/product-light.webp'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { IconTile } from '@/components/ui/IconTile'
import { t } from '@/texts/es'

const { panel } = t.auth

const RESOURCES = [
  { label: t.resources.water, tone: 'water', icon: Droplet },
  { label: t.resources.gas, tone: 'gas', icon: Flame },
  { label: t.resources.energy, tone: 'energy', icon: Zap },
] as const

const PHOTO = {
  alt: panel.image,
  sizes: '(min-width: 1440px) 48rem, (min-width: 1200px) calc(100vw - 41rem), calc(100vw - 33rem)',
  quality: 90,
  className: 'object-cover',
} as const

/** The shape of the photo itself: it fills the width of the panel and is never cut. */
const PHOTO_BOX = { aspectRatio: '7 / 5' }

/** Product presentation next to the form. Hidden below 1024px, where the form is enough. */
export function ProductPanel() {
  return (
    <section
      aria-label={t.brand.name}
      className="hidden min-w-0 flex-1 flex-col self-center overflow-hidden rounded-card glass lg:flex"
    >
      <div className="flex flex-col gap-4.5 px-8 pt-11 pb-7 xl:px-12">
        <Eyebrow>{panel.eyebrow}</Eyebrow>
        {/* Not a heading: the title of the page is the one of the form. */}
        <p className="text-display-auth">
          {panel.title} <span className="block text-accent">{panel.titleHighlight}</span>
        </p>
        <p className="text-subtitle text-muted">{panel.description}</p>
        <ul className="flex flex-wrap gap-2.5">
          {RESOURCES.map(({ label, tone, icon }) => (
            <li
              key={label}
              className="flex items-center gap-2.5 rounded-control border border-edge bg-glass py-2 pr-3.5 pl-2 text-body-sm font-bold shadow-card"
            >
              <IconTile icon={icon} tone={tone} size="sm" />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <div className="px-3 pb-3">
        <div className="relative overflow-hidden rounded-control" style={PHOTO_BOX}>
          <div className="theme-light-only">
            <Image src={productLight} fill {...PHOTO} alt={PHOTO.alt} />
          </div>
          <div className="theme-dark-only">
            <Image src={productDark} fill {...PHOTO} alt={PHOTO.alt} />
          </div>
        </div>
      </div>
    </section>
  )
}
