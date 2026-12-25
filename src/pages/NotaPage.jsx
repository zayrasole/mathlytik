import { Link } from '../lib/router.jsx'
import { Breadcrumbs, SkeletonBadge } from '../components/ui.jsx'
import { CastSlot, MediaSlots } from '../components/Slots.jsx'
import { chapterCrumbs, chapterLang, stationNumber } from './ChapterPage.jsx'
import { chapterTitle } from '../i18n.js'

// Nota → Train Cabin Study Notes
export default function NotaPage({ country, track, chapter }) {
  const L = chapterLang(country, track)
  const base = `/${country.slug}/${track.slug}/${chapter.slug}`
  return (
    <article className="lesson cabin">
      <Breadcrumbs items={chapterCrumbs(country, track, chapter, L, L.nota)} />
      <p className="eyebrow"><span aria-hidden="true">🚉</span> {L.station} {stationNumber(track, chapter)} · {chapterTitle(chapter, L.lang)}</p>
      <h1>{L.nota} <SkeletonBadge text={L.skeletonBadge} /></h1>
      <p className="notice">{L.placeholderNote}</p>

      <CastSlot L={L} />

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

      <MediaSlots L={L} />

      <div className="actions">
        <Link to={base} className="btn btn-ghost">‹ {L.back}</Link>
        <Link to={`${base}/latih-tubi`} className="btn btn-primary">{L.goPractice} ›</Link>
      </div>
    </article>
  )
}
