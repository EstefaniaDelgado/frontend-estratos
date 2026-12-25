import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { type Tone, TONE_CLASSES } from './tones'

type BadgeProps = {
  tone: Tone
  /** Required: the state is never shown with color alone. */
  icon: LucideIcon
  children: ReactNode
}

export function Badge({ tone, icon: Icon, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex h-6.5 items-center gap-1.5 rounded-tag px-2.5 text-label whitespace-nowrap',
        TONE_CLASSES[tone],
      )}
    >
      <Icon aria-hidden size={14} strokeWidth={2.2} />
      {children}
    </span>
  )
}
