import type { Metadata } from 'next'
import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm'
import { t } from '@/texts/es'

export const metadata: Metadata = {
  title: `${t.auth.forgotPassword.title} · ${t.brand.name}`,
}

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />
}
