import { type ComponentProps, useId } from 'react'
import { cn } from '@/lib/cn'
import { FieldLabel, FieldMessage, type FieldMessages, getControlClasses } from './field-parts'

type TextAreaFieldProps = Omit<ComponentProps<'textarea'>, 'className' | 'id'> &
  FieldMessages & { label: string }

export function TextAreaField({
  label,
  hint,
  success,
  error,
  disabled,
  rows = 3,
  ...props
}: TextAreaFieldProps) {
  const id = useId()
  const messageId = `${id}-message`

  return (
    <div>
      <FieldLabel htmlFor={id} disabled={disabled}>
        {label}
      </FieldLabel>
      <textarea
        id={id}
        rows={rows}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={(error ?? success ?? hint) ? messageId : undefined}
        className={cn(
          'block resize-y px-3.5 py-3',
          getControlClasses({ disabled, hasError: Boolean(error) }),
        )}
        {...props}
      />
      <FieldMessage id={messageId} hint={hint} success={success} error={error} />
    </div>
  )
}
