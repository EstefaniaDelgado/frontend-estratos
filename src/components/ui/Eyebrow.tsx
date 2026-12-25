import type { ReactNode } from 'react'

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-eyebrow text-muted uppercase">
      <span aria-hidden className="h-0.75 w-8 shrink-0 rounded-full bg-brand-green" />
      {children}
    </p>
  )
}
