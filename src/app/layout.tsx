import type { Metadata } from 'next'
import { Figtree } from 'next/font/google'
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
    <html lang="es" className={figtree.variable}>
      <body>{children}</body>
    </html>
  )
}
