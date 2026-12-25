import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'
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
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // The theme attribute is set before hydration, so it never matches the server HTML.
    <html lang="es" className={figtree.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
