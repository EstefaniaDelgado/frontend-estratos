import {
  getSectionMetadata,
  SectionPlaceholder,
} from '@/features/dashboard/components/SectionPlaceholder'

export const metadata = getSectionMetadata('auditLog')

export default function AuditLogPage() {
  return <SectionPlaceholder section="auditLog" />
}
