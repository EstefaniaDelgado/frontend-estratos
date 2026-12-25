export type Tone =
  'water' | 'gas' | 'energy' | 'success' | 'warning' | 'danger' | 'accent' | 'neutral'

/** Tinted background with its ink. The pairs are measured: do not mix them. */
export const TONE_CLASSES: Record<Tone, string> = {
  water: 'bg-water-soft text-ink-water',
  gas: 'bg-gas-soft text-ink-gas',
  energy: 'bg-energy-soft text-ink-energy',
  success: 'bg-success-soft text-ink-success',
  warning: 'bg-warning-soft text-ink-warning',
  danger: 'bg-danger-soft text-ink-danger',
  accent: 'bg-accent-soft text-accent',
  neutral: 'bg-neutral-soft text-muted',
}
