'use client'

import { LoaderCircle } from 'lucide-react'
import type { ComponentProps, MouseEvent } from 'react'
import { cn } from '@/lib/cn'
import { type ButtonStyleProps, getButtonClasses } from './button-styles'

type ButtonProps = ButtonStyleProps &
  ComponentProps<'button'> & {
    /** Blocks the action and shows a spinner. Change the label too: "Guardar" → "Guardando". */
    isLoading?: boolean
  }

export function Button({
  variant,
  size,
  fullWidth,
  isLoading = false,
  disabled = false,
  type = 'button',
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    // While loading the button keeps the focus, so it is not `disabled`: it ignores the click.
    if (isLoading) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={isLoading || undefined}
      aria-busy={isLoading || undefined}
      onClick={handleClick}
      className={cn(getButtonClasses({ variant, size, fullWidth }, disabled), className)}
      {...props}
    >
      {isLoading && (
        <LoaderCircle aria-hidden size={18} strokeWidth={2.4} className="animate-spin" />
      )}
      {children}
    </button>
  )
}
