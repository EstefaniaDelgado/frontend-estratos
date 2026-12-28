import { DemoRequestDialog } from '@/features/landing/components/DemoRequestDialog'
import { SiteFooter } from '@/features/landing/components/SiteFooter'
import { SiteHeader } from '@/features/landing/components/SiteHeader'
import { MAIN_CONTENT_ID } from '@/lib/routes'

export default function MarketingLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <SiteHeader />
      <main id={MAIN_CONTENT_ID}>{children}</main>
      <SiteFooter />
      <DemoRequestDialog />
    </>
  )
}
