import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('water')

export default function WaterPage() {
  return <SectionPlaceholder section="water" />
}
