const DEV_SESSION_KEY = 'nusantara-goods-cms-dev-session'
const DEV_DOCUMENTS_KEY = 'nusantara-goods-cms-dev-documents'

export function isLocalDevAdminSession() {
  return import.meta.env.DEV &&
    window.localStorage.getItem(DEV_SESSION_KEY) === 'active'
}

export function clearLocalDevAdminSession() {
  if (import.meta.env.DEV) window.localStorage.removeItem(DEV_SESSION_KEY)
}

export function getLocalDevDocuments() {
  try {
    const saved = window.localStorage.getItem(DEV_DOCUMENTS_KEY)
    if (!saved) return { documents: {} as Record<string, unknown>, error: null }

    const documents: unknown = JSON.parse(saved)
    if (!documents || typeof documents !== 'object' || Array.isArray(documents)) {
      return {
        documents: {} as Record<string, unknown>,
        error: 'Simpanan CMS lokal memiliki format yang tidak valid.',
      }
    }

    return { documents: documents as Record<string, unknown>, error: null }
  } catch (cause) {
    return {
      documents: {} as Record<string, unknown>,
      error: cause instanceof Error ? cause.message : 'Simpanan CMS lokal tidak dapat dibaca.',
    }
  }
}

export function saveLocalDevDocument(key: string, payload: unknown) {
  if (!isLocalDevAdminSession()) {
    throw new Error('Sesi CMS lokal tidak aktif.')
  }

  const current = getLocalDevDocuments()
  if (current.error) throw new Error(current.error)
  const documents = { ...current.documents, [key]: payload }
  window.localStorage.setItem(DEV_DOCUMENTS_KEY, JSON.stringify(documents))
  return documents
}

