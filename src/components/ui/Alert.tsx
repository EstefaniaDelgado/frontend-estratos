import { CircleAlert } from 'lucide-react'
import type { ReactNode } from 'react'

/** Error of a whole form or view. Screen readers announce it as soon as it appears. */
export function Alert({ children }: { children: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex gap-2.5 rounded-control bg-danger-soft p-3 text-body-sm text-ink-danger"
    >
      <CircleAlert aria-hidden size={18} strokeWidth={1.9} className="mt-0.5 shrink-0" />
      <p>{children}</p>
    </div>
  )
}
