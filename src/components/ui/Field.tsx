import type { LucideIcon } from 'lucide-react'
import { type ComponentProps, type ReactNode, useId } from 'react'
import { cn } from '@/lib/cn'
import { FieldLabel, FieldMessage, type FieldMessages, getControlClasses } from './field-parts'

export type FieldProps = Omit<ComponentProps<'input'>, 'className'> &
  FieldMessages & {
    label: string
    icon?: LucideIcon
    /** Control inside the field, on the right (for example, show password). */
    action?: ReactNode
  }

export function Field({
  label,
  icon: Icon,
  action,
  hint,
  success,
  error,
  id,
  disabled,
  ...props
}: FieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`

  return (
    <div>
      <FieldLabel htmlFor={inputId} disabled={disabled}>
        {label}
      </FieldLabel>
      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden
            size={18}
            strokeWidth={1.9}
            className={cn(
              'pointer-events-none absolute top-1/2 left-3.75 -translate-y-1/2',
              disabled ? 'text-disabled-fg' : 'text-muted',
            )}
          />
        )}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={(error ?? success ?? hint) ? messageId : undefined}
          className={cn(
            'h-12.5',
            Icon ? 'pl-11' : 'pl-3.5',
            action ? 'pr-12' : 'pr-3.5',
            getControlClasses({ disabled, hasError: Boolean(error) }),
          )}
          {...props}
        />
        {action && <div className="absolute inset-y-0 right-0.5 flex items-center">{action}</div>}
      </div>
      <FieldMessage id={messageId} hint={hint} success={success} error={error} />
    </div>
  )
}
