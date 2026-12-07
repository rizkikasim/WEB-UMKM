import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { CmsContext } from './context'
import {
  getLocalDevDocuments,
  isLocalDevAdminSession,
  saveLocalDevDocument,
} from './devAuth'
import { supabase } from './supabase'
import { useAdminAuth } from './useAdminAuth'

export function CmsProvider({ children }: { children: ReactNode }) {
  const { localDev, session, loading: authLoading } = useAdminAuth()
  const [initialLocalData] = useState(() =>
    localDev ? getLocalDevDocuments() : null,
  )
  const [documents, setDocuments] = useState<Record<string, unknown>>(
    initialLocalData?.documents ?? {},
  )
  const [cmsLoading, setLoading] = useState(Boolean(supabase) && !initialLocalData)
  const loading = localDev || (import.meta.env.DEV && !session) ? false : cmsLoading
  const [error, setError] = useState<string | null>(
    initialLocalData?.error ??
      (supabase ? null : 'Konfigurasi Supabase belum lengkap. Periksa VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.'),
  )

  useEffect(() => {
    if (localDev) return

    if (import.meta.env.DEV) {
      if (authLoading) return
      if (!session) return
    }

    if (!supabase) return

    let active = true
    void (async () => {
      try {
        const { data, error: queryError } = await supabase
          .from('cms_documents')
          .select('key, payload')
        if (!active) return
        if (queryError) {
          setError(queryError.message)
          setLoading(false)
          return
        }
        setDocuments(Object.fromEntries(data.map(({ key, payload }) => [key, payload])))
        setError(null)
        setLoading(false)
      } catch (cause) {
        if (!active) return
        setError(cause instanceof Error ? cause.message : 'Konten Supabase tidak dapat dimuat.')
        setLoading(false)
      }
    })()
    return () => {
      active = false
    }
  }, [authLoading, localDev, session])

  const reload = useCallback(async () => {
    if (isLocalDevAdminSession()) {
      const localData = getLocalDevDocuments()
      setDocuments(localData.documents)
      setError(localData.error)
      setLoading(false)
      return
    }
    if (import.meta.env.DEV && !session) {
      setDocuments({})
      setError(null)
      setLoading(false)
      return
    }
    if (!supabase) {
      setError('Konfigurasi Supabase belum lengkap.')
      return
    }
    setLoading(true)
    try {
      const { data, error: queryError } = await supabase
        .from('cms_documents')
        .select('key, payload')

      if (queryError) {
        setError(queryError.message)
        setLoading(false)
        return
      }

      setDocuments(Object.fromEntries(data.map(({ key, payload }) => [key, payload])))
      setError(null)
      setLoading(false)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Konten Supabase tidak dapat dimuat.')
      setLoading(false)
    }
  }, [session])

  const saveDocument = useCallback(async (key: string, payload: unknown) => {
    if (isLocalDevAdminSession()) {
      setDocuments(saveLocalDevDocument(key, payload))
      setError(null)
      return
    }
    if (!supabase) {
      throw new Error('Konfigurasi Supabase belum lengkap.')
    }
    const { error: saveError } = await supabase
      .from('cms_documents')
      .upsert({ key, payload, updated_at: new Date().toISOString() })

    if (saveError) throw saveError
    setDocuments((current) => ({ ...current, [key]: payload }))
  }, [])

  const value = useMemo(
    () => ({ documents, loading, error, saveDocument, reload }),
    [documents, loading, error, saveDocument, reload],
  )

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>
}
