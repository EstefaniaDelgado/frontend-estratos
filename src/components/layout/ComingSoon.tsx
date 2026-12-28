import { ButtonLink } from '@/components/ui/ButtonLink'
import { t } from '@/texts/es'

type ComingSoonProps = {
  title: string
  linkHref: string
  linkLabel: string
}

/** Content of the routes that are already linked but not built yet. */
export function ComingSoon({ title, linkHref, linkLabel }: ComingSoonProps) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <h1 className="text-heading-section-sm md:text-heading-page">{title}</h1>
      <p className="text-muted">{t.comingSoon}</p>
      <ButtonLink href={linkHref} variant="secondary">
        {linkLabel}
      </ButtonLink>
    </div>
  )
}
