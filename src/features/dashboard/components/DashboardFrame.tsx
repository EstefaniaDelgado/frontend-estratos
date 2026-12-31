import type { ReactNode } from 'react'
import { MAIN_CONTENT_ID } from '@/lib/routes'

type DashboardFrameProps = { sidebar: ReactNode; header: ReactNode; children: ReactNode }

/** Fixed sidebar and header: only the content scrolls. Also used by the loading state. */
export function DashboardFrame({ sidebar, header, children }: DashboardFrameProps) {
  return (
    <div className="flex h-dvh xl:gap-5 xl:p-4.5">
      <aside className="hidden w-58 shrink-0 flex-col gap-6 overflow-y-auto rounded-card glass px-3.5 py-6 xl:flex">
        {sidebar}
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="px-3 pt-3 pb-3 md:px-4.5 xl:p-0 xl:pb-3">{header}</div>
        {/* The side padding leaves room for the shadow of the cards. */}
        <main
          id={MAIN_CONTENT_ID}
          tabIndex={-1}
          className="flex-1 overflow-y-auto px-3 pt-1 pb-6 outline-none md:px-4.5 xl:-mx-4.5"
        >
          {children}
        </main>
      </div>
    </div>
  )
}
