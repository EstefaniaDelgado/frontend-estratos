'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Mail } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { PasswordField } from '@/components/ui/PasswordField'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'
import { signIn } from '../api'
import { loginSchema, type LoginValues } from '../schemas'

const { errors: messages, fields, login } = t.auth

export function LoginForm() {
  const router = useRouter()
  const [isNavigating, startNavigation] = useTransition()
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
  const isLoading = isSubmitting || isNavigating

  async function onSubmit(values: LoginValues) {
    try {
      const result = await signIn(values)

      if (!result.ok) {
        const isDisabled = result.reason === 'account-disabled'
        // Does not say which of the two is wrong, so it does not reveal who has an account.
        setError('root', {
          message: isDisabled ? messages.accountDisabled : messages.invalidCredentials,
        })
        setFocus('password')
        return
      }
    } catch {
      setError('root', { message: messages.unexpected })
      return
    }

    // Next can keep this page in memory: do not leave the password in the form.
    reset()
    startNavigation(() => router.push(ROUTES.dashboard))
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
