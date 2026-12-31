import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('overview')

export default function OverviewPage() {
  return <SectionPlaceholder section="overview" />
}
