import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

type CardProps = ComponentProps<'div'> & {
  as?: 'div' | 'section' | 'article'
}

/** Glass surface. The padding is up to each use: 24px is the standard (p-6). */
export function Card({ as: Tag = 'div', className, ...props }: CardProps) {
  return <Tag className={cn('rounded-card glass', className)} {...props} />
}
