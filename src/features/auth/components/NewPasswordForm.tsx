'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Lock, Mail } from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { PasswordField } from '@/components/ui/PasswordField'
import { getErrorMessage } from '@/lib/error-message'
import { t } from '@/texts/es'
import { newPasswordSchema, type NewPasswordValues } from '../schemas'
import { PasswordStrength } from './PasswordStrength'

const { fields } = t.auth

type NewPasswordFormProps = {
  /** Account of the link. It cannot be changed. */
  email: string
  texts: { submit: string; submitting: string; unexpected: string }
  /** Keeps loading while the next page opens. */
  isLeaving: boolean
  /** Throws when the service fails. */
  onSave: (password: string) => Promise<void>
}

export function NewPasswordForm({ email, texts, isLeaving, onSave }: NewPasswordFormProps) {
  const {
    register,
    handleSubmit,
    setError,
    control,
    formState: { errors, isSubmitting },
  } = useForm<NewPasswordValues>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { password: '', confirmation: '' },
  })
  const password = useWatch({ control, name: 'password' })
  const isLoading = isSubmitting || isLeaving

  async function onSubmit(values: NewPasswordValues) {
    try {
      await onSave(values.password)
    } catch (error) {
      setError('root', { message: getErrorMessage(error, texts.unexpected) })
    }
  }

  return (
    <form noValidate method="post" onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
      <div className="mb-5 flex items-center gap-3 rounded-control bg-accent-soft px-4 py-2.5">
        <Mail aria-hidden size={18} strokeWidth={1.9} className="shrink-0 text-accent" />
        <p className="min-w-0 flex-1 text-body-sm">
          <span className="block text-caption">{fields.account}</span>
          <strong className="block font-bold break-words">{email}</strong>
        </p>
        <Lock aria-hidden size={16} strokeWidth={1.9} className="shrink-0" />
      </div>
      {/* Hidden: tells the password manager which account the password belongs to. */}
      <input type="email" autoComplete="username" value={email} readOnly hidden />
      <PasswordField
        label={fields.newPassword}
        autoComplete="new-password"
        readOnly={isLoading}
        error={errors.password?.message}
        {...register('password')}
      />
      <PasswordField
        label={fields.confirmation}
        autoComplete="new-password"
        readOnly={isLoading}
        error={errors.confirmation?.message}
        {...register('confirmation')}
      />
      <PasswordStrength password={password} />
      <div className="flex flex-col gap-4">
        {errors.root?.message && <Alert>{errors.root.message}</Alert>}
        <Button type="submit" isLoading={isLoading} fullWidth>
          {isLoading ? texts.submitting : texts.submit}
          {!isLoading && <ArrowRight aria-hidden size={18} strokeWidth={2.4} />}
        </Button>
      </div>
    </form>
  )
}
