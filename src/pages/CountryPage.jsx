import { Link } from '../lib/router.jsx'
import { getTracks } from '../data/curriculum.js'
import { Breadcrumbs, StatusBadge } from '../components/ui.jsx'
import { t } from '../i18n.js'

export default function CountryPage({ country }) {
  const L = t(country.lang)
  const tracks = getTracks(country)
  return (
    <section>
      <Breadcrumbs items={[{ to: '/?home=1', label: L.home }, { label: country.name }]} />
      <p className="eyebrow">{L.railNetwork}</p>
      <h1><span aria-hidden="true">{country.flag}</span> {country.name}</h1>
      <p className="lead">{L.tracksSub}</p>
      <h2 className="section-title">{L.tracksTitle}</h2>
      {tracks.length === 0 ? (
        <div className="empty">{L.noTracks}</div>
      ) : (
        <ul className="grid track-grid">
          {tracks.map(tr => (
            <li key={tr.slug}>
              <Link to={`/${country.slug}/${tr.slug}`} className="card track-card">
                <span className="track-code"><span aria-hidden="true">🚆</span> {L.expressLine} {tr.code}</span>
                <span className="card-title">{tr.name}</span>
                <span className="muted">{tr.board}</span>
                <span className="card-meta">
                  <StatusBadge status={tr.status} L={L} />
                  {tr.chapters.length > 0 && (
                    <span className="muted">{tr.chapters.length} {L.chapters}</span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
