import { getImageProps, type StaticImageData } from 'next/image'

/** Same value as --breakpoint-md. */
const DESKTOP_QUERY = '(min-width: 768px)'

/** The photos show the dashboard, and its small text looks blurry with the default 75. */
const QUALITY = 90

type Photo = { mobile: StaticImageData; desktop: StaticImageData }

type PictureProps = {
  alt: string
  /** Space that the photo takes on the screen, as in the `sizes` of an image. */
  mobileSizes: string
  desktopSizes: string
  /** Only for the photo that is seen when the page opens. */
  isMain?: boolean
  className?: string
}

type ThemedPictureProps = PictureProps & { light: Photo; dark: Photo }

/** One photo per theme and shape: one for phones and another from 768px. */
export function ThemedPicture({ light, dark, ...props }: ThemedPictureProps) {
  return (
    <>
      <div className="theme-light-only size-full">
        <Picture {...light} {...props} />
      </div>
      <div className="theme-dark-only size-full">
        <Picture {...dark} {...props} />
      </div>
    </>
  )
}

function Picture({
  mobile,
  desktop,
  alt,
  mobileSizes,
  desktopSizes,
  isMain,
  className,
}: Photo & PictureProps) {
  // Lazy, because the browser does not download the lazy images of the hidden theme.
  const common = {
    alt,
    loading: 'lazy',
    fetchPriority: isMain ? 'high' : undefined,
    quality: QUALITY,
  } as const
  const { props: source } = getImageProps({ ...common, src: desktop, sizes: desktopSizes })
  const { props: image } = getImageProps({ ...common, src: mobile, sizes: mobileSizes })

  return (
    <picture>
      <source
        media={DESKTOP_QUERY}
        srcSet={source.srcSet}
        sizes={source.sizes}
        width={source.width}
        height={source.height}
      />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- it comes in the props */}
      <img {...image} className={className} />
    </picture>
  )
}
