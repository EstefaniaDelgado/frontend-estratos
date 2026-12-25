import { Activity, Bell, FileText } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { IconTile } from '@/components/ui/IconTile'
import { cn } from '@/lib/cn'
import { t } from '@/texts/es'
import { CONTAINER } from './Section'

const { readings, alerts, reports } = t.landing.benefits

const BENEFITS = [
  { ...readings, icon: Activity, tone: 'water' },
  { ...alerts, icon: Bell, tone: 'success' },
  { ...reports, icon: FileText, tone: 'energy' },
] as const

export function Benefits() {
  return (
    <ul className={cn(CONTAINER, 'grid gap-5 pt-6 lg:grid-cols-3')}>
      {BENEFITS.map(({ title, description, icon, tone }) => (
        <li key={title} className="flex">
          <Card className="flex w-full items-center gap-4.5 p-6">
            <IconTile icon={icon} tone={tone} size="lg" />
            <div className="flex flex-col gap-1">
              <h2 className="text-heading-card">{title}</h2>
              <p className="text-body-sm text-muted">{description}</p>
            </div>
          </Card>
        </li>
      ))}
    </ul>
  )
}
