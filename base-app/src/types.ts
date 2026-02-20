export type AuthState = {
  isAuthenticated: boolean
  user: { name: string } | null
}

export type MicroFrontendProps = {
  auth: AuthState
  onLogin: (name: string) => void
  onLogout: () => void
}
