import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'
import { type Tone, TONE_CLASSES } from './tones'

const SIZES = {
  sm: { box: 'size-8.5 rounded-filter', icon: 17 },
  md: { box: 'size-12 rounded-control', icon: 24 },
  lg: { box: 'size-14 rounded-control', icon: 28 },
} as const

type IconTileProps = {
  icon: LucideIcon
  tone: Tone
  /** sm: 34px (table rows, chips) · md: 48px · lg: 56px (landing) */
  size?: keyof typeof SIZES
}

/** Decorative: the text next to it must say what it means. */
export function IconTile({ icon: Icon, tone, size = 'md' }: IconTileProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex shrink-0 items-center justify-center',
        SIZES[size].box,
        TONE_CLASSES[tone],
      )}
    >
      <Icon size={SIZES[size].icon} strokeWidth={1.9} />
    </span>
  )
}
