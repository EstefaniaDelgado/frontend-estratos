import type { ReactNode } from 'react'
import { Card } from '@/components/ui/Card'
import { AuthHeader } from '@/features/auth/components/AuthHeader'
import { ProductPanel } from '@/features/auth/components/ProductPanel'
import { MAIN_CONTENT_ID } from '@/lib/routes'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-360 flex-col">
      <AuthHeader />
      <div className="flex flex-1 gap-6 px-3 pb-6 md:px-6">
        <ProductPanel />
        <main
          id={MAIN_CONTENT_ID}
          className="mx-auto flex w-full max-w-145 items-center lg:w-115 lg:shrink-0 xl:w-145"
        >
          <Card className="w-full px-5 py-9 md:px-12 md:py-14 xl:px-16">{children}</Card>
        </main>
      </div>
    </div>
  )
}
