import { useEffect, useId, useRef, useState } from 'react'
import { Link, navigate } from '../lib/router.jsx'
import { COUNTRIES, getTracks } from '../data/curriculum.js'
import { routePillLabel, saveLastRoute } from '../lib/lastRoute.js'

// Compact top pill: one tap opens every country + express line.
export default function RouteSwitcher({ L, country, track }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const menuId = useId()
  const label = country && track
    ? routePillLabel(country, track)
    : country
      ? `${country.code} ▾`
      : L.pickRoute

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (box.current && !box.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  function choose(c, tr) {
    setOpen(false)
    if (tr) {
      saveLastRoute(c.slug, tr.slug)
      navigate(`/${c.slug}/${tr.slug}`)
    } else {
      navigate(`/${c.slug}`)
    }
  }

  return (
    <div className="route-switch" ref={box}>
      <button
        type="button"
        className="route-pill"
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="listbox"
        onClick={() => setOpen(v => !v)}
      >
        <span className="route-pill-text">{label.replace(/ ▾$/, '')}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="route-menu" id={menuId} role="listbox" aria-label={L.switchRoute}>
          {COUNTRIES.map(c => {
            const tracks = getTracks(c)
            if (tracks.length === 0) {
              return (
                <button
                  type="button"
                  key={c.code}
                  role="option"
                  aria-selected={country?.code === c.code && !track}
                  className="route-option"
                  onClick={() => choose(c, null)}
                >
                  <span aria-hidden="true">{c.flag}</span>
                  <span>{c.name}</span>
                  <small className="muted">{L.planned}</small>
                </button>
              )
            }
            return tracks.map(tr => (
              <button
                type="button"
                key={`${c.code}-${tr.slug}`}
                role="option"
                aria-selected={track?.slug === tr.slug && country?.code === c.code}
                className="route-option"
                onClick={() => choose(c, tr)}
              >
                <span aria-hidden="true">{c.flag}</span>
                <span className="route-option-main">
                  <strong>{routePillLabel(c, tr)}</strong>
                  <small>{tr.name}</small>
                </span>
              </button>
            ))
          })}
          <Link to="/?home=1" className="route-option route-home" onClick={() => setOpen(false)}>
            {L.home}
          </Link>
        </div>
      )}
    </div>
  )
}
