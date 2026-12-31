import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('reports')

export default function ReportsPage() {
  return <SectionPlaceholder section="reports" />
}
