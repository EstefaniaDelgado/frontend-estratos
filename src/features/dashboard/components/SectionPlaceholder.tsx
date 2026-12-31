import { LayoutDashboard } from 'lucide-react'
import type { Metadata } from 'next'
import { Card } from '@/components/ui/Card'
import { t } from '@/texts/es'
import { EmptyState } from './EmptyState'
import { PageHeading } from './PageHeading'

const { overview, sections, soon } = t.dashboard

type Section = keyof typeof sections

export function getSectionMetadata(section: Section): Metadata {
  return { title: `${sections[section]} · ${t.brand.name}` }
}

/** Section that is already in the menu but not built yet. Search for its uses to know which. */
export function SectionPlaceholder({ section }: { section: Section }) {
  return (
    <>
      <PageHeading
        title={sections[section]}
        {...(section === 'overview' && {
          eyebrow: overview.welcome,
          description: overview.description,
        })}
      />
      <Card>
        <EmptyState icon={LayoutDashboard} title={soon.title} description={t.comingSoon} />
      </Card>
    </>
  )
}
