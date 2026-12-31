'use client'

import type { LucideIcon } from 'lucide-react'
import { type ReactNode, useEffect, useRef } from 'react'
import { Logo } from '@/components/layout/Logo'
import { IconTile } from '@/components/ui/IconTile'
import type { Tone } from '@/components/ui/tones'

type AuthResultProps = {
  icon: LucideIcon
  tone: Tone
  title: string
  description: ReactNode
  /** What the person can do next. */
  children: ReactNode
}

/** Replaces a form when it ends, or when it cannot be shown. */
export function AuthResult({ icon, tone, title, description, children }: AuthResultProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  // The control that had the focus is gone: moving it here also announces the result.
  useEffect(() => headingRef.current?.focus(), [])

  return (
    <div className="flex flex-col items-center gap-4.5 text-center">
      <Logo size="lg" />
      <IconTile icon={icon} tone={tone} size="lg" />
      <div className="mb-2 flex flex-col gap-2">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-heading-section-sm outline-none md:text-heading-page"
        >
          {title}
        </h1>
        <p className="text-subtitle text-muted">{description}</p>
      </div>
      <div className="flex w-full flex-col">{children}</div>
    </div>
  )
}
