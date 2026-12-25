import { LoaderCircle, type LucideIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

type IconButtonProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & {
  icon: LucideIcon
  /** Read by screen readers: the button has no visible text. */
  label: string
  isLoading?: boolean
}

export function IconButton({
  icon,
  label,
  isLoading = false,
  disabled = false,
  type = 'button',
  className,
  ...props
}: IconButtonProps) {
  const Icon = isLoading ? LoaderCircle : icon

  return (
    <button
      type={type}
      aria-label={label}
      aria-busy={isLoading || undefined}
      disabled={disabled || isLoading}
      className={cn(
        'flex size-11 shrink-0 items-center justify-center rounded-control border bg-solid transition-colors',
        disabled && 'cursor-not-allowed border-disabled-line text-disabled-fg',
        !disabled && isLoading && 'border-line text-accent',
        !disabled &&
          !isLoading &&
          'cursor-pointer border-line text-fg hover:bg-accent-soft active:bg-accent-soft-hover',
        className,
      )}
      {...props}
    >
      <Icon aria-hidden size={20} strokeWidth={1.9} className={cn(isLoading && 'animate-spin')} />
    </button>
  )
}
