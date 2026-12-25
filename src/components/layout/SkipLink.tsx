import { MAIN_CONTENT_ID } from '@/lib/routes'
import { t } from '@/texts/es'

/** First stop of the keyboard: jumps over the header. Only visible with focus. */
export function SkipLink() {
  return (
    <a
      href={`#${MAIN_CONTENT_ID}`}
      className="sr-only rounded-control bg-solid text-label text-accent shadow-card focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:px-4 focus:py-3"
    >
      {t.nav.skipToContent}
    </a>
  )
}
