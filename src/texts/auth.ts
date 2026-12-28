export const auth = {
  backHome: 'Volver al inicio',
  panel: {
    eyebrow: 'IoT para un mundo más eficiente',
    title: 'Monitorea lo que importa, en',
    titleHighlight: 'tiempo real',
    description: 'Agua, gas y energía conectados en una sola plataforma.',
    image: 'Panel de Stratos junto a medidores conectados',
  },
  fields: {
    email: 'Correo electrónico',
    emailPlaceholder: 'tucorreo@empresa.com',
    password: 'Contraseña',
  },
  errors: {
    passwordRequired: 'Escribe tu contraseña',
    // Also covers a pending invitation without revealing if the email has an account.
    invalidCredentials:
      'El correo o la contraseña no coinciden. Si te invitaron y aún no tienes contraseña, créala desde el enlace del correo de invitación.',
    accountDisabled: 'Tu cuenta está desactivada. Contacta a tu administrador para reactivarla.',
    unexpected: 'No pudimos iniciar sesión. Vuelve a intentarlo en unos minutos.',
  },
  login: {
    metaTitle: 'Iniciar sesión',
    title: 'Bienvenido',
    description: 'Accede a tu plataforma de monitoreo',
    forgotPassword: '¿Olvidaste tu contraseña?',
    submit: 'Iniciar sesión',
    submitting: 'Iniciando sesión',
    noAccess: '¿Aún no tienes acceso?',
    noAccessHelp: 'Solicítalo al administrador de tu cuenta.',
  },
  forgotPassword: {
    title: 'Recupera tu contraseña',
    backToLogin: 'Volver a iniciar sesión',
  },
} as const
