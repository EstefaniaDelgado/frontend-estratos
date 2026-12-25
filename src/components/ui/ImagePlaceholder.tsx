import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/cn'
import { t } from '@/texts/es'

type ImagePlaceholderProps = {
  /** What the final image will show. */
  label: string
  /** Size and shape of the final image, so the layout does not change when it arrives. */
  className?: string
}

/**
 * Reserves the space of an image we do not have yet. Search for its uses to know what is
 * missing, and replace each one with next/image keeping the same classes.
 */
export function ImagePlaceholder({ label, className }: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-1.5 overflow-hidden border border-dashed border-input bg-accent-soft p-3 text-center text-muted',
        className,
      )}
    >
      <ImageIcon aria-hidden size={24} strokeWidth={1.9} className="shrink-0" />
      <p className="text-label">{t.image.pending}</p>
      <p className="text-caption">{label}</p>
    </div>
  )
}
