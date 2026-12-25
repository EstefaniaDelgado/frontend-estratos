import type { ReactNode } from 'react'
import { Logo } from '@/components/layout/Logo'

type AuthHeadingProps = {
  title: string
  description: string
  /** Between the logo and the title. */
  icon?: ReactNode
}

export function AuthHeading({ title, description, icon }: AuthHeadingProps) {
  return (
    <div className="mb-6 flex flex-col items-center gap-4.5 text-center">
      <Logo size="lg" />
      {icon}
      <div className="flex flex-col gap-2">
        <h1 className="text-heading-section-sm md:text-heading-page">{title}</h1>
        <p className="text-subtitle text-muted">{description}</p>
      </div>
    </div>
  )
}
