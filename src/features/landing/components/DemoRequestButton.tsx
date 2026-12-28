'use client'

import type { ComponentProps } from 'react'
import { Button } from '@/components/ui/Button'
import { t } from '@/texts/es'
import { openDemoRequest } from './demo-request-dialog'

/** Opens the only form of the page. The children go after the label (for example, an arrow). */
export function DemoRequestButton({ onClick, children, ...props }: ComponentProps<typeof Button>) {
  return (
    <Button
      aria-haspopup="dialog"
      onClick={(event) => {
        onClick?.(event)
        openDemoRequest()
      }}
      {...props}
    >
      {t.landing.actions.requestDemo}
      {children}
    </Button>
  )
}
