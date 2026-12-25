// Ready-to-wire slots for future media and characters.
// Pass a URL/src later (e.g. <MediaSlots scene="/assets/..." voice="..." bgm="..." />)
// and the slot renders the media instead of the placeholder.

export function CastSlot({ L, art }) {
  return (
    <section className="panel cast" aria-label={L.companions}>
      <h2>{L.companions}</h2>
      {art ? (
        <img className="cast-art" src={art} alt={L.companions} loading="lazy" />
      ) : (
        <div className="cast-row">
          <div className="cast-figure"><span aria-hidden="true">🧑</span><small>{L.castBoy}</small></div>
          <div className="cast-figure"><span aria-hidden="true">✨</span><small>{L.castZora}</small></div>
          <div className="cast-figure"><span aria-hidden="true">🐱🐱🐱</span><small>{L.castCats}</small></div>
        </div>
      )}
      {!art && <p className="slot">{L.castSlot}</p>}
    </section>
  )
}

export function MediaSlots({ L, scene, voice, bgm }) {
  return (
    <section className="panel media" aria-label={L.mediaTitle}>
      <h2>{L.mediaTitle}</h2>
      <div className="media-grid">
        <div className="media-slot" data-media-slot="higgsfield-scene">
          <strong>Higgsfield</strong>
          {scene ? <img src={scene} alt={L.mediaHiggsfield} loading="lazy" /> : <span className="muted">{L.mediaHiggsfield}</span>}
          {!scene && <span className="badge badge-planned">{L.mediaPending}</span>}
        </div>
        <div className="media-slot" data-media-slot="elevenlabs-voice">
          <strong>ElevenLabs</strong>
          {voice ? <audio controls preload="none" src={voice} /> : <span className="muted">{L.mediaElevenlabs}</span>}
          {!voice && <span className="badge badge-planned">{L.mediaPending}</span>}
        </div>
        <div className="media-slot" data-media-slot="suno-bgm">
          <strong>Suno</strong>
          {bgm ? <audio controls preload="none" loop src={bgm} /> : <span className="muted">{L.mediaSuno}</span>}
          {!bgm && <span className="badge badge-planned">{L.mediaPending}</span>}
        </div>
      </div>
    </section>
  )
}

export function CardSlots({ L, count = 3, label }) {
  return (
    <div className="card-slots" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="math-card" data-card-slot={i + 1}>
          <span aria-hidden="true">✦</span>
          <small>{L.cardBack}</small>
        </div>
      ))}
    </div>
  )
}
