import { createContext } from 'react'
import type { Session } from '@supabase/supabase-js'

export type AuthState = {
  session: Session | null
  userEmail: string | null
  isAdmin: boolean
  localDev: boolean
  loading: boolean
  error: string | null
  devSignIn: (email: string, password: string) => Promise<boolean>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthState | null>(null)
