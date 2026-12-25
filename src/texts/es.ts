import { landing } from './landing'

export const t = {
  landing,
  nav: {
    skipToContent: 'Saltar al contenido',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    menu: 'Menú',
    main: 'Principal',
  },
  login: {
    title: 'Inicio de sesión',
    soon: 'Esta pantalla estará disponible pronto.',
    backHome: 'Volver al inicio',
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
