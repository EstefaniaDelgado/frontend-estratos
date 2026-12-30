import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('ingestion')

export default function IngestionPage() {
  return <SectionPlaceholder section="ingestion" />
}
