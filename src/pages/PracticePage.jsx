import { useEffect, useMemo, useState } from 'react'
import { Link } from '../lib/router.jsx'
import { Breadcrumbs, SkeletonBadge } from '../components/ui.jsx'
import SceneHeader from '../components/SceneHeader.jsx'
import { CardSlots } from '../components/Slots.jsx'
import QuestionCard from '../components/QuestionCard.jsx'
import { chapterCrumbs, chapterLang, stationNumber } from './ChapterPage.jsx'
import { chapterTitle } from '../i18n.js'
import { useStationContent } from '../lib/useStationContent.js'
import { getStationCards, unlockCard, subscribeCards } from '../lib/cards.js'

function StationCard({ L, station, unlocked, kind = 'practice' }) {
  return (
    <div className={unlocked ? 'station-math-card unlocked' : 'station-math-card locked'} data-card={kind}>
      <span className="card-icon" aria-hidden="true">{unlocked ? (kind === 'boss' ? '⚔️' : '🃏') : '🔒'}</span>
      <strong>{kind === 'boss' ? L.bossCard : L.mathCard}</strong>
      <small>{station}</small>
      <small className="muted">{unlocked ? L.cardUnlocked : L.cardLocked}</small>
    </div>
  )
}

export { StationCard }

export default function PracticePage({ country, track, chapter }) {
  const L = chapterLang(country, track)
  const base = `/${country.slug}/${track.slug}/${chapter.slug}`
  const { loading, data, error } = useStationContent(chapter.id)
  const [mode, setMode] = useState('L')
  const [level, setLevel] = useState(null)
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const [cards, setCards] = useState(() => getStationCards(chapter.id))

  useEffect(() => subscribeCards(() => setCards(getStationCards(chapter.id))), [chapter.id])

  const pool = useMemo(() => {
    if (!data) return []
    return mode === 'L' ? data.practice : data.review
  }, [data, mode])
  const levels = useMemo(() => [...new Set(pool.map(q => q.lv))].sort((a, b) => a - b), [pool])
  const set = useMemo(() => (level === null ? [] : pool.filter(q => q.lv === level)), [pool, level])

  function startLevel(lv) {
    setLevel(lv); setI(0); setScore(0); setDone(false)
  }
  function leaveLevel() {
    setLevel(null); setDone(false)
  }
  function resolved(correct) {
    const nextScore = score + (correct ? 1 : 0)
    setScore(nextScore)
    if (i + 1 >= set.length) {
      setDone(true)
      unlockCard(chapter.id, 'practice', { mode, level })
      setCards(getStationCards(chapter.id))
      return
    }
    setI(i + 1)
  }

  const stationName = `${L.station} ${stationNumber(track, chapter)}`

  return (
    <section className="lesson scene-page">
      <Breadcrumbs items={chapterCrumbs(country, track, chapter, L, L.latih)} />
      <SceneHeader src="/assets/train/train-window-practice.webp">
        <p className="eyebrow"><span aria-hidden="true">🚉</span> {stationName} · {chapterTitle(chapter, L.lang)}</p>
        <h1>{L.latih} {!data && !loading && <SkeletonBadge text={L.skeletonBadge} />}</h1>
      </SceneHeader>

      {loading && <p className="notice" role="status">{L.loadingContent}</p>}
      {error && <p className="notice" role="alert">{L.loadError}</p>}

      {data && (
        <>
          {L.lang === 'en' && data.lang === 'ms' && <p className="notice small">{L.contentInMalay}</p>}

          {level === null && (
            <>
              <p className="lead">{L.pickLevel}</p>
              <div className="tabs" role="tablist" aria-label={L.practiceMode}>
                <button type="button" role="tab" aria-selected={mode === 'L'} className={mode === 'L' ? 'tab active' : 'tab'} onClick={() => setMode('L')}>
                  {L.latihShort} · {data.practice.length}
                </button>
                <button type="button" role="tab" aria-selected={mode === 'U'} className={mode === 'U' ? 'tab active' : 'tab'} onClick={() => setMode('U')}>
                  {L.reviewShort} · {data.review.length}
                </button>
              </div>
              <ul className="level-grid">
                {levels.map(lv => (
                  <li key={lv}>
                    <button type="button" className="card level-card" onClick={() => startLevel(lv)}>
                      <span className="card-title">{L.level} {lv}</span>
                      <span className="muted small">{pool.filter(q => q.lv === lv).length} {L.questionsWord}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {level !== null && !done && set[i] && (
            <>
              <div className="progress-row">
                <button type="button" className="btn btn-ghost btn-sm" onClick={leaveLevel}>‹ {L.levels}</button>
                <span className="muted">{mode === 'L' ? L.latihShort : L.reviewShort} · {L.level} {level} · {L.question} {i + 1} {L.of} {set.length}</span>
              </div>
              <div className="progress" aria-hidden="true"><span style={{ width: `${(i / set.length) * 100}%` }} /></div>
              <QuestionCard key={set[i].id} item={set[i]} L={L} mode="practice" onResolved={resolved} resolvedLabel={i + 1 >= set.length ? L.finish : L.next} />
              <p className="muted small">{L.score}: {score}</p>
            </>
          )}

          {level !== null && done && (
            <div className="panel center">
              <p className="feedback ok">{L.levelDone} {L.score}: {score} / {set.length}</p>
              <h2 className="reward-title">🃏 {L.cardReward}</h2>
              <StationCard L={L} station={`${stationName} · ${chapterTitle(chapter, L.lang)}`} unlocked />
              <p className="muted small">{L.cardSaved}</p>
              <div className="actions center-actions">
                <button type="button" className="btn btn-ghost" onClick={leaveLevel}>{L.levels}</button>
                <Link to={`${base}/boss`} className="btn btn-primary">{L.boss} ›</Link>
              </div>
            </div>
          )}

          {level === null && (
            <section className="panel">
              <h2>🃏 {L.cardCollection}</h2>
              <div className="collection-row">
                <StationCard L={L} station={`${stationName} · ${chapterTitle(chapter, L.lang)}`} unlocked={Boolean(cards.practice)} />
                <StationCard L={L} station={`${stationName} · ${chapterTitle(chapter, L.lang)}`} unlocked={Boolean(cards.boss)} kind="boss" />
              </div>
              <p className="muted small">{L.cardRule}</p>
            </section>
          )}
        </>
      )}

      {!loading && !data && (
        <>
          <p className="notice">{L.practicePending}</p>
          <section className="panel">
            <h2>🃏 {L.cardReward}</h2>
            <CardSlots L={L} count={3} label={L.cardReward} />
            <p className="slot">{L.cardRewardSlot}</p>
          </section>
        </>
      )}

      <div className="actions">
        <Link to={base} className="btn btn-ghost">‹ {L.back}</Link>
      </div>
    </section>
  )
}
