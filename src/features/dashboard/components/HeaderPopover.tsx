'use client'

import { type MouseEvent, type ReactNode, useId, useRef } from 'react'
import { cn } from '@/lib/cn'

type HeaderPopoverProps = {
  /** Read by screen readers, on the button and on the panel. */
  label: string
  trigger: ReactNode
  triggerClass: string
  /** Its links and buttons close the panel. */
  children: ReactNode
}

/**
 * Button of the header with a panel. The native popover handles Escape, the click outside and
 * closing the other one. The panel can use a fixed position because the header never moves.
 */
export function HeaderPopover({ label, trigger, triggerClass, children }: HeaderPopoverProps) {
  const id = useId()
  const panelRef = useRef<HTMLDivElement>(null)

  function closeOnAction(event: MouseEvent) {
    if ((event.target as Element).closest('a, button')) panelRef.current?.hidePopover()
  }

  return (
    <>
      <button
        type="button"
        popoverTarget={id}
        className={cn(
          'flex shrink-0 cursor-pointer items-center justify-center rounded-control border border-line bg-solid transition-colors hover:bg-accent-soft active:bg-accent-soft-hover',
          triggerClass,
        )}
      >
        <span className="sr-only">{label}</span>
        {trigger}
      </button>
      <div
        ref={panelRef}
        id={id}
        popover="auto"
        onClick={closeOnAction}
        role="group"
        aria-label={label}
        className="fixed inset-auto top-17 right-3 m-0 w-72 max-w-[calc(100vw-1.5rem)] rounded-card border border-line bg-solid p-2 text-fg shadow-float md:right-4.5 xl:top-19"
      >
        {children}
      </div>
    </>
  )
}
