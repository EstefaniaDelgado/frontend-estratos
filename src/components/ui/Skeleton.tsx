import { cn } from '@/lib/cn'

/** Grey block with the size of the content that is loading. Wrap them in something that says so. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('block animate-pulse rounded-control bg-neutral-soft', className)}
    />
  )
}
