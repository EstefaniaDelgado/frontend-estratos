import Image from 'next/image'
import logoDark from '@/assets/brand/logo-dark.svg'
import logoLight from '@/assets/brand/logo-light.svg'
import { cn } from '@/lib/cn'
import { t } from '@/texts/es'

const SIZES = {
  md: 'w-40 md:w-50',
  lg: 'w-55',
} as const

type LogoProps = {
  /** md: 200px, 160px on phones (headers) · lg: 220px (auth card) */
  size?: keyof typeof SIZES
}

/** One file per theme: the letters are navy on light and white on dark. It shrinks if it does not fit. */
export function Logo({ size = 'md' }: LogoProps) {
  return (
    <span className={cn('block max-w-full', SIZES[size])}>
      <span className="block theme-light-only">
        <Image src={logoLight} alt={t.brand.name} className="h-auto w-full" />
      </span>
      <span className="block theme-dark-only">
        <Image src={logoDark} alt={t.brand.name} className="h-auto w-full" />
      </span>
    </span>
  )
}
