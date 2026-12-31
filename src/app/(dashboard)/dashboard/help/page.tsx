import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('help')

export default function HelpPage() {
  return <SectionPlaceholder section="help" />
}
