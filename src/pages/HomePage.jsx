import { useEffect, useState } from 'react'
import { Link, navigate } from '../lib/router.jsx'
import { COUNTRIES } from '../data/curriculum.js'
import { useAuth } from '../auth/AuthProvider.jsx'
import GoogleSignIn from '../components/GoogleSignIn.jsx'
import { readLastRoute, routePillLabel } from '../lib/lastRoute.js'

export default function HomePage({ L }) {
  const auth = useAuth()
  const user = auth?.user
  const [saved, setSaved] = useState(null)

  useEffect(() => {
    setSaved(readLastRoute())
  }, [])

  return (
    <section>
      <div className="hero landing-hero">
        <img
          className="landing-hero-bg"
          src="/assets/train/train-hero-yourname.webp"
          alt=""
          width="1200"
          height="675"
          decoding="async"
        />
        <div className="landing-hero-scrim" aria-hidden="true" />
        <div className="landing-hero-copy">
          <p className="eyebrow">Mathlytik · {L.tagline}</p>
          <h1>{L.landingTitle}</h1>
          <p className="lead">{L.landingSub}</p>

          {saved && (
            <button
              type="button"
              className="btn btn-primary btn-continue"
              onClick={() => navigate(saved.path)}
            >
              {L.continueRoute} · {routePillLabel(saved.country, saved.track)} ›
            </button>
          )}

          <div className="landing-auth" data-landing-auth="true">
            {auth?.loading ? (
              <p className="muted">{L.authWorking}</p>
            ) : user ? (
              <div className="landing-signed">
                <p>{L.welcome}{user.name ? `, ${user.name}` : ''}!</p>
                <Link to="/auth" className="btn btn-ghost">{L.account}</Link>
              </div>
            ) : (
              <>
                <div className="landing-cta">
                  <Link to="/auth?mode=signup" className="btn btn-primary">{L.signUp}</Link>
                  <Link to="/auth" className="btn btn-ghost">{L.signIn}</Link>
                </div>
                <div className="divider"><span>{L.or}</span></div>
                <GoogleSignIn L={L} />
              </>
            )}
          </div>
        </div>
      </div>

      <h2 className="section-title" id="rail-networks">{L.chooseCountry}</h2>
      <p className="lead">{L.chooseCountrySub}</p>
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
