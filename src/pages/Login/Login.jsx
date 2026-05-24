import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { useAuth } from '../../context/AuthContext'
import { findUserByEmail } from '../../services/gorestApi'

function Login() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { setSession } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!email.trim()) {
      setError('Enter your email address.')
      return
    }

    setLoading(true)

    try {
      const user = await findUserByEmail(email)

      if (!user) {
        setError('This email is not registered.')
        return
      }

      setSession(user)
      navigate(location.state?.from || '/dashboard', { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-copy">
          <p className="eyebrow">Welcome back</p>
          <h1>Sign in before you fly.</h1>
          <p>
            Use the email connected to your GoRest traveler profile. Sessions are saved locally
            so refreshes keep you inside the dashboard.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div>
            <h2>Login</h2>
            <p className="muted-text">Email lookup only. No password is stored for this project.</p>
          </div>

          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
            autoComplete="email"
          />

          {error && <p className="form-message error-text">{error}</p>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Checking...' : 'Login'}
          </button>

          <p className="auth-switch">
            New traveler? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </section>
    </main>
  )
}

export default Login
