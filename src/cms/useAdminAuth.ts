import { useContext } from 'react'
import { AuthContext } from './auth-state'

export function useAdminAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAdminAuth harus digunakan di dalam AdminAuthProvider.')
  return value
}
