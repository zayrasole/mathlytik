import { getCountry, getTrack } from '../data/curriculum.js'

// Remembers the student's last country + express line so a returning visit
// can land directly on their station map. Browser only; no server writes.
export const LAST_ROUTE_KEY = 'mathlytik_last_route'

export function saveLastRoute(countrySlug, trackSlug) {
  if (!countrySlug || !trackSlug) return
  try {
    window.localStorage.setItem(LAST_ROUTE_KEY, JSON.stringify({ country: countrySlug, track: trackSlug }))
  } catch {
    // Private mode or blocked storage: the student can still pick a route manually.
  }
}

export function readLastRoute() {
  try {
    const raw = window.localStorage.getItem(LAST_ROUTE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    const country = getCountry(data?.country)
    const track = country ? getTrack(country, data?.track) : null
    if (!country || !track) return null
    return { country, track, path: `/${country.slug}/${track.slug}` }
  } catch {
    return null
  }
}

export function routePillLabel(country, track) {
  if (!country) return ''
  if (!track) return country.code
  const exam = track.code === '1449' || track.code === '3472'
    ? 'SPM'
    : (track.code === '0606' || track.code === '0580' ? 'IGCSE' : track.name)
  return `${country.code} · ${exam} · ${track.code}`
}
