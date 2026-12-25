import { Link } from '../lib/router.jsx'
import { Breadcrumbs } from '../components/ui.jsx'
import { CastSlot, MediaSlots } from '../components/Slots.jsx'
import { t, chapterTitle } from '../i18n.js'

export function chapterCrumbs(country, track, chapter, L, extra) {
  const base = `/${country.slug}/${track.slug}`
  const n = track.chapters.findIndex(c => c.id === chapter.id) + 1
  const items = [
    { to: '/', label: L.home },
    { to: `/${country.slug}`, label: country.name },
    { to: base, label: `${track.name} ${track.code}` },
    { to: `${base}/${chapter.slug}`, label: `${L.station} ${n} · ${chapterTitle(chapter, L.lang)}` },
  ]
  if (extra) items.push({ label: extra })
  return items
}

export function chapterLang(country, track) {
  return t(track.lang || country.lang)
}

export function stationNumber(track, chapter) {
  return track.chapters.findIndex(c => c.id === chapter.id) + 1
}

// A chapter is a train station; its three carriages are Nota, Latih Tubi and Boss.
export default function ChapterPage({ country, track, chapter }) {
  const L = chapterLang(country, track)
  const base = `/${country.slug}/${track.slug}/${chapter.slug}`
  const n = stationNumber(track, chapter)
  const carriages = [
    { slug: 'nota', icon: '📘', title: L.nota, desc: L.notaDesc },
    { slug: 'latih-tubi', icon: '🃏', title: L.latih, desc: L.latihDesc },
    { slug: 'boss', icon: '⚔️', title: L.boss, desc: L.bossDesc },
  ]
  return (
    <section>
      <Breadcrumbs items={chapterCrumbs(country, track, chapter, L)} />
      <p className="eyebrow"><span aria-hidden="true">🚉</span> {L.station} {n} · {chapter.group} · {chapter.label}</p>
      <h1>{chapterTitle(chapter, L.lang)}</h1>
      <h2 className="section-title">{L.chapterHub}</h2>
      <p className="lead">{L.chooseStation}</p>
      <ul className="grid station-grid">
        {carriages.map(s => (
          <li key={s.slug}>
            <Link to={`${base}/${s.slug}`} className={`card station-card station-${s.slug}`}>
              <span className="station-icon" aria-hidden="true">{s.icon}</span>
              <span className="card-title">{s.title}</span>
              <span className="muted">{s.desc}</span>
              <span className="station-open">{L.open} ›</span>
            </Link>
          </li>
        ))}
      </ul>
      <CastSlot L={L} />
      <MediaSlots L={L} />
    </section>
  )
}
