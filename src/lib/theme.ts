import { getSolarTheme, type Theme } from './solar-theme'

export type { Theme }

export const THEME_ATTRIBUTE = 'data-theme'
export const THEME_STORAGE_KEY = 'stratos-theme'

/**
 * Mexico City. The API will replace it with the first site of the user or, if there is none, with
 * the reference location set by the administrator.
 */
export const REFERENCE_LOCATION = { latitude: 19.4326, longitude: -99.1332 } as const

/** What the person chose with the switch. It lasts until the next sunrise or sunset. */
type ManualTheme = { theme: Theme; until: number }

function getAutomaticTheme() {
  return getSolarTheme(Date.now(), REFERENCE_LOCATION.latitude, REFERENCE_LOCATION.longitude)
}

// Private browsing modes can block the storage: then only the automatic theme works.
function readManualTheme(): ManualTheme | null {
  try {
    const manual: ManualTheme | null = JSON.parse(
      sessionStorage.getItem(THEME_STORAGE_KEY) ?? 'null',
    )
    return manual && manual.until > Date.now() ? manual : null
  } catch {
    return null
  }
}

function paint(theme: Theme) {
  const root = document.documentElement
  if (root.getAttribute(THEME_ATTRIBUTE) === theme) return

  // Without this, each element would fade at its own speed.
  const style = document.createElement('style')
  style.textContent = '*,*::before,*::after{transition:none!important}'
  document.head.append(style)
  root.setAttribute(THEME_ATTRIBUTE, theme)
  void getComputedStyle(root).color
  setTimeout(() => style.remove(), 1)
}

/** Paints the theme for this moment and returns when it has to be checked again. */
export function refreshTheme() {
  const automatic = getAutomaticTheme()
  paint((readManualTheme() ?? automatic).theme)
  return automatic.until
}

export function chooseTheme(theme: Theme) {
  try {
    const manual: ManualTheme = { theme, until: getAutomaticTheme().until }
    sessionStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(manual))
  } catch {
    // The choice still applies to this page, but it is lost on reload.
  }
  paint(theme)
}

/** Runs before the first paint, so there is no flash of the other theme. */
export const THEME_SCRIPT = `(function(){
var solar=${getSolarTheme.toString()};
var theme=solar(Date.now(),${REFERENCE_LOCATION.latitude},${REFERENCE_LOCATION.longitude}).theme;
try{var manual=JSON.parse(sessionStorage.getItem('${THEME_STORAGE_KEY}'));
if(manual&&manual.until>Date.now())theme=manual.theme}catch(e){}
document.documentElement.setAttribute('${THEME_ATTRIBUTE}',theme)})()`
