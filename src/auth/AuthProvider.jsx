import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { authClient, authConfigured } from '../lib/auth.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, loading: authConfigured })

  const refresh = useCallback(async () => {
    if (!authClient) {
      setState({ user: null, loading: false })
      return null
    }
    try {
      const { data } = await authClient.getSession()
      const user = data?.user ?? null
      setState({ user, loading: false })
      return user
    } catch {
      setState({ user: null, loading: false })
      return null
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  // Keep the header in sync when the tab regains focus (e.g. after OAuth popup).
  useEffect(() => {
    if (!authClient) return undefined
    const onFocus = () => refresh()
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [refresh])

  async function signOut() {
    if (!authClient) return
    try {
      await authClient.signOut()
    } finally {
      await refresh()
    }
  }

  return (
    <AuthContext.Provider value={{ ...state, configured: authConfigured, refresh, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
