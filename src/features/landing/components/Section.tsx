import type { ReactNode } from 'react'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { cn } from '@/lib/cn'

/** Page width and side margins of the landing page. */
export const CONTAINER = 'mx-auto w-full max-w-360 px-5 md:px-6 lg:px-8 xl:px-12 2xl:px-17'

type SectionProps = {
  id?: string
  className?: string
  children: ReactNode
}

export function Section({ id, className, children }: SectionProps) {
  return (
    // The top padding already separates it from the fixed header: the margin takes it off the jump.
    <section
      id={id}
      className={cn(CONTAINER, '-scroll-mt-10 pt-16 lg:-scroll-mt-18 lg:pt-24', className)}
    >
      {children}
    </section>
  )
}

type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  align?: 'center' | 'start'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start',
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-heading-section-sm text-balance md:text-heading-section">{title}</h2>
      <p className="max-w-150 text-subtitle text-muted">{description}</p>
    </div>
  )
}
