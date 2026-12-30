import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('account')

export default function AccountPage() {
  return <SectionPlaceholder section="account" />
}
