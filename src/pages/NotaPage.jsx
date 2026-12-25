import { useState } from 'react'
import { Link } from '../lib/router.jsx'
import { Breadcrumbs, SkeletonBadge } from '../components/ui.jsx'
import SceneHeader from '../components/SceneHeader.jsx'
import MathText from '../components/MathText.jsx'
import { chapterCrumbs, chapterLang, stationNumber } from './ChapterPage.jsx'
import { chapterTitle } from '../i18n.js'
import { useStationContent } from '../lib/useStationContent.js'

function CheckItem({ item, n, L }) {
  const [open, setOpen] = useState(false)
  return (
    <li className="check-item">
      <p><span className="q-no">{n}.</span> <MathText text={item.q} /></p>
      <button type="button" className="btn btn-ghost btn-sm" aria-expanded={open} onClick={() => setOpen(v => !v)}>
        {open ? L.hideAnswer : L.showAnswer}
      </button>
      {open && <p className="answer-box"><strong>{L.answerLabel}:</strong> <MathText text={item.a} /></p>}
    </li>
  )
}

// Nota → Train Cabin Study Notes (real chapter notes from Drive files 24 / 25)
export default function NotaPage({ country, track, chapter }) {
  const L = chapterLang(country, track)
  const base = `/${country.slug}/${track.slug}/${chapter.slug}`
  const { loading, data, error } = useStationContent(chapter.id)
  const note = data?.note

  return (
    <article className="lesson cabin scene-page">
      <Breadcrumbs items={chapterCrumbs(country, track, chapter, L, L.nota)} />
      <SceneHeader src="/assets/train/train-window-practice.webp">
        <p className="eyebrow"><span aria-hidden="true">🚉</span> {L.station} {stationNumber(track, chapter)} · {chapterTitle(chapter, L.lang)}</p>
        <h1>{L.nota} {!note && !loading && <SkeletonBadge text={L.skeletonBadge} />}</h1>
      </SceneHeader>

      {loading && <p className="notice" role="status">{L.loadingContent}</p>}
      {error && <p className="notice" role="alert">{L.loadError}</p>}


      {note ? (
        <>
          {L.lang === 'en' && data.lang === 'ms' && <p className="notice small">{L.contentInMalay}</p>}

          <section className="panel">
            <h2>{L.objectives}</h2>
            {note.focus ? (
              <ul className="focus-list">
                {note.focus.split(' · ').map(f => <li key={f}><MathText text={f} /></li>)}
              </ul>
            ) : <div className="slot">{L.objectivesSlot}</div>}
          </section>

          <section className="panel">
            <h2>{L.concepts}</h2>
            <ol className="note-list">
              {note.notes.map((n, i) => <li key={i}><MathText text={n} /></li>)}
            </ol>
          </section>

          {note.examples.map((ex, i) => (
            <section className="panel example" key={i}>
              <h2>{L.example}{note.examples.length > 1 ? ` ${i + 1}` : ''}{ex.title ? <small className="muted"> · {ex.title}</small> : null}</h2>
              <p className="question"><strong>{L.questionLabel}:</strong> <MathText text={ex.question} /></p>
              <ol className="steps">
                {ex.steps.map((s, j) => <li key={j}><MathText text={s} /></li>)}
              </ol>
              {ex.answer && <p className="answer-box"><strong>{L.answerLabel}:</strong> <MathText text={ex.answer} /></p>}
            </section>
          ))}

          {note.check?.length > 0 && (
            <section className="panel">
              <h2>{L.tryYourself}</h2>
              <ol className="check-list">
                {note.check.map((c, i) => <CheckItem key={i} item={c} n={i + 1} L={L} />)}
              </ol>
            </section>
          )}
        </>
      ) : !loading && (
        <>
          <p className="notice">{L.notesPending}</p>
          <section className="panel">
            <h2>{L.objectives}</h2>
            <div className="slot">{L.objectivesSlot}</div>
          </section>
          <section className="panel">
            <h2>{L.concepts}</h2>
            <div className="slot">{L.conceptsSlot}</div>
          </section>
          <section className="panel">
            <h2>{L.example}</h2>
            <div className="slot">{L.exampleSlot}</div>
          </section>
        </>
      )}


      <div className="actions">
        <Link to={base} className="btn btn-ghost">‹ {L.back}</Link>
        <Link to={`${base}/latih-tubi`} className="btn btn-primary">{L.goPractice} ›</Link>
      </div>
    </article>
  )
}
