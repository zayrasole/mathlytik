import { Link } from '../lib/router.jsx'
import { useAuth } from '../auth/AuthProvider.jsx'
import RouteSwitcher from './RouteSwitcher.jsx'

export default function Layout({ L, country, track, children }) {
  const auth = useAuth()
  const user = auth?.user

  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand" aria-label="Mathlytik">
          <span className="brand-mark" aria-hidden="true">🚆</span>
          <span className="brand-text">
            <strong>Mathlytik</strong>
            <small>{L.tagline}</small>
          </span>
        </Link>
        <div className="topbar-actions">
          <RouteSwitcher L={L} country={country} track={track} />
          {auth?.loading ? null : user ? (
            <Link to="/auth" className="btn btn-ghost btn-user" title={user.email}>
              <span className="avatar" aria-hidden="true">{(user.name || user.email || '?').slice(0, 1).toUpperCase()}</span>
              <span className="user-name">{user.name || user.email}</span>
            </Link>
          ) : (
            <Link to="/auth" className="btn btn-primary btn-sm">{L.signIn}</Link>
          )}
        </div>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">{L.footer}</footer>
    </div>
  )
}
