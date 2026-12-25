import { useState } from 'react'
import { Link } from '../lib/router.jsx'
import { Breadcrumbs, SkeletonBadge } from '../components/ui.jsx'
import { CardSlots } from '../components/Slots.jsx'
import { chapterCrumbs, chapterLang, stationNumber } from './ChapterPage.jsx'
import { chapterTitle } from '../i18n.js'

const SAMPLES = {
  ms: [
    { q: 'Hitung 3² + 4².', choices: ['7', '12', '25', '49'], answer: 2, hint: 'Kuasa dua dahulu: 3² = 9 dan 4² = 16. Kemudian tambah.' },
    { q: 'Selesaikan x + 5 = 12.', choices: ['x = 5', 'x = 7', 'x = 12', 'x = 17'], answer: 1, hint: 'Tolak 5 daripada kedua-dua belah.' },
  ],
  en: [
    { q: 'Work out 3² + 4².', choices: ['7', '12', '25', '49'], answer: 2, hint: 'Square first: 3² = 9 and 4² = 16. Then add.' },
    { q: 'Solve x + 5 = 12.', choices: ['x = 5', 'x = 7', 'x = 12', 'x = 17'], answer: 1, hint: 'Subtract 5 from both sides.' },
  ],
}

export default function PracticePage({ country, track, chapter }) {
  const L = chapterLang(country, track)
  const base = `/${country.slug}/${track.slug}/${chapter.slug}`
  const samples = L.lang === 'en' ? SAMPLES.en : SAMPLES.ms
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [checked, setChecked] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [done, setDone] = useState(false)

  const item = samples[i]
  const isCorrect = checked && picked === item.answer

  function reset() {
    setI(0); setPicked(null); setChecked(false); setShowHint(false); setDone(false)
  }
  function next() {
    if (i + 1 >= samples.length) { setDone(true); return }
    setI(i + 1); setPicked(null); setChecked(false); setShowHint(false)
  }

  return (
    <section className="lesson">
      <Breadcrumbs items={chapterCrumbs(country, track, chapter, L, L.latih)} />
      <p className="eyebrow"><span aria-hidden="true">🚉</span> {L.station} {stationNumber(track, chapter)} · {chapterTitle(chapter, L.lang)}</p>
      <h1>{L.latih} <SkeletonBadge text={L.skeletonBadge} /></h1>
      <p className="notice">{L.practiceBankNote}</p>

      {done ? (
        <div className="panel center">
          <p className="feedback ok">{L.practiceDone}</p>
          <h2 className="reward-title">🃏 {L.cardReward}</h2>
          <CardSlots L={L} count={1} label={L.cardReward} />
          <p className="slot">{L.cardRewardSlot}</p>
          <div className="actions center-actions">
            <button type="button" className="btn btn-ghost" onClick={reset}>{L.restart}</button>
            <Link to={`${base}/boss`} className="btn btn-primary">{L.boss} ›</Link>
          </div>
        </div>
      ) : (
        <div className="panel">
          <p className="muted">{L.sampleQuestion} · {L.question} {i + 1} {L.of} {samples.length}</p>
          <p className="question">{item.q}</p>
          <div className="choices" role="radiogroup" aria-label={L.yourAnswer}>
            {item.choices.map((c, idx) => {
              let cls = 'choice'
              if (picked === idx) cls += ' picked'
              if (checked && idx === item.answer) cls += ' right'
              if (checked && picked === idx && idx !== item.answer) cls += ' wrong'
              return (
                <button
                  type="button"
                  key={c}
                  role="radio"
                  aria-checked={picked === idx}
                  className={cls}
                  onClick={() => { setPicked(idx); setChecked(false) }}
                >
                  <span className="choice-letter">{String.fromCharCode(65 + idx)}</span> {c}
                </button>
              )
            })}
          </div>

          <div className="hint-slot">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowHint(v => !v)} aria-expanded={showHint}>
              💡 {showHint ? L.hideHint : L.showHint}
            </button>
            {showHint && <p className="hint">{L.hint}: {item.hint}</p>}
          </div>

          {checked && (
            <p className={`feedback ${isCorrect ? 'ok' : 'bad'}`} role="status">
              {isCorrect ? L.correct : L.wrong}
            </p>
          )}

          <div className="actions">
            <Link to={base} className="btn btn-ghost">‹ {L.back}</Link>
            {isCorrect ? (
              <button type="button" className="btn btn-primary" onClick={next}>{L.next} ›</button>
            ) : (
              <button type="button" className="btn btn-primary" disabled={picked === null} onClick={() => setChecked(true)}>{L.check}</button>
            )}
          </div>
        </div>
      )}

      {!done && <section className="panel">
        <h2>🃏 {L.cardReward}</h2>
        <CardSlots L={L} count={3} label={L.cardReward} />
        <p className="slot">{L.cardRewardSlot}</p>
      </section>}
    </section>
  )
}
