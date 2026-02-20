import { Component, Suspense, lazy, type ReactNode, useState } from 'react'
import './App.css'
import type { AuthState, MicroFrontendProps } from './types'

const Frontend1 = lazy(() => import('frontend1/App'))
const Frontend2 = lazy(() => import('frontend2/App'))

type SelectedApp = 'frontend-1' | 'frontend-2'

const defaultAuth: AuthState = {
  isAuthenticated: false,
  user: null,
}

type ErrorBoundaryProps = {
  children: ReactNode
  selectedApp: SelectedApp
}

type ErrorBoundaryState = {
  hasError: boolean
  message: string | null
}

class RemoteErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: null,
  }

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      message: error.message,
    }
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (prevProps.selectedApp !== this.props.selectedApp && this.state.hasError) {
      this.setState({ hasError: false, message: null })
    }
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    const selected =
      this.props.selectedApp === 'frontend-1' ? 'frontend-1' : 'frontend-2'
    const port = this.props.selectedApp === 'frontend-1' ? '5003' : '5004'

    return (
      <div className="shared-card shared-grid">
        <h2 className="shared-title">Unable to load {selected}</h2>
        <p className="shared-muted">
          We could not fetch the remote module. Make sure the microfrontend dev
          server is running at http://localhost:{port}.
        </p>
        {this.state.message ? (
          <p className="shared-muted">Error: {this.state.message}</p>
        ) : null}
      </div>
    )
  }
}

function App() {
  const [selectedApp, setSelectedApp] = useState<SelectedApp>('frontend-1')
  const [auth, setAuth] = useState<AuthState>(defaultAuth)
  const [loginName, setLoginName] = useState('Franco')

  const handleLogin = (name: string) => {
    setAuth({
      isAuthenticated: true,
      user: { name: name.trim() || 'Guest' },
    })
  }

  const handleLogout = () => {
    setAuth(defaultAuth)
  }

  const sharedProps: MicroFrontendProps = {
    auth,
    onLogin: handleLogin,
    onLogout: handleLogout,
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-name">Base App</span>
          <span className="shared-pill">Auth + Styles</span>
        </div>

        <label className="selector">
          <span className="selector-label">Select microfrontend</span>
          <select
            className="shared-input"
            value={selectedApp}
            onChange={(event) => setSelectedApp(event.target.value as SelectedApp)}
          >
            <option value="frontend-1">Frontend 1</option>
            <option value="frontend-2">Frontend 2</option>
          </select>
        </label>

        <div className="auth-panel">
          {auth.isAuthenticated ? (
            <>
              <span className="shared-pill">Signed in as {auth.user?.name}</span>
              <button className="shared-button secondary" onClick={handleLogout}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <input
                className="shared-input"
                value={loginName}
                onChange={(event) => setLoginName(event.target.value)}
                placeholder="Your name"
                aria-label="Your name"
              />
              <button
                className="shared-button"
                onClick={() => handleLogin(loginName)}
              >
                Sign in
              </button>
            </>
          )}
        </div>
      </header>

      <main className="app-main">
        <RemoteErrorBoundary selectedApp={selectedApp}>
          <Suspense fallback={<div className="shared-card">Loading...</div>}>
            {selectedApp === 'frontend-1' ? (
              <Frontend1 {...sharedProps} />
            ) : (
              <Frontend2 {...sharedProps} />
            )}
          </Suspense>
        </RemoteErrorBoundary>
      </main>
    </div>
  )
}

export default App
