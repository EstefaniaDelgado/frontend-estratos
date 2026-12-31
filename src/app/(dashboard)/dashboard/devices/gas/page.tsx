import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('gas')

export default function GasPage() {
  return <SectionPlaceholder section="gas" />
}
