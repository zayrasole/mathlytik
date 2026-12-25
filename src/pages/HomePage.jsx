import { Link } from '../lib/router.jsx'
import { COUNTRIES } from '../data/curriculum.js'

export default function HomePage({ L }) {
  return (
    <section>
      <div className="hero hero-sky">
        <div className="hero-train" aria-hidden="true">🚆</div>
        <p className="eyebrow">Mathlytik · {L.tagline}</p>
        <h1>{L.chooseCountry}</h1>
        <p className="lead">{L.chooseCountrySub}</p>
      </div>
      <ul className="grid country-grid">
        {COUNTRIES.map(c => (
          <li key={c.code}>
            <Link to={`/${c.slug}`} className="card country-card">
              <span className="flag" aria-hidden="true">{c.flag}</span>
              <span className="card-title">{c.name}</span>
              <span className="muted small">{L.railNetwork}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
