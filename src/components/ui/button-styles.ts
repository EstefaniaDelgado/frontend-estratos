import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'inverse'
export type ButtonSize = 'sm' | 'md' | 'lg'

export type ButtonStyleProps = {
  variant?: ButtonVariant
  /** sm: 44px (header) · md: 48px · lg: 54px (hero) */
  size?: ButtonSize
  fullWidth?: boolean
}

const BASE =
  'inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-control font-bold whitespace-nowrap transition aria-disabled:cursor-not-allowed'

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-gradient text-white shadow-button hover:bg-brand-gradient-hover hover:shadow-button-hover active:bg-brand-gradient-pressed active:shadow-button-pressed',
  secondary:
    'border-[1.5px] border-accent bg-glass text-accent hover:bg-accent-soft hover:text-accent-strong active:border-accent-strong active:bg-accent-soft-hover active:text-accent-strong',
  soft: 'bg-accent-soft text-accent hover:bg-accent-soft-hover active:bg-accent-soft-hover active:text-accent-strong',
  // White button, only over the brand gradient. White focus ring: the accent one would not show.
  inverse:
    'bg-white text-brand-ink hover:bg-white/90 active:bg-white/80 focus-visible:outline-white',
}

const DISABLED: Record<ButtonVariant, string> = {
  primary: 'bg-disabled text-disabled-fg',
  secondary: 'border-[1.5px] border-disabled-line bg-glass text-disabled-fg',
  soft: 'bg-neutral-soft text-disabled-fg',
  inverse: 'bg-white/60 text-brand-ink',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'h-11 px-4.5 text-body-sm',
  md: 'h-12 px-4.5 text-body',
  lg: 'h-13.5 px-6 text-body',
}

export function getButtonClasses(
  { variant = 'primary', size = 'md', fullWidth = false }: ButtonStyleProps,
  isDisabled = false,
) {
  return cn(
    BASE,
    SIZES[size],
    isDisabled ? cn(DISABLED[variant], 'cursor-not-allowed') : VARIANTS[variant],
    fullWidth && 'w-full',
  )
}
