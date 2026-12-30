import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconTile } from '@/components/ui/IconTile'

type EmptyStateProps = {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
  /** `h1` only when it is the title of the whole page. */
  as?: 'h1' | 'h2'
}

/** What a block shows instead of its data. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  as: Heading = 'h2',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 px-5 py-16 text-center">
      <IconTile icon={icon} tone="accent" />
      <div className="flex flex-col gap-1">
        <Heading className="text-heading-card">{title}</Heading>
        <p className="text-body-sm text-muted">{description}</p>
      </div>
      {action}
    </div>
  )
}
