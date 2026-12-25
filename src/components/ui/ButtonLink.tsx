import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'
import { type ButtonStyleProps, getButtonClasses } from './button-styles'

type ButtonLinkProps = ButtonStyleProps & ComponentProps<typeof Link>

/** A link that looks like a button. Use it to navigate; use Button for actions. */
export function ButtonLink({ variant, size, fullWidth, className, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(getButtonClasses({ variant, size, fullWidth }), className)} {...props} />
  )
}
