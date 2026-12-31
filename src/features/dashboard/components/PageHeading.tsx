type PageHeadingProps = { title: string; eyebrow?: string; description?: string }

export function PageHeading({ title, eyebrow, description }: PageHeadingProps) {
  return (
    <div className="mb-5">
      {eyebrow && <p className="text-label text-muted">{eyebrow}</p>}
      <h1 className="text-heading-section-sm md:text-heading-page">{title}</h1>
      {description && <p className="text-body text-muted">{description}</p>}
    </div>
  )
}
