'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Mail } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { PasswordField } from '@/components/ui/PasswordField'
import { getErrorMessage } from '@/lib/error-message'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'
import { getProfile, signIn, type SignInRejection } from '../api'
import { loginSchema, type LoginValues } from '../schemas'
import { enterPlatform } from '../session-navigation'

const { errors: messages, fields, login } = t.auth

// The first one does not say which of the two is wrong, so it does not reveal who has an account.
// The API only gives the others with the right password.
const REJECTION_MESSAGES: Record<SignInRejection, string> = {
  'invalid-credentials': messages.invalidCredentials,
  'account-disabled': messages.accountDisabled,
  'invitation-pending': messages.invitationPending,
}

export function LoginForm() {
  const [isEntering, setIsEntering] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })
  const isLoading = isSubmitting || isEntering

  // Who already has a session goes straight in. Without one, or without an answer, the form stays.
  useEffect(() => {
    let isCurrent = true
    getProfile().then(
      () => isCurrent && enterPlatform(),
      () => {},
    )
    return () => {
      isCurrent = false
    }
  }, [])

  async function onSubmit(values: LoginValues) {
    try {
      const result = await signIn(values)

      if (!result.ok) {
        setError('root', { message: REJECTION_MESSAGES[result.reason] })
        setFocus('password')
        return
      }
    } catch (error) {
      setError('root', { message: getErrorMessage(error, messages.unexpected) })
      return
    }

    // Do not leave the password in the form while the platform loads.
    reset()
    setIsEntering(true)
    enterPlatform()
  }

  return (
    // POST, so the credentials never end up in the URL if it is sent before hydration.
    <form noValidate method="post" onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
      <Field
        label={fields.email}
        type="email"
        icon={Mail}
        placeholder={fields.emailPlaceholder}
        autoComplete="email"
        readOnly={isLoading}
        error={errors.email?.message}
        {...register('email')}
      />
      <PasswordField
        label={fields.password}
        autoComplete="current-password"
        readOnly={isLoading}
        error={errors.password?.message}
        {...register('password')}
      />
      <Link
        href={ROUTES.forgotPassword}
        className="-mt-1 mb-2 flex min-h-11 items-center self-end rounded-tag text-body-sm font-bold text-accent transition-colors hover:text-accent-strong"
      >
        {login.forgotPassword}
      </Link>
      <div className="flex flex-col gap-4">
        {errors.root?.message && <Alert>{errors.root.message}</Alert>}
        <Button type="submit" isLoading={isLoading} fullWidth>
          {isLoading ? login.submitting : login.submit}
        </Button>
      </div>
    </form>
  )
}
