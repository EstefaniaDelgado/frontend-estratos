import Link from 'next/link'
import { Logo } from '@/components/layout/Logo'
import { toSection } from '@/lib/routes'
import { t } from '@/texts/es'

const { footer, links } = t.landing

const COLUMNS = [
  {
    title: footer.solutions,
    items: [
      { label: footer.water, href: toSection('solutions') },
      { label: footer.gas, href: toSection('solutions') },
      { label: footer.energy, href: toSection('solutions') },
    ],
  },
  {
    title: footer.sectors,
    items: [
      { label: footer.residential, href: toSection('sectors') },
      { label: footer.companies, href: toSection('sectors') },
      { label: footer.industry, href: toSection('sectors') },
    ],
  },
  {
    title: footer.company,
    items: [
      { label: links.about, href: toSection('about') },
      { label: links.resources, href: toSection('resources') },
      { label: footer.contact, href: toSection('demo') },
    ],
  },
] as const

export function SiteFooter() {
  return (
    <footer className="mx-3 mt-10 mb-5 flex flex-col gap-7 rounded-card glass px-5 pt-9 pb-6 md:mx-6 md:px-11">
      <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-full flex flex-col gap-3.5 lg:col-span-1">
          <Logo />
          <p className="max-w-75 text-body-sm text-muted">{footer.description}</p>
        </div>
        {COLUMNS.map(({ title, items }) => (
          <div key={title} className="flex flex-col gap-1">
            <h2 className="text-body-sm font-extrabold">{title}</h2>
            <ul className="text-body-sm text-muted">
              {items.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center rounded-tag transition-colors hover:text-accent md:min-h-8"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-line pt-4.5 text-label font-normal text-muted">
        <p>{footer.copyright}</p>
        {/* Plain text until the legal pages exist, to avoid broken links. */}
        <p className="flex gap-6">
          <span>{footer.privacy}</span>
          <span>{footer.terms}</span>
        </p>
      </div>
    </footer>
  )
}
