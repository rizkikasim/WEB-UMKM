const DEV_ADMIN_EMAIL = 'admin@nusantara.local'
const DEV_ADMIN_PASSWORD = 'nusantara-demo-2026'
const DEV_SESSION_KEY = 'nusantara-goods-cms-dev-session'

export function signInLocalDevAdmin(email: string, password: string) {
  if (
    !import.meta.env.DEV ||
    email !== DEV_ADMIN_EMAIL ||
    password !== DEV_ADMIN_PASSWORD
  ) return false

  window.localStorage.setItem(DEV_SESSION_KEY, 'active')
  return true
}

export const localDevAdminEmail = DEV_ADMIN_EMAIL
export const localDevAdminPassword = DEV_ADMIN_PASSWORD
