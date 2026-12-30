import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('alertRules')

export default function AlertRulesPage() {
  return <SectionPlaceholder section="alertRules" />
}
