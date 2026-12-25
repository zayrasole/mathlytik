import { useState } from 'react'
import { Link } from '../lib/router.jsx'
import { Breadcrumbs, SkeletonBadge } from '../components/ui.jsx'
import { CardSlots, MediaSlots } from '../components/Slots.jsx'
import { chapterCrumbs, chapterLang, stationNumber } from './ChapterPage.jsx'
import { chapterTitle } from '../i18n.js'

export default function BossPage({ country, track, chapter }) {
  const L = chapterLang(country, track)
  const base = `/${country.slug}/${track.slug}/${chapter.slug}`
  const [ready, setReady] = useState(L.readinessItems.map(() => false))
  const [started, setStarted] = useState(false)
  const allReady = ready.every(Boolean)

  return (
    <section className="lesson">
      <Breadcrumbs items={chapterCrumbs(country, track, chapter, L, L.boss)} />
      <p className="eyebrow"><span aria-hidden="true">🚉</span> {L.station} {stationNumber(track, chapter)} · {chapterTitle(chapter, L.lang)}</p>
      <h1>{L.boss} <SkeletonBadge text={L.skeletonBadge} /></h1>

      {!started ? (
        <>
          <section className="panel boss-brief">
            <h2>⚔️ {L.bossBriefing}</h2>
            <p>{L.bossBriefingText}</p>
            <ul className="rules">
              {L.bossRules.map(r => <li key={r}>{r}</li>)}
            </ul>
          </section>

          <section className="panel">
            <h2>🃏 {L.cardDeck}</h2>
            <CardSlots L={L} count={5} label={L.cardDeck} />
            <p className="slot">{L.cardDeckSlot}</p>
          </section>

          <section className="panel">
            <h2>{L.readiness}</h2>
            <ul className="checklist">
              {L.readinessItems.map((item, idx) => (
                <li key={item}>
                  <label>
                    <input
                      type="checkbox"
                      checked={ready[idx]}
                      onChange={e => setReady(r => r.map((v, j) => (j === idx ? e.target.checked : v)))}
                    />
                    <span>{item}</span>
                  </label>
                </li>
              ))}
            </ul>
          </section>

          <div className="actions">
            <Link to={base} className="btn btn-ghost">‹ {L.back}</Link>
            <button type="button" className="btn btn-boss" disabled={!allReady} onClick={() => setStarted(true)}>
              {L.startBoss}
            </button>
          </div>
          {!allReady && <p className="muted small">{L.bossLocked}</p>}
        </>
      ) : (
        <section className="panel boss-stage">
          <h2>{L.bossStage}</h2>
          <div className="arena" data-battle-slot="card-battle-arena">
            <CardSlots L={L} count={3} label={L.cardDeck} />
            <div className="slot">{L.bossStageSlot}</div>
          </div>
          <MediaSlots L={L} />
          <div className="actions">
            <button type="button" className="btn btn-ghost" onClick={() => setStarted(false)}>‹ {L.exitBoss}</button>
            <Link to={base} className="btn btn-primary">{L.chapterHub}</Link>
          </div>
        </section>
      )}
    </section>
  )
}
