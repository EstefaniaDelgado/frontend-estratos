/** Joins class names, skipping empty ones. It does not resolve conflicts between utilities. */
export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
