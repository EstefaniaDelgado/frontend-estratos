import { Check, Circle, Shield } from 'lucide-react'
import { cn } from '@/lib/cn'
import { t } from '@/texts/es'
import { PASSWORD_RULES } from '../password-rules'

const texts = t.auth.strength

/** One bar per requirement of the policy, and which ones are missing. */
export function PasswordStrength({ password }: { password: string }) {
  const rules = PASSWORD_RULES.map(({ label, hint, test }) => ({
    label,
    hint,
    isMet: test(password),
  }))
  const metCount = rules.filter((rule) => rule.isMet).length
  const nextHint = rules.find((rule) => !rule.isMet)?.hint
  const [bar, ink] =
    metCount < 3 ? ['bg-warning', 'text-ink-warning'] : ['bg-success', 'text-ink-success']

  return (
    <div className="mb-5 flex flex-col gap-2.5">
      <div aria-hidden className="flex gap-1.5">
        {rules.map(({ label }, index) => (
          <span
            key={label}
            className={cn('h-1.5 flex-1 rounded-full', index < metCount ? bar : 'bg-line')}
          />
        ))}
      </div>
      <p className="flex items-start gap-2 text-body-sm text-muted" aria-live="polite">
        <Shield
          aria-hidden
          size={16}
          strokeWidth={1.9}
          className={cn('mt-0.5 shrink-0', metCount > 0 && ink)}
        />
        <span>
          <strong className={cn('font-bold', metCount > 0 && ink)}>
            {texts.label} {texts.levels[metCount]}.
          </strong>{' '}
          {nextHint}
        </span>
      </p>
      <ul className="grid gap-x-4 gap-y-1 text-body-sm md:grid-cols-2">
        {rules.map(({ label, isMet }) => {
          const Icon = isMet ? Check : Circle
          return (
            <li key={label} className={cn('flex items-center gap-2', !isMet && 'text-muted')}>
              <Icon
                aria-hidden
                size={14}
                strokeWidth={2.2}
                className={cn('shrink-0', isMet && 'text-ink-success')}
              />
              <span className="sr-only">{isMet ? texts.met : texts.pending}</span>
              {label}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
