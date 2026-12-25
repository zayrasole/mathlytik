// Answer checking for Drive question banks.
// Multiple-choice items carry the key index (k). Constructed answers are compared
// with the official answer text after light normalisation only (spaces, unicode
// minus signs, a trailing full stop, letter case). Nothing is re-graded or altered.

export function normalizeAnswer(value) {
  return String(value ?? '')
    .normalize('NFKC')
    .replace(/[\u2212\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\.+$/, '')
    .toLowerCase()
}

export function answersMatch(user, expected) {
  const u = normalizeAnswer(user)
  const e = normalizeAnswer(expected)
  if (!u || !e) return false
  if (u === e) return true
  if (u.replace(/\s/g, '') === e.replace(/\s/g, '')) return true
  const num = s => (/^-?\d+(\.\d+)?$/.test(s.replace(/\s/g, '')) ? Number(s.replace(/\s/g, '')) : null)
  const nu = num(u)
  const ne = num(e)
  return nu !== null && ne !== null && Math.abs(nu - ne) < 1e-9
}

export function isChoice(item) {
  return Array.isArray(item?.choices) && item.choices.length > 0
}
