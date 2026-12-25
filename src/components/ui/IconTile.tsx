import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'
import { type Tone, TONE_CLASSES } from './tones'

type IconTileProps = {
  icon: LucideIcon
  tone: Tone
  /** sm: 34px (table rows, chips) · md: 48px */
  size?: 'sm' | 'md'
}

/** Decorative: the text next to it must say what it means. */
export function IconTile({ icon: Icon, tone, size = 'md' }: IconTileProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex shrink-0 items-center justify-center',
        size === 'md' ? 'size-12 rounded-control' : 'size-8.5 rounded-filter',
        TONE_CLASSES[tone],
      )}
    >
      <Icon size={size === 'md' ? 24 : 17} strokeWidth={1.9} />
    </span>
  )
}
