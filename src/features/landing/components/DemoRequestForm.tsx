'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { TextAreaField } from '@/components/ui/TextAreaField'
import { getErrorMessage } from '@/lib/error-message'
import { t } from '@/texts/es'
import { sendDemoRequest } from '../api'
import { demoRequestSchema, type DemoRequestValues } from '../schemas'

const { fields, errors: messages, submit, submitting } = t.landing.demoRequest

export function DemoRequestForm({ onSent }: { onSent: () => void }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DemoRequestValues>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues: { name: '', company: '', email: '', phone: '', message: '' },
  })

  async function onSubmit(values: DemoRequestValues) {
    try {
      await sendDemoRequest(values)
    } catch (error) {
      setError('root', { message: getErrorMessage(error, messages.unexpected) })
      return
    }
    onSent()
  }

  return (
    <form
      noValidate
      method="post"
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-2"
    >
      <div className="grid gap-x-5 gap-y-2 md:grid-cols-2">
        <Field
          label={fields.name}
          autoComplete="name"
          maxLength={100}
          readOnly={isSubmitting}
          error={errors.name?.message}
          {...register('name')}
        />
        <Field
          label={fields.company}
          autoComplete="organization"
          maxLength={150}
          readOnly={isSubmitting}
          error={errors.company?.message}
          {...register('company')}
        />
        <Field
          label={fields.email}
          type="email"
          placeholder={fields.emailPlaceholder}
          autoComplete="email"
          readOnly={isSubmitting}
          error={errors.email?.message}
          {...register('email')}
        />
        <Field
          label={fields.phone}
          type="tel"
          autoComplete="tel"
          maxLength={40}
          readOnly={isSubmitting}
          error={errors.phone?.message}
          {...register('phone')}
        />
      </div>
      <TextAreaField
        label={fields.message}
        readOnly={isSubmitting}
        error={errors.message?.message}
        {...register('message')}
      />
      <div className="mt-2 flex flex-col gap-4">
        {errors.root?.message && <Alert>{errors.root.message}</Alert>}
        <Button type="submit" isLoading={isSubmitting} fullWidth>
          {isSubmitting ? submitting : submit}
        </Button>
      </div>
    </form>
  )
}
