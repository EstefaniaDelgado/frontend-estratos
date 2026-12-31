import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('sites')

export default function SitesPage() {
  return <SectionPlaceholder section="sites" />
}
