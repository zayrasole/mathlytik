import { useState } from 'react'
import { Link, navigate } from '../lib/router.jsx'
import { authClient } from '../lib/auth.js'
import { useAuth } from '../auth/AuthProvider.jsx'
import { Breadcrumbs } from '../components/ui.jsx'
import GoogleSignIn from '../components/GoogleSignIn.jsx'

function errorText(err, L) {
  const code = String(err?.code || err?.error?.code || '').toUpperCase()
  const msg = String(err?.message || err?.error?.message || '').toLowerCase()
  const status = err?.status || err?.statusCode
  if (code.includes('INVALID_EMAIL_OR_PASSWORD') || code.includes('INVALID_PASSWORD') || status === 401 || msg.includes('invalid email or password')) return L.errInvalid
  if (code.includes('USER_ALREADY_EXISTS') || msg.includes('already exists')) return L.errExists
  if (code.includes('PASSWORD_TOO_SHORT') || msg.includes('too short')) return L.errShort
  if (msg.includes('failed to fetch') || msg.includes('network')) return L.errNetwork
  return L.errGeneric
}

export default function AuthPage({ L }) {
  const auth = useAuth()
  const [mode, setMode] = useState(() => (new URLSearchParams(window.location.search).get('mode') === 'signup' ? 'signup' : 'signin'))
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    if (!authClient) return
    setError('')
    if (mode === 'signup' && password.length < 8) {
      setError(L.errShort)
      return
    }
    setPending(true)
    try {
      const res = mode === 'signup'
        ? await authClient.signUp.email({ email: email.trim(), password, name: name.trim() || email.trim().split('@')[0] })
        : await authClient.signIn.email({ email: email.trim(), password })
      if (res?.error) {
        setError(errorText(res.error, L))
        return
      }
      const user = await auth.refresh()
      if (user) navigate('/', { replace: true })
      else setError(L.errGeneric)
    } catch (err) {
      setError(errorText(err, L))
    } finally {
      setPending(false)
    }
  }

  async function doSignOut() {
    setPending(true)
    try {
      await auth.signOut()
    } finally {
      setPending(false)
    }
  }

  const user = auth?.user

  return (
    <section className="auth-wrap">
      <Breadcrumbs items={[{ to: '/?home=1', label: L.home }, { label: L.account }]} />
      <div className="panel auth-card">
        {auth?.loading ? (
          <p className="muted">{L.authWorking}</p>
        ) : user ? (
          <>
            <h1>{L.welcome}{user.name ? `, ${user.name}` : ''}</h1>
            <p className="muted">{L.signedInAs} <strong>{user.email}</strong></p>
            <div className="actions">
              <Link to="/?home=1" className="btn btn-ghost">{L.home}</Link>
              <button type="button" className="btn btn-primary" onClick={doSignOut} disabled={pending}>{L.signOut}</button>
            </div>
          </>
        ) : (
          <>
            <h1>{mode === 'signup' ? L.signUp : L.signIn}</h1>
            <p className="lead">{L.authIntro}</p>

            {!auth?.configured ? (
              <p className="notice" role="status">{L.authUnavailable}</p>
            ) : (
              <>
                <div className="tabs" role="tablist">
                  <button type="button" role="tab" aria-selected={mode === 'signin'} className={mode === 'signin' ? 'tab active' : 'tab'} onClick={() => { setMode('signin'); setError('') }}>{L.signIn}</button>
                  <button type="button" role="tab" aria-selected={mode === 'signup'} className={mode === 'signup' ? 'tab active' : 'tab'} onClick={() => { setMode('signup'); setError('') }}>{L.signUp}</button>
                </div>
                <GoogleSignIn L={L} />
                <div className="divider"><span>{L.orEmail}</span></div>
                <form onSubmit={submit} className="form" noValidate>
                  {mode === 'signup' && (
                    <label>
                      <span>{L.name}</span>
                      <input type="text" autoComplete="name" value={name} onChange={e => setName(e.target.value)} />
                    </label>
                  )}
                  <label>
                    <span>{L.email}</span>
                    <input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} />
                  </label>
                  <label>
                    <span>{L.password}</span>
                    <input
                      type="password"
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                      required
                      minLength={mode === 'signup' ? 8 : undefined}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                    />
                    {mode === 'signup' && <small className="muted">{L.passwordHint}</small>}
                  </label>
                  {error && <p className="feedback bad" role="alert">{error}</p>}
                  <button type="submit" className="btn btn-primary btn-block" disabled={pending || !email || !password}>
                    {pending ? L.authWorking : mode === 'signup' ? L.signUp : L.signIn}
                  </button>
                </form>
                <p className="muted small">
                  {mode === 'signup' ? L.haveAccount : L.noAccount}{' '}
                  <button type="button" className="linklike" onClick={() => { setMode(mode === 'signup' ? 'signin' : 'signup'); setError('') }}>
                    {mode === 'signup' ? L.signIn : L.signUp}
                  </button>
                </p>
              </>
            )}
          </>
        )}
      </div>
    </section>
  )
}
