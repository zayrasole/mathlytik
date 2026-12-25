import { useEffect, useState } from 'react'
import { Link } from '../lib/router.jsx'
import { Breadcrumbs, SkeletonBadge } from '../components/ui.jsx'
import { CardSlots, MediaSlots } from '../components/Slots.jsx'
import QuestionCard from '../components/QuestionCard.jsx'
import MathText from '../components/MathText.jsx'
import { StationCard } from './PracticePage.jsx'
import { chapterCrumbs, chapterLang, stationNumber } from './ChapterPage.jsx'
import { chapterTitle } from '../i18n.js'
import { useStationContent } from '../lib/useStationContent.js'
import { getStationCards, unlockCard, subscribeCards } from '../lib/cards.js'

const PLAYER_HP = 100
const BOSS_HP = 100
const HIT = 10 // correct answer: player strikes the Boss
const HURT = 20 // missed answer: Boss strikes the player
const CARD_BONUS = 20 // collected Station Math Card adds starting HP

function HpBar({ label, hp, max, tone }) {
  const pct = Math.max(0, Math.min(100, (hp / max) * 100))
  return (
    <div className={`hp hp-${tone}`}>
      <div className="hp-label"><span>{label}</span><span>{Math.max(0, hp)} / {max}</span></div>
      <div className="hp-track" role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={Math.max(0, hp)}>
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export default function BossPage({ country, track, chapter }) {
  const L = chapterLang(country, track)
  const base = `/${country.slug}/${track.slug}/${chapter.slug}`
  const { loading, data, error } = useStationContent(chapter.id)
  const boss = data?.boss || []
  const [ready, setReady] = useState(L.readinessItems.map(() => false))
  const [phase, setPhase] = useState('brief') // brief | battle | won | lost
  const [cards, setCards] = useState(() => getStationCards(chapter.id))
  const [i, setI] = useState(0)
  const [playerHp, setPlayerHp] = useState(PLAYER_HP)
  const [bossHp, setBossHp] = useState(BOSS_HP)
  const [log, setLog] = useState('')
  const [correctCount, setCorrectCount] = useState(0)
  const allReady = ready.every(Boolean)
  const hasDeckCard = Boolean(cards.practice)
  const startHp = PLAYER_HP + (hasDeckCard ? CARD_BONUS : 0)
  const stationName = `${L.station} ${stationNumber(track, chapter)}`

  useEffect(() => subscribeCards(() => setCards(getStationCards(chapter.id))), [chapter.id])

  function start() {
    setI(0); setPlayerHp(startHp); setBossHp(BOSS_HP); setLog(''); setCorrectCount(0)
    setPhase('battle')
  }

  function resolveTurn(correct) {
    let p = playerHp
    let b = bossHp
    if (correct) {
      b -= HIT
      setCorrectCount(c => c + 1)
      setLog(L.hitBoss)
    } else {
      p -= HURT
      setLog(L.hitPlayer)
    }
    setPlayerHp(p)
    setBossHp(b)
    if (b <= 0) {
      unlockCard(chapter.id, 'boss', { correct: correctCount + (correct ? 1 : 0) })
      setCards(getStationCards(chapter.id))
      setPhase('won')
      return
    }
    if (p <= 0) { setPhase('lost'); return }
    if (i + 1 >= boss.length) {
      // All questions used: the side with more HP wins.
      if (b < p) {
        unlockCard(chapter.id, 'boss', { correct: correctCount + (correct ? 1 : 0) })
        setCards(getStationCards(chapter.id))
        setPhase('won')
      } else {
        setPhase('lost')
      }
      return
    }
    setI(i + 1)
  }

  return (
    <section className="lesson">
      <Breadcrumbs items={chapterCrumbs(country, track, chapter, L, L.boss)} />
      <p className="eyebrow"><span aria-hidden="true">🚉</span> {stationName} · {chapterTitle(chapter, L.lang)}</p>
      <h1>{L.boss} {!data && !loading && <SkeletonBadge text={L.skeletonBadge} />}</h1>

      {loading && <p className="notice" role="status">{L.loadingContent}</p>}
      {error && <p className="notice" role="alert">{L.loadError}</p>}
      {data && L.lang === 'en' && data.lang === 'ms' && <p className="notice small">{L.contentInMalay}</p>}

      {phase === 'brief' && (
        <>
          <section className="panel boss-brief">
            <h2>⚔️ {L.bossBriefing}{data?.note?.bossChallenge?.name ? <small className="muted"> · {data.note.bossChallenge.name}</small> : null}</h2>
            <p>{boss.length ? L.bossBriefingReal : L.bossBriefingText}</p>
            {data?.note?.bossChallenge?.prompt?.map((p, k) => <MathText as="p" key={k} text={p} />)}
            <ul className="rules">
              <li>{L.ruleHit}</li>
              <li>{L.ruleHurt}</li>
              <li>{L.ruleWin}</li>
              {L.bossRules.slice(1, 2).map(r => <li key={r}>{r}</li>)}
            </ul>
          </section>

          <section className="panel">
            <h2>🃏 {L.cardDeck}</h2>
            {data ? (
              <div className="collection-row">
                <StationCard L={L} station={stationName} unlocked={hasDeckCard} />
                <StationCard L={L} station={stationName} unlocked={Boolean(cards.boss)} kind="boss" />
              </div>
            ) : <CardSlots L={L} count={5} label={L.cardDeck} />}
            <p className="muted small">{hasDeckCard ? L.deckBonus : L.deckNoBonus}</p>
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
            <button type="button" className="btn btn-boss" disabled={!allReady || !boss.length} onClick={start}>
              {L.startBoss}
            </button>
          </div>
          {!allReady && <p className="muted small">{L.bossLocked}</p>}
          {!loading && !boss.length && <p className="notice">{L.bossPending}</p>}
        </>
      )}

      {phase === 'battle' && boss[i] && (
        <section className="boss-stage" data-battle-slot="card-battle-arena">
          <div className="panel arena">
            <h2>{L.bossStage}</h2>
            <div className="hp-grid">
              <HpBar label={`🧑 ${L.player}`} hp={playerHp} max={startHp} tone="player" />
              <HpBar label={`⚔️ ${L.bossName}`} hp={bossHp} max={BOSS_HP} tone="boss" />
            </div>
            {log && <p className="battle-log" role="status">{log}</p>}
            <p className="muted small">{L.question} {i + 1} {L.of} {boss.length} · {boss[i].marks} {L.marks}</p>
          </div>
          <QuestionCard
            key={boss[i].id}
            item={boss[i]}
            L={L}
            mode="battle"
            onResolved={resolveTurn}
            resolvedLabel={L.nextTurn}
          />
          {boss[i].rubric?.length > 0 && (
            <details className="panel rubric">
              <summary>{L.rubric}</summary>
              <ul>{boss[i].rubric.map((r, k) => <li key={k}><MathText text={r} /></li>)}</ul>
            </details>
          )}
          <div className="actions">
            <button type="button" className="btn btn-ghost" onClick={() => setPhase('brief')}>‹ {L.exitBoss}</button>
          </div>
        </section>
      )}

      {(phase === 'won' || phase === 'lost') && (
        <section className="panel center">
          <h2>{phase === 'won' ? L.victory : L.defeat}</h2>
          <div className="hp-grid">
            <HpBar label={`🧑 ${L.player}`} hp={playerHp} max={startHp} tone="player" />
            <HpBar label={`⚔️ ${L.bossName}`} hp={bossHp} max={BOSS_HP} tone="boss" />
          </div>
          <p className="muted">{L.correctAnswers}: {correctCount}</p>
          {phase === 'won' ? (
            <>
              <h3 className="reward-title">⚔️ {L.bossCardReward}</h3>
              <StationCard L={L} station={`${stationName} · ${chapterTitle(chapter, L.lang)}`} unlocked kind="boss" />
              <p className="muted small">{L.cardSaved}</p>
            </>
          ) : (
            <p>{L.defeatText}</p>
          )}
          <MediaSlots L={L} />
          <div className="actions center-actions">
            <button type="button" className="btn btn-ghost" onClick={start}>{L.restart}</button>
            <Link to={base} className="btn btn-primary">{L.chapterHub}</Link>
          </div>
        </section>
      )}
    </section>
  )
}
