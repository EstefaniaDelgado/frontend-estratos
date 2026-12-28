import type { Metadata } from 'next'
import { AuthHeading } from '@/features/auth/components/AuthHeading'
import { LoginForm } from '@/features/auth/components/LoginForm'
import { t } from '@/texts/es'

const { login } = t.auth

export const metadata: Metadata = { title: `${login.metaTitle} · ${t.brand.name}` }

export default function LoginPage() {
  return (
    <>
      <AuthHeading title={login.title} description={login.description} />
      <LoginForm />
      <p className="mt-6 text-center text-body-sm text-muted">
        {login.noAccess} <strong className="font-bold text-fg">{login.noAccessHelp}</strong>
      </p>
    </>
  )
}
