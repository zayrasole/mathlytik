// Local card collection (browser only, no server / database writes).
// practice: Station Math Card, unlocked by completing a Latih Tubi level.
// boss: Station Boss Card, unlocked by winning the Boss Card Battle.
const KEY = 'mathlytik.cards.v1'
const EVENT = 'mathlytik:cards'

function readAll() {
  try {
    const raw = window.localStorage.getItem(KEY)
    const data = raw ? JSON.parse(raw) : {}
    return data && typeof data === 'object' ? data : {}
  } catch {
    return {}
  }
}

export function getStationCards(stationId) {
  const all = readAll()
  return all[stationId] || {}
}

export function unlockCard(stationId, kind, detail = {}) {
  const all = readAll()
  const prev = all[stationId] || {}
  if (prev[kind]) return prev
  const next = { ...prev, [kind]: { at: new Date().toISOString(), ...detail } }
  all[stationId] = next
  try {
    window.localStorage.setItem(KEY, JSON.stringify(all))
    window.dispatchEvent(new Event(EVENT))
  } catch {
    // Storage may be unavailable (private mode); the card still shows for this session.
  }
  return next
}

export function subscribeCards(listener) {
  window.addEventListener(EVENT, listener)
  window.addEventListener('storage', listener)
  return () => {
    window.removeEventListener(EVENT, listener)
    window.removeEventListener('storage', listener)
  }
}
