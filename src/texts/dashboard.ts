export const dashboard = {
  loading: 'Cargando la plataforma',
  sections: {
    overview: 'Vista general',
    devices: 'Dispositivos',
    water: 'Agua',
    gas: 'Gas',
    energy: 'Energía',
    alerts: 'Alertas',
    reports: 'Reportes',
    users: 'Usuarios',
    admin: 'Administración',
    sites: 'Sitios',
    alertRules: 'Reglas y umbrales de alertas',
    ingestion: 'Estado de la ingesta',
    auditLog: 'Bitácora',
    account: 'Mi cuenta',
    help: 'Ayuda',
  },
  overview: {
    welcome: 'Bienvenido de nuevo',
    description: 'Tu operación, conectada en un solo lugar.',
  },
  soon: {
    title: 'Aún no hay nada que mostrar',
  },
  noAccess: {
    title: 'No tienes acceso a esta sección',
    description: 'Solo la ven los administradores.',
    back: 'Ir a la vista general',
  },
  site: {
    label: 'Sitio',
    all: 'Todos los sitios',
  },
  notifications: {
    title: 'Notificaciones',
    empty: 'Aún no tienes notificaciones.',
  },
  roles: {
    ADMIN: 'Administrador',
    CLIENT: 'Cliente',
  },
  signOut: 'Cerrar sesión',
  signingOut: 'Cerrando sesión',
  signOutFailed: 'No pudimos cerrar tu sesión. Vuelve a intentarlo.',
} as const
