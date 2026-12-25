'use client'

import { Eye, EyeOff, Lock } from 'lucide-react'
import { useState } from 'react'
import { t } from '@/texts/es'
import { Field, type FieldProps } from './Field'

type PasswordFieldProps = Omit<FieldProps, 'type' | 'icon' | 'action'>

export function PasswordField({ disabled, ...props }: PasswordFieldProps) {
  const [isVisible, setIsVisible] = useState(false)
  const Icon = isVisible ? EyeOff : Eye

  return (
    <Field
      {...props}
      disabled={disabled}
      type={isVisible ? 'text' : 'password'}
      icon={Lock}
      action={
        <button
          type="button"
          disabled={disabled}
          aria-label={isVisible ? t.password.hide : t.password.show}
          onClick={() => setIsVisible((current) => !current)}
          className="flex size-11 cursor-pointer items-center justify-center rounded-control text-muted transition-colors hover:text-fg disabled:cursor-not-allowed disabled:text-disabled-fg"
        >
          <Icon aria-hidden size={20} strokeWidth={1.9} />
        </button>
      }
    />
  )
}
