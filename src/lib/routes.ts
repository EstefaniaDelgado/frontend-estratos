export const ROUTES = {
  home: '/',
  login: '/login',
  forgotPassword: '/forgot-password',
  dashboard: '/dashboard',
} as const

/** Sections of the landing page. The values are the ids of the elements. */
export const LANDING_SECTIONS = {
  solutions: 'soluciones',
  about: 'nosotros',
  platform: 'plataforma',
  sectors: 'sectores',
  resources: 'recursos',
  demo: 'demostracion',
} as const

export function toSection(section: keyof typeof LANDING_SECTIONS) {
  return `${ROUTES.home}#${LANDING_SECTIONS[section]}`
}

/** Every page puts it on its <main>: it is the target of the skip link. */
export const MAIN_CONTENT_ID = 'contenido'
