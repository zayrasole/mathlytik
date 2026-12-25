import { useState } from 'react'
import { authClient } from '../lib/auth.js'

function googleError(err, L) {
  const code = String(err?.code || err?.error?.code || '').toUpperCase()
  const msg = String(err?.message || err?.error?.message || '').toLowerCase()
  if (code.includes('PROVIDER_NOT_FOUND') || msg.includes('provider not found') || msg.includes('not enabled') || msg.includes('unsupported provider')) return L.googleNotEnabled
  if (msg.includes('failed to fetch') || msg.includes('network')) return L.errNetwork
  return L.googleFailed
}

// Google sign-in through Neon Auth (Google + email only; no other social providers).
export default function GoogleSignIn({ L }) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function go() {
    if (!authClient) {
      setError(L.authUnavailable)
      return
    }
    setPending(true)
    setError('')
    try {
      const res = await authClient.signIn.social({ provider: 'google', callbackURL: window.location.origin })
      if (res?.error) {
        setError(googleError(res.error, L))
        setPending(false)
        return
      }
      const url = res?.data?.url
      if (url) {
        window.location.assign(url)
        return
      }
      // No redirect URL came back: treat as provider not ready rather than failing silently.
      setError(L.googleNotEnabled)
      setPending(false)
    } catch (err) {
      setError(googleError(err, L))
      setPending(false)
    }
  }

  return (
    <div className="google-signin">
      <button type="button" className="btn btn-google btn-block" onClick={go} disabled={pending}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48">
          <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.4 17.7 9.5 24 9.5z" />
          <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z" />
          <path fill="#FBBC05" d="M10.5 28.7c-.5-1.5-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z" />
          <path fill="#34A853" d="M24 48c6.3 0 11.7-2.1 15.6-5.7l-7.7-6c-2.1 1.4-4.8 2.3-7.9 2.3-6.3 0-11.6-3.9-13.5-9.4l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
        </svg>
        <span>{pending ? L.authWorking : L.google}</span>
      </button>
      {error && <p className="feedback bad" role="alert">{error}</p>}
    </div>
  )
}
