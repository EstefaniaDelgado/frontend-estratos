export type Theme = 'light' | 'dark'

export type SolarTheme = {
  theme: Theme
  /** Next sunrise or sunset, in milliseconds. */
  until: number
}

/**
 * Light between sunrise and sunset, dark the rest of the day.
 *
 * It also runs inside an inline script before the first paint (`THEME_SCRIPT`), where it
 * cannot import anything. That is why it repeats the formulas of SunCalc instead of using the
 * library, and why everything it needs is inside. The tests compare it with SunCalc.
 */
export function getSolarTheme(now: number, latitude: number, longitude: number): SolarTheme {
  const { PI, sin, cos, asin, acos, round } = Math
  const DAY = 86_400_000
  const RAD = PI / 180
  // Days between the Unix epoch and J2000, the reference date of the formulas.
  const EPOCH_TO_J2000 = 10_957.5
  const west = -longitude * RAD
  const north = latitude * RAD

  const changes: { theme: Theme; at: number }[] = []

  for (let offset = -1; offset <= 2; offset++) {
    const day = round(now / DAY - EPOCH_TO_J2000 + offset - west / (2 * PI))
    const toTransit = (angle: number) => 0.0009 + (angle + west) / (2 * PI) + day
    const anomaly = RAD * (357.5291 + 0.98560028 * toTransit(0))
    const center =
      RAD * (1.9148 * sin(anomaly) + 0.02 * sin(2 * anomaly) + 0.0003 * sin(3 * anomaly))
    const eclipticLongitude = anomaly + center + RAD * 102.9372 + PI
    const declination = asin(sin(RAD * 23.4397) * sin(eclipticLongitude))
    const correction = 0.0053 * sin(anomaly) - 0.0069 * sin(2 * eclipticLongitude)
    // -0.833°: the upper edge of the sun touches the horizon.
    const halfDay = acos(
      (sin(RAD * -0.833) - sin(north) * sin(declination)) / (cos(north) * cos(declination)),
    )
    // Near the poles there are days without sunrise or sunset.
    if (Number.isNaN(halfDay)) continue

    const toTime = (transit: number) => (transit + correction + EPOCH_TO_J2000) * DAY
    changes.push({ theme: 'light', at: toTime(toTransit(-halfDay)) })
    changes.push({ theme: 'dark', at: toTime(toTransit(halfDay)) })
  }

  const next = changes.find((change) => change.at > now)
  if (!next) return { theme: 'light', until: now + DAY }
  return { theme: next.theme === 'light' ? 'dark' : 'light', until: next.at }
}
