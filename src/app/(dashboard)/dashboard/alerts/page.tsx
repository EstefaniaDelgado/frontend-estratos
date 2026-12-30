import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('alerts')

export default function AlertsPage() {
  return <SectionPlaceholder section="alerts" />
}
