import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('energy')

export default function EnergyPage() {
  return <SectionPlaceholder section="energy" />
}
