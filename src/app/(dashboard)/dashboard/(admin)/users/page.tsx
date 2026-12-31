import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('users')

export default function UsersPage() {
  return <SectionPlaceholder section="users" />
}
