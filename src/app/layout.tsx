import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'
import { SkipLink } from '@/components/layout/SkipLink'
import { ThemeSync } from '@/components/layout/ThemeSync'
import { SITE_URL } from '@/lib/site'
import { THEME_SCRIPT } from '@/lib/theme'
import { t } from '@/texts/es'
import './globals.css'

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: t.meta.title,
  description: t.meta.description,
  openGraph: {
    title: t.meta.title,
    description: t.meta.description,
    siteName: t.brand.name,
    locale: 'es_MX',
    type: 'website',
  },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // The theme attribute is set before hydration, so it never matches the server HTML.
    <html
      lang="es-MX"
      className={figtree.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <ThemeSync />
        <SkipLink />
        {children}
      </body>
    </html>
  )
}
