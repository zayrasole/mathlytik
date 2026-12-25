import { Link } from '../lib/router.jsx'
import { Breadcrumbs, StatusBadge } from '../components/ui.jsx'
import { t, chapterTitle } from '../i18n.js'

// Chapters are shown as train stations along the rail route, in order.
export default function TrackPage({ country, track }) {
  const L = t(track.lang || country.lang)
  const base = `/${country.slug}/${track.slug}`
  const numberOf = new Map(track.chapters.map((ch, i) => [ch.id, i + 1]))

  return (
    <section>
      <Breadcrumbs items={[
        { to: '/?home=1', label: L.home },
        { to: `/${country.slug}`, label: country.name },
        { label: `${track.name} ${track.code}` },
      ]} />
      <p className="eyebrow"><span aria-hidden="true">🚆</span> {L.expressLine} {track.code} · {track.board}</p>
      <h1>{track.name} <span className="code">{track.code}</span></h1>
      <p><StatusBadge status={track.status} L={L} /></p>
      {track.contentNote && <p className="muted">{track.contentNote}</p>}

      <h2 className="section-title">{L.chaptersTitle}</h2>
      {track.chapters.length === 0 ? (
        <div className="empty">{L.plannedNote}</div>
      ) : (
        <ol className="rail-line">
          {track.chapters.map((ch, i) => {
            const prev = track.chapters[i - 1]
            const newGroup = !prev || prev.group !== ch.group
            return (
              <li key={ch.id} className="rail-stop">
                {newGroup && track.chapters.some(c => c.group !== ch.group) && (
                  <p className="group-title rail-group">{ch.group}</p>
                )}
                <Link to={`${base}/${ch.slug}`} className="card station-stop">
                  <span className="rail-node" aria-hidden="true">{numberOf.get(ch.id)}</span>
                  <span className="station-text">
                    <span className="chapter-no">{L.station} {numberOf.get(ch.id)} · {ch.label}</span>
                    <span className="chapter-title">{chapterTitle(ch, L.lang)}</span>
                  </span>
                  <span className="chev" aria-hidden="true">›</span>
                </Link>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}
