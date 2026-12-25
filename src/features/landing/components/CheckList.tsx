import { Check } from 'lucide-react'

export function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-2.75 text-body-sm">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Check
            aria-hidden
            size={18}
            strokeWidth={2.4}
            className="mt-px shrink-0 text-ink-success"
          />
          {item}
        </li>
      ))}
    </ul>
  )
}
