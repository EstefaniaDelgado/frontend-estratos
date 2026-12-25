import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'
import { SkipLink } from '@/components/layout/SkipLink'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { t } from '@/texts/es'
import './globals.css'

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
})

export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
  openGraph: {
    title: t.meta.title,
    description: t.meta.description,
    siteName: t.brand.name,
    locale: 'es_CO',
    type: 'website',
  },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // The theme attribute is set before hydration, so it never matches the server HTML.
    <html
      lang="es"
      className={figtree.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider>
          <SkipLink />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
