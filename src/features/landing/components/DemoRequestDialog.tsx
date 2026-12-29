'use client'

import { CircleCheck, X } from 'lucide-react'
import { type MouseEvent, useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { IconButton } from '@/components/ui/IconButton'
import { IconTile } from '@/components/ui/IconTile'
import { t } from '@/texts/es'
import { DEMO_REQUEST_DIALOG_ID } from './demo-request-dialog'
import { DemoRequestForm } from './DemoRequestForm'

const texts = t.landing.demoRequest
const TITLE_ID = `${DEMO_REQUEST_DIALOG_ID}-titulo`

/** The form keeps what was written if it is closed by mistake, and starts empty after sending. */
export function DemoRequestDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isSent, setIsSent] = useState(false)
  const pressedBackdrop = useRef(false)
  const close = () => dialogRef.current?.close()

  // The content covers the whole dialog, so an event on the dialog itself is on the backdrop.
  const isBackdrop = (event: MouseEvent) => event.target === event.currentTarget

  return (
    <dialog
      ref={dialogRef}
      id={DEMO_REQUEST_DIALOG_ID}
      aria-labelledby={TITLE_ID}
      onClose={() => setIsSent(false)}
      // Selecting text and releasing outside must not close it: the press has to start there too.
      onMouseDown={(event) => {
        pressedBackdrop.current = isBackdrop(event)
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && isBackdrop(event)) close()
      }}
      className="m-auto w-full max-w-145 rounded-card bg-solid text-fg shadow-float backdrop:bg-[rgb(12_11_36/0.55)] max-md:max-w-[calc(100vw-1.5rem)]"
    >
      <div className="flex flex-col p-5 md:p-8">
        {/* Relative keeps it above the title, which shares its row and would take the clicks. */}
        <IconButton
          icon={X}
          label={texts.close}
          onClick={close}
          className="relative -mb-11 self-end"
        />
        {isSent ? (
          <DemoRequestSent onClose={close} />
        ) : (
          <>
            <div className="mb-6 flex flex-col gap-2 pr-14">
              <h2 id={TITLE_ID} className="text-heading-feature">
                {texts.title}
              </h2>
              <p className="text-muted">{texts.description}</p>
            </div>
            <DemoRequestForm onSent={() => setIsSent(true)} />
          </>
        )}
      </div>
    </dialog>
  )
}

function DemoRequestSent({ onClose }: { onClose: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  // The button that had the focus is gone: moving it here also announces the result.
  useEffect(() => headingRef.current?.focus(), [])

  return (
    <div className="flex flex-col items-center gap-4 pt-6 text-center">
      <IconTile icon={CircleCheck} tone="success" size="lg" />
      <div className="flex flex-col gap-2">
        <h2
          ref={headingRef}
          id={TITLE_ID}
          tabIndex={-1}
          className="text-heading-feature outline-none"
        >
          {texts.sentTitle}
        </h2>
        <p className="text-muted">{texts.sentDescription}</p>
      </div>
      <Button variant="soft" onClick={onClose}>
        {texts.close}
      </Button>
    </div>
  )
}
