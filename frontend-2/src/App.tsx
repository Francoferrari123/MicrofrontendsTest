import { useState } from 'react'
import SharedBadge from 'base-app/SharedBadge'
import './App.css'

type AuthState = {
  isAuthenticated: boolean
  user: { name: string } | null
}

type MicroFrontendProps = {
  auth: AuthState
  onLogin: (name: string) => void
  onLogout: () => void
}

const defaultAuth: AuthState = {
  isAuthenticated: false,
  user: null,
}

function App(props: Partial<MicroFrontendProps>) {
  const [localAuth, setLocalAuth] = useState<AuthState>(defaultAuth)
  const [loginName, setLoginName] = useState('Jordan')

  const auth = props.auth ?? localAuth
  const onLogin =
    props.onLogin ??
    ((name: string) => {
      setLocalAuth({
        isAuthenticated: true,
        user: { name: name.trim() || 'Guest' },
      })
    })
  const onLogout = props.onLogout ?? (() => setLocalAuth(defaultAuth))

  return (
    <section className="shared-card">
      <div className="shared-grid">
        <header>
          <h2 className="shared-title">Frontend 2</h2>
          <p className="shared-muted">
            This microfrontend shows customer analytics using the same auth
            session.
          </p>
        </header>

        <SharedBadge
          title="Base app component"
          detail={
            auth.isAuthenticated
              ? `Analytics synced for ${auth.user?.name ?? 'Guest'}.`
              : 'Sign in to sync analytics with the base app.'
          }
        />

        <div className="mf-banner mf-two">
          <span className="shared-pill">Analytics</span>
          <span className="mf-highlight">
            {auth.isAuthenticated
              ? `${auth.user?.name}'s dashboard is synced.`
              : 'Sign in to view customer metrics.'}
          </span>
        </div>

        <div className="shared-grid mf-grid">
          <div className="shared-stat">
            <span className="shared-muted">Active users</span>
            <strong>2,145</strong>
          </div>
          <div className="shared-stat">
            <span className="shared-muted">NPS score</span>
            <strong>52</strong>
          </div>
          <div className="shared-stat">
            <span className="shared-muted">Churn risk</span>
            <strong>Low</strong>
          </div>
        </div>

        <div className="mf-actions">
          {auth.isAuthenticated ? (
            <button className="shared-button secondary" onClick={onLogout}>
              Sign out
            </button>
          ) : (
            <>
              <input
                className="shared-input"
                value={loginName}
                onChange={(event) => setLoginName(event.target.value)}
                placeholder="Your name"
              />
              <button
                className="shared-button"
                onClick={() => onLogin(loginName)}
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default App
