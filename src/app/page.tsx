import { t } from '@/texts/es'

// Placeholder until the landing page (sprint 2).
export default function HomePage() {
  return (
    <main className="p-6">
      <h1 className="text-4xl font-extrabold">{t.home.title}</h1>
      <p className="mt-2">{t.home.description}</p>
    </main>
  )
}
