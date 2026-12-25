export const THEMES = ['light', 'dark'] as const
export type Theme = (typeof THEMES)[number]

export const THEME_ATTRIBUTE = 'data-theme'
export const THEME_STORAGE_KEY = 'stratos-theme'
