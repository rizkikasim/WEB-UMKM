import { createContext } from 'react'

export type CmsState = {
  documents: Record<string, unknown>
  loading: boolean
  error: string | null
  saveDocument: (key: string, payload: unknown) => Promise<void>
  reload: () => Promise<void>
}

export const CmsContext = createContext<CmsState | null>(null)
