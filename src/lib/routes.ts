export const ROUTES = {
  home: '/',
  login: '/login',
  forgotPassword: '/forgot-password',
  /** Opened from the emails of the API, with `?token=`. */
  acceptInvite: '/accept-invite',
  resetPassword: '/reset-password',
  // Everything private hangs from here: robots.txt blocks this prefix.
  dashboard: '/dashboard',
  water: '/dashboard/devices/water',
  gas: '/dashboard/devices/gas',
  energy: '/dashboard/devices/energy',
  alerts: '/dashboard/alerts',
  reports: '/dashboard/reports',
  users: '/dashboard/users',
  sites: '/dashboard/admin/sites',
  alertRules: '/dashboard/admin/alert-rules',
  ingestion: '/dashboard/admin/ingestion',
  auditLog: '/dashboard/admin/audit-log',
  account: '/dashboard/account',
  help: '/dashboard/help',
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
