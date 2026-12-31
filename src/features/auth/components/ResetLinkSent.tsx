'use client'

import { MailCheck, RotateCw } from 'lucide-react'
import { type ReactNode, useEffect, useState } from 'react'
import { Alert } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { getErrorMessage } from '@/lib/error-message'
import { t } from '@/texts/es'
import { requestPasswordReset } from '../api'
import { AuthResult } from './AuthResult'
import { BackToLogin } from './BackToLogin'

const { forgotPassword: texts } = t.auth

/** Time for the email to arrive before another one can be asked for. */
export const RESEND_WAIT_SECONDS = 60

type ResetLinkSentProps = {
  email: string
  notice: ReactNode
  onTryAnother: () => void
}

/** After asking for the recovery link: it can be sent again, or to another email. */
export function ResetLinkSent({ email, notice, onTryAnother }: ResetLinkSentProps) {
  const [availableAt, setAvailableAt] = useState(() => Date.now() + RESEND_WAIT_SECONDS * 1000)
  const [secondsLeft, setSecondsLeft] = useState(RESEND_WAIT_SECONDS)
  const [isSending, setIsSending] = useState(false)
  const [wasResent, setWasResent] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const isWaiting = secondsLeft > 0

  // Counts against the clock: browsers slow down the timers of a hidden tab.
  useEffect(() => {
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((availableAt - Date.now()) / 1000))
      setSecondsLeft(left)
      if (left === 0) clearInterval(timer)
    }, 1000)
    return () => clearInterval(timer)
  }, [availableAt])

  async function resend() {
    if (isWaiting) return
    setIsSending(true)
    setWasResent(false)
    setError(null)
    try {
      await requestPasswordReset(email)
      setWasResent(true)
      setSecondsLeft(RESEND_WAIT_SECONDS)
      setAvailableAt(Date.now() + RESEND_WAIT_SECONDS * 1000)
    } catch (cause) {
      setError(getErrorMessage(cause, texts.unexpected))
    } finally {
      setIsSending(false)
    }
  }

  return (
    <AuthResult
      icon={MailCheck}
      tone="success"
      title={texts.sentTitle}
      description={
        <>
          {texts.sentStart} <strong className="font-bold break-words text-fg">{email}</strong>
          {texts.sentEnd}
        </>
      }
    >
      <div className="flex flex-col gap-3">
        {error && <Alert>{error}</Alert>}
        {/* Always in the page, so screen readers announce the text when it appears. */}
        <p role="status" className="text-body-sm font-bold text-ink-success empty:hidden">
          {wasResent && texts.resent}
        </p>
        {/* Not `disabled` while it waits: the button would lose the focus. */}
        <Button
          variant="soft"
          onClick={resend}
          isLoading={isSending}
          aria-disabled={isWaiting || isSending || undefined}
          className="aria-disabled:opacity-60"
          fullWidth
        >
          {!isSending && <RotateCw aria-hidden size={18} strokeWidth={2.4} />}
          {isSending
            ? texts.resending
            : isWaiting
              ? `${texts.resendWait} ${secondsLeft} s`
              : texts.resend}
        </Button>
        <Button variant="secondary" onClick={onTryAnother} fullWidth>
          {texts.tryAnother}
        </Button>
      </div>
      {notice}
      <BackToLogin />
    </AuthResult>
  )
}
