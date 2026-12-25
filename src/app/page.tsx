import { t } from '@/texts/es'

// Placeholder until the landing page (sprint 2).
export default function HomePage() {
  return (
    <main className="p-6">
      <div className="rounded-card glass p-6">
        <h1 className="text-heading-page">{t.home.title}</h1>
        <p className="mt-2 text-muted">{t.home.description}</p>
      </div>
    </main>
  )
}
