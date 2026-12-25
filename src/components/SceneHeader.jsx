// Subtle train backdrop behind a page header. Decorative only.
export default function SceneHeader({ src, children, tone = 'practice' }) {
  return (
    <header className={`scene-header scene-${tone}`}>
      <img className="scene-header-bg" src={src} alt="" width="1200" height="675" decoding="async" />
      <div className="scene-header-scrim" aria-hidden="true" />
      <div className="scene-header-copy">{children}</div>
    </header>
  )
}
