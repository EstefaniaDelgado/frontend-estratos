import { cn } from '@/lib/cn'
import { t } from '@/texts/es'

const SIZES = {
  md: 'w-40 md:w-50',
  lg: 'w-55 justify-center',
} as const

type LogoProps = {
  /** md: 200px, 160px on phones (headers) · lg: 220px (auth card) */
  size?: keyof typeof SIZES
}

/**
 * Provisional wordmark until the logo files arrive. It already takes the space of the final
 * logo (384 × 70), which needs one version per theme.
 */
export function Logo({ size = 'md' }: LogoProps) {
  return (
    <span
      className={cn(
        'flex aspect-384/70 items-center text-[2rem] leading-none font-extrabold tracking-tight text-fg',
        SIZES[size],
      )}
    >
      {t.brand.name}
    </span>
  )
}
