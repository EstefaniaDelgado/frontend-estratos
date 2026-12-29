import { getImageProps, type StaticImageData } from 'next/image'

/** From --breakpoint-md, and above --breakpoint-lg: an iPad on its side is still a tablet. */
const FROM_TABLET = '(min-width: 768px)'
const FROM_LAPTOP = '(min-width: 1025px)'

/** The photos show the dashboard, and its small text looks blurry with the default 75. */
const QUALITY = 90

type Photo = {
  mobile: StaticImageData
  /** From 768 to 1024px. Without it, the desktop one is used. */
  tablet?: StaticImageData
  desktop: StaticImageData
}

type PictureProps = {
  alt: string
  /** Space that the photo takes on the screen, as in the `sizes` of an image. */
  mobileSizes: string
  tabletSizes?: string
  desktopSizes: string
  /** Only for the photo that is seen when the page opens. */
  isMain?: boolean
  className?: string
}

type ThemedPictureProps = PictureProps & { light: Photo; dark: Photo }

/** One photo per theme and shape: phones, tablets (optional) and bigger screens. */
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
  tablet,
  desktop,
  alt,
  mobileSizes,
  tabletSizes,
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
  // The browser takes the first source that matches, so the biggest screen goes first.
  const sources = [
    { media: tablet ? FROM_LAPTOP : FROM_TABLET, src: desktop, sizes: desktopSizes },
    ...(tablet ? [{ media: FROM_TABLET, src: tablet, sizes: tabletSizes }] : []),
  ].map(({ media, ...photo }) => ({ media, ...getImageProps({ ...common, ...photo }).props }))
  const { props: image } = getImageProps({ ...common, src: mobile, sizes: mobileSizes })

  return (
    <picture>
      {sources.map(({ media, srcSet, sizes, width, height }) => (
        <source
          key={media}
          media={media}
          srcSet={srcSet}
          sizes={sizes}
          width={width}
          height={height}
        />
      ))}
      {/* eslint-disable-next-line jsx-a11y/alt-text -- it comes in the props */}
      <img {...image} className={className} />
    </picture>
  )
}
