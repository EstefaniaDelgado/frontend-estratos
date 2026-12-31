'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Info, KeyRound, Mail, MailCheck } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { IconTile } from '@/components/ui/IconTile'
import { getErrorMessage } from '@/lib/error-message'
import { t } from '@/texts/es'
import { requestPasswordReset } from '../api'
import { forgotPasswordSchema, type ForgotPasswordValues } from '../schemas'
import { AuthHeading } from './AuthHeading'
import { AuthResult } from './AuthResult'
import { BackToLogin } from './BackToLogin'

const { fields, forgotPassword: texts } = t.auth

export function ForgotPasswordForm() {
  const [sentTo, setSentTo] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  async function onSubmit({ email }: ForgotPasswordValues) {
    try {
      await requestPasswordReset(email)
    } catch (error) {
      setError('root', { message: getErrorMessage(error, texts.unexpected) })
      return
    }
    setSentTo(email)
    reset()
  }

  const notice = (
    <p className="mt-4 flex gap-2.5 rounded-control border border-line p-3.5 text-left text-body-sm text-muted">
      <Info aria-hidden size={18} strokeWidth={1.9} className="mt-0.5 shrink-0 text-accent" />
      <span>
        {texts.noticeStart} <strong className="font-bold text-fg">{texts.noticeTime}</strong>
        {texts.noticeEnd}
      </span>
    </p>
  )

  if (sentTo) {
    return (
      <AuthResult
        icon={MailCheck}
        tone="success"
        title={texts.sentTitle}
        description={
          <>
            {texts.sentStart} <strong className="font-bold break-words text-fg">{sentTo}</strong>
            {texts.sentEnd}
          </>
        }
      >
        <Button variant="soft" onClick={() => setSentTo(null)} fullWidth>
          {texts.tryAnother}
        </Button>
        {notice}
        <BackToLogin />
      </AuthResult>
    )
  }

  return (
    <>
      <AuthHeading
        title={texts.title}
        description={texts.description}
        icon={<IconTile icon={KeyRound} tone="accent" size="lg" />}
      />
      <form noValidate method="post" onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
        <Field
          label={fields.email}
          type="email"
          icon={Mail}
          placeholder={fields.emailPlaceholder}
          autoComplete="email"
          readOnly={isSubmitting}
          error={errors.email?.message}
          {...register('email')}
        />
        <div className="flex flex-col gap-4">
          {errors.root?.message && <Alert>{errors.root.message}</Alert>}
          <Button type="submit" isLoading={isSubmitting} fullWidth>
            {isSubmitting ? texts.submitting : texts.submit}
            {!isSubmitting && <ArrowRight aria-hidden size={18} strokeWidth={2.4} />}
          </Button>
        </div>
      </form>
      {notice}
      <BackToLogin />
    </>
  )
}
