import type { Metadata } from 'next'
import { t } from '@/texts/es'
import './globals.css'

export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
