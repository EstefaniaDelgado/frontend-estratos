'use client'

import { CircleCheck, CloudOff, Unlink } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/lib/routes'
import { t } from '@/texts/es'
import { type EmailLinkKind, type EmailLinkOwner, getEmailLinkOwner, setPassword } from '../api'
import { enterPlatform } from '../session-navigation'
import { AuthHeading } from './AuthHeading'
import { AuthResult } from './AuthResult'
import { BackToLogin } from './BackToLogin'
import { EmailLinkSkeleton } from './EmailLinkSkeleton'
import { NewPasswordForm } from './NewPasswordForm'

const { emailLink, resetPassword } = t.auth

const TEXTS = { 'accept-invite': t.auth.acceptInvite, 'reset-password': resetPassword } as const

type LinkState =
  | { status: 'checking' | 'unreachable' | 'invalid' | 'saved' }
  | { status: 'valid' | 'entering'; owner: EmailLinkOwner }

/** Defines the password from the link of an email: an invitation or a recovery. */
export function EmailLinkPassword({ kind }: { kind: EmailLinkKind }) {
  const token = useSearchParams().get('token') ?? ''
  // Another link starts from zero.
  return <LinkPassword key={token} kind={kind} token={token} />
}

function LinkPassword({ kind, token }: { kind: EmailLinkKind; token: string }) {
  const texts = TEXTS[kind]
  const [state, setState] = useState<LinkState>({ status: 'checking' })
  const isChecking = state.status === 'checking'

  useEffect(() => {
    if (!isChecking) return
    let isCurrent = true
    getEmailLinkOwner(kind, token).then(
      (owner) => isCurrent && setState(owner ? { status: 'valid', owner } : { status: 'invalid' }),
      () => isCurrent && setState({ status: 'unreachable' }),
    )
    return () => {
      isCurrent = false
    }
  }, [isChecking, kind, token])

  async function save(owner: EmailLinkOwner, password: string) {
    const isSaved = await setPassword(kind, token, password)
    if (!isSaved) {
      setState({ status: 'invalid' })
    } else if (kind === 'accept-invite') {
      setState({ status: 'entering', owner })
      enterPlatform()
    } else {
      setState({ status: 'saved' })
    }
  }

  switch (state.status) {
    case 'checking':
      return <EmailLinkSkeleton />

    case 'unreachable':
      return (
        <AuthResult
          icon={CloudOff}
          tone="danger"
          title={t.errors.connection}
          description={t.errors.connectionHelp}
        >
          <Button onClick={() => setState({ status: 'checking' })} fullWidth>
            {t.errors.retry}
          </Button>
        </AuthResult>
      )

    case 'invalid':
      return (
        <AuthResult
          icon={Unlink}
          tone="warning"
          title={emailLink.invalidTitle}
          description={texts.invalidDescription}
        >
          {kind === 'reset-password' && (
            <ButtonLink href={ROUTES.forgotPassword} fullWidth>
              {resetPassword.requestNew}
            </ButtonLink>
          )}
          <BackToLogin />
        </AuthResult>
      )

    case 'saved':
      return (
        <AuthResult
          icon={CircleCheck}
          tone="success"
          title={resetPassword.doneTitle}
          description={resetPassword.doneDescription}
        >
          <ButtonLink href={ROUTES.login} fullWidth>
            {emailLink.signIn}
          </ButtonLink>
        </AuthResult>
      )

    case 'valid':
    case 'entering':
      return (
        <>
          <AuthHeading title={texts.title} description={texts.description} />
          <NewPasswordForm
            email={state.owner.email}
            texts={texts}
            isLeaving={state.status === 'entering'}
            onSave={(password) => save(state.owner, password)}
          />
          <p className="mt-6 text-center text-body-sm text-muted">
            {texts.noticeStart} <strong className="font-bold text-fg">{texts.noticeTime}</strong>.
          </p>
        </>
      )
  }
}
