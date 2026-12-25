import { CircleAlert, CircleCheck, type LucideIcon } from 'lucide-react'
import { type ComponentProps, type ReactNode, useId } from 'react'
import { cn } from '@/lib/cn'

export type FieldProps = Omit<ComponentProps<'input'>, 'className'> & {
  label: string
  icon?: LucideIcon
  /** Control inside the field, on the right (for example, show password). */
  action?: ReactNode
  hint?: string
  success?: string
  error?: string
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
  const message = error ?? success ?? hint
  const MessageIcon = error ? CircleAlert : success ? CircleCheck : null

  return (
    <div>
      <label
        htmlFor={inputId}
        className={cn('mb-1.75 block text-label', disabled ? 'text-disabled-fg' : 'text-fg')}
      >
        {label}
      </label>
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
          aria-describedby={message ? messageId : undefined}
          className={cn(
            'h-12.5 w-full rounded-control border-[1.5px] text-body transition outline-none placeholder:text-muted',
            Icon ? 'pl-11' : 'pl-3.5',
            action ? 'pr-12' : 'pr-3.5',
            disabled
              ? 'cursor-not-allowed border-disabled-line bg-disabled-field text-disabled-fg'
              : 'bg-solid text-fg',
            !disabled &&
              (error
                ? 'border-danger-line shadow-halo-danger'
                : 'border-input focus:border-accent focus:shadow-halo-accent'),
          )}
          {...props}
        />
        {action && <div className="absolute inset-y-0 right-0.5 flex items-center">{action}</div>}
      </div>
      {/* Always takes one line, so the form does not move when a message appears. */}
      <p
        id={messageId}
        className={cn(
          'mt-1.5 flex min-h-4.5 items-start gap-1.5 text-caption',
          error ? 'text-ink-danger' : success ? 'text-ink-success' : 'text-muted',
        )}
      >
        {MessageIcon && (
          <MessageIcon aria-hidden size={14} strokeWidth={2.2} className="mt-0.5 shrink-0" />
        )}
        {message}
      </p>
    </div>
  )
}
