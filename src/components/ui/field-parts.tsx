import { CircleAlert, CircleCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Pieces shared by the text fields. */

export type FieldMessages = {
  hint?: string
  success?: string
  error?: string
}

type FieldLabelProps = { htmlFor: string; disabled?: boolean; children: ReactNode }

export function FieldLabel({ htmlFor, disabled, children }: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn('mb-1.75 block text-label', disabled ? 'text-disabled-fg' : 'text-fg')}
    >
      {children}
    </label>
  )
}

/** Always takes one line, so the form does not move when a message appears. */
export function FieldMessage({ id, hint, success, error }: FieldMessages & { id: string }) {
  const Icon = error ? CircleAlert : success ? CircleCheck : null

  return (
    <p
      id={id}
      className={cn(
        'mt-1.5 flex min-h-4.5 items-start gap-1.5 text-caption',
        error ? 'text-ink-danger' : success ? 'text-ink-success' : 'text-muted',
      )}
    >
      {Icon && <Icon aria-hidden size={14} strokeWidth={2.2} className="mt-0.5 shrink-0" />}
      {error ?? success ?? hint}
    </p>
  )
}

/** Everything but the height and the inner spacing. */
export function getControlClasses({
  disabled,
  hasError,
}: {
  disabled?: boolean
  hasError: boolean
}) {
  return cn(
    'w-full rounded-control border-[1.5px] text-body transition outline-none placeholder:text-muted',
    disabled
      ? 'cursor-not-allowed border-disabled-line bg-disabled-field text-disabled-fg'
      : 'bg-solid text-fg',
    !disabled &&
      (hasError
        ? 'border-danger-line shadow-halo-danger'
        : 'border-input focus:border-accent focus:shadow-halo-accent'),
  )
}
