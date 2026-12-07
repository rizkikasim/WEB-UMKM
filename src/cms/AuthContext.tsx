import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { Session } from '@supabase/supabase-js'
import { AuthContext } from './auth-state'
import {
  clearLocalDevAdminSession,
  isLocalDevAdminSession,
} from './devAuth'
import { supabase } from './supabase'

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [localDev, setLocalDev] = useState(isLocalDevAdminSession)
  const [session, setSession] = useState<Session | null>(null)
  const [isAdmin, setIsAdmin] = useState(isLocalDevAdminSession)
  const [loading, setLoading] = useState(Boolean(supabase) && !isLocalDevAdminSession())
  const [error, setError] = useState<string | null>(
    supabase || import.meta.env.DEV ? null : 'Konfigurasi Supabase belum lengkap.',
  )

  const checkSession = useCallback(async (nextSession: Session | null) => {
    setSession(nextSession)
    setIsAdmin(false)
    setError(null)
    if (!nextSession) {
      setLoading(false)
      return
    }
    if (!supabase) {
      setError('Konfigurasi Supabase belum lengkap.')
      setLoading(false)
      return
    }

    setLoading(true)
    try {
      const { data, error: adminError } = await supabase
        .from('cms_admins')
        .select('user_id')
        .eq('user_id', nextSession.user.id)
        .maybeSingle()

      if (adminError) {
        setError(adminError.message)
        setLoading(false)
        return
      }
      setIsAdmin(Boolean(data))
      setLoading(false)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Status admin tidak dapat diperiksa.')
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!supabase || localDev) return
    let active = true
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return
      if (sessionError) {
        setError(sessionError.message)
        setLoading(false)
        return
      }
      void checkSession(data.session)
    }).catch((cause: unknown) => {
      if (!active) return
      setError(cause instanceof Error ? cause.message : 'Sesi Supabase tidak dapat diperiksa.')
      setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      window.setTimeout(() => {
        if (active) void checkSession(nextSession)
      }, 0)
    })
    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [checkSession, localDev])

  const devSignIn = useCallback(async (email: string, password: string) => {
    if (!import.meta.env.DEV) return false
    const { signInLocalDevAdmin } = await import('./devCredentials')
    const signedIn = signInLocalDevAdmin(email, password)
    if (!signedIn) return false
    setLocalDev(true)
    setSession(null)
    setIsAdmin(true)
    setLoading(false)
    setError(null)
    return true
  }, [])

  const signOut = useCallback(async () => {
    if (localDev) {
      clearLocalDevAdminSession()
      setLocalDev(false)
      setSession(null)
      setIsAdmin(false)
      setLoading(Boolean(supabase))
      setError(null)
      return
    }
    if (!supabase) throw new Error('Konfigurasi Supabase belum lengkap.')
    const { error: signOutError } = await supabase.auth.signOut()
    if (signOutError) throw signOutError
  }, [localDev])

  const value = useMemo(
    () => ({
      session,
      userEmail: localDev ? 'Akun demo lokal' : session?.user.email ?? null,
      isAdmin,
      localDev,
      loading,
      error,
      devSignIn,
      signOut,
    }),
    [session, isAdmin, localDev, loading, error, devSignIn, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
