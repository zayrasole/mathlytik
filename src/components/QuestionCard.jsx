import { useState } from 'react'
import MathText from './MathText.jsx'
import { answersMatch, isChoice } from '../lib/answers.js'

// One question with answer checking.
// mode 'practice': wrong answers can be retried; the official answer can be revealed.
// mode 'battle': one attempt, then the official answer and steps are shown and the turn is resolved.
export default function QuestionCard({ item, L, mode = 'practice', onResolved, resolvedLabel }) {
  const choice = isChoice(item)
  const [picked, setPicked] = useState(null)
  const [typed, setTyped] = useState('')
  const [status, setStatus] = useState('idle') // idle | wrong | correct | revealed
  const [attempts, setAttempts] = useState(0)
  const [showSkill, setShowSkill] = useState(false)
  const battle = mode === 'battle'
  const resolved = status === 'correct' || status === 'revealed' || (battle && status === 'wrong')

  function check() {
    const ok = choice ? picked === item.k : answersMatch(typed, item.a)
    setAttempts(a => a + 1)
    if (ok) setStatus('correct')
    else setStatus('wrong')
  }

  const canCheck = choice ? picked !== null : typed.trim().length > 0

  return (
    <div className="panel question-card">
      {item.skill && (
        <div className="hint-slot">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowSkill(v => !v)} aria-expanded={showSkill}>
            💡 {showSkill ? L.hideHint : L.showHint}
          </button>
          {showSkill && <p className="hint">{L.skillLabel}: {item.skill}</p>}
        </div>
      )}
      <MathText as="p" className="question" text={item.q} />

      {choice ? (
        <div className="choices" role="radiogroup" aria-label={L.yourAnswer}>
          {item.choices.map((c, idx) => {
            let cls = 'choice'
            if (picked === idx) cls += ' picked'
            if (resolved && idx === item.k) cls += ' right'
            if (resolved && picked === idx && idx !== item.k) cls += ' wrong'
            return (
              <button
                type="button"
                key={idx}
                role="radio"
                aria-checked={picked === idx}
                className={cls}
                disabled={resolved || (battle && attempts > 0)}
                onClick={() => { setPicked(idx); if (status === 'wrong') setStatus('idle') }}
              >
                <span className="choice-letter">{String.fromCharCode(65 + idx)}</span> <MathText text={c} />
              </button>
            )
          })}
        </div>
      ) : (
        <label className="typed">
          <span>{L.yourAnswer}</span>
          <textarea
            rows={2}
            value={typed}
            disabled={resolved}
            onChange={e => { setTyped(e.target.value); if (status === 'wrong') setStatus('idle') }}
            placeholder={L.typeAnswer}
          />
        </label>
      )}

      {status === 'correct' && <p className="feedback ok" role="status">{L.correct}</p>}
      {status === 'wrong' && <p className="feedback bad" role="status">{battle ? L.wrongBattle : L.wrong}</p>}
      {status === 'revealed' && <p className="feedback" role="status">{L.answerShown}</p>}

      {resolved && (
        <div className="answer-box">
          <p><strong>{L.answerLabel}:</strong> <MathText text={item.a} /></p>
          {item.steps?.length > 0 && (
            <>
              <p className="muted small">{L.stepsLabel}</p>
              <ol className="steps">{item.steps.map((s, i) => <li key={i}><MathText text={s} /></li>)}</ol>
            </>
          )}
        </div>
      )}

      <div className="actions">
        {!resolved && (
          <button type="button" className="btn btn-primary" disabled={!canCheck} onClick={check}>
            {status === 'wrong' && !battle ? L.tryAgainCheck : L.check}
          </button>
        )}
        {!battle && !resolved && status === 'wrong' && (
          <button type="button" className="btn btn-ghost" onClick={() => setStatus('revealed')}>{L.showAnswer}</button>
        )}
        {resolved && onResolved && (
          <button type="button" className="btn btn-primary" onClick={() => onResolved(status === 'correct')}>
            {resolvedLabel || L.next} ›
          </button>
        )}
      </div>
    </div>
  )
}
