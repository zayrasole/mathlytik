import { createAuthClient } from '@neon/auth'
import { BetterAuthReactAdapter } from '@neon/auth/react/adapters'

// Public Neon Auth URL, provided by Vercel as VITE_NEON_AUTH_URL.
// Never hardcode the URL here. If it is missing (e.g. local dev), the app still
// runs and the sign-in page shows an "unavailable" message instead of crashing.
const rawUrl = import.meta.env.VITE_NEON_AUTH_URL
const authUrl = typeof rawUrl === 'string' ? rawUrl.trim() : ''

function buildClient() {
  if (!authUrl) return null
  try {
    return createAuthClient(authUrl, { adapter: BetterAuthReactAdapter() })
  } catch (err) {
    console.warn('[Mathlytik] Neon Auth client could not be created.', err)
    return null
  }
}

export const authClient = buildClient()
export const authConfigured = Boolean(authClient)
