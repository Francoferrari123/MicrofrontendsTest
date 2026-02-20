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
  const [loginName, setLoginName] = useState('Casey')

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
          <h2 className="shared-title">Frontend 1</h2>
          <p className="shared-muted">
            This microfrontend consumes shared auth and shared styles from the
            base app.
          </p>
        </header>

        <SharedBadge
          title="Base aped component"
          detail={
            auth.isAuthenticated
              ? `Linked to the base session as ${auth.user?.name ?? 'Guest'}.`
              : 'Sign in to share the base session.'
          }
        />

        <div className="mf-banner mf-one">
          <span className="shared-pill">Inventory</span>
          <span className="mf-highlight">
            {auth.isAuthenticated
              ? `Welcome back, ${auth.user?.name}.`
              : 'Sign in to unlock inventory actions.'}
          </span>
        </div>

        <div className="shared-grid mf-grid button">
          <div className="shared-stat">
            <span className="shared-muted">Stock alerts</span>
            <strong>12</strong>
          </div>
          <div className="shared-stat">
            <span className="shared-muted">Open tickets</span>
            <strong>4</strong>
          </div>
          <div className="shared-stat">
            <span className="shared-muted">Fulfillment SLA</span>
            <strong>98%</strong>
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
