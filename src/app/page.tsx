import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { t } from '@/texts/es'

// Placeholder until the landing page (sprint 2).
export default function HomePage() {
  return (
    <main className="p-6">
      <div className="flex items-center justify-between gap-6 rounded-card glass p-6">
        <div>
          <h1 className="text-heading-page">{t.home.title}</h1>
          <p className="mt-2 text-muted">{t.home.description}</p>
        </div>
        <ThemeToggle />
      </div>
    </main>
  )
}
