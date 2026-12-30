import { auth } from './auth'
import { landing } from './landing'

export const t = {
  auth,
  dashboard: {
    title: 'Vista general',
    signOut: 'Cerrar sesión',
  },
  landing,
  nav: {
    skipToContent: 'Saltar al contenido',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    menu: 'Menú',
    main: 'Principal',
  },
  validation: {
    emailRequired: 'Escribe tu correo',
    emailInvalid: 'Escribe un correo válido',
  },
  errors: {
    tooManyAttempts: 'Hiciste demasiados intentos. Espera un momento y vuelve a intentarlo.',
    connection: 'No pudimos conectar con Stratos',
    connectionHelp: 'El servicio no respondió. Vuelve a intentarlo.',
    retry: 'Reintentar',
  },
  comingSoon: 'Esta sección estará disponible pronto.',
  resources: {
    water: 'Agua',
    gas: 'Gas',
    energy: 'Energía',
  },
  meta: {
    title: 'Stratos · Monitoreo de agua, gas y energía',
    description: 'Agua, gas y energía conectados en una sola plataforma.',
  },
  theme: {
    label: 'Tema',
    light: 'Tema claro',
    dark: 'Tema oscuro',
  },
  brand: {
    name: 'Stratos',
  },
  password: {
    show: 'Mostrar contraseña',
    hide: 'Ocultar contraseña',
  },
  image: {
    pending: 'Imagen pendiente',
  },
  time: {
    now: 'hace un momento',
  },
} as const
