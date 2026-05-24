import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { useAuth } from '../../context/AuthContext'
import { registerUser } from '../../services/gorestApi'

const INITIAL_FORM = {
  name: '',
  email: '',
  gender: 'male',
  homeCountry: '',
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function Register() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const { setSession } = useAuth()
  const navigate = useNavigate()

  function updateField(field, value) {
    setForm((currentForm) => ({
      ...currentForm,
      [field]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!form.name.trim() || !form.email.trim() || !form.homeCountry.trim()) {
      setError('Name, email, and home country are required.')
      return
    }

    if (!isValidEmail(form.email.trim())) {
      setError('Enter a valid email address.')
      return
    }

    setLoading(true)

    try {
      const user = await registerUser(form)
      setSession(user)
      setSuccess('Registration complete.')
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel register-panel">
        <div className="auth-copy">
          <p className="eyebrow">New profile</p>
          <h1>Create your traveler account.</h1>
          <p>
            Registration posts to GoRest when a token is configured. Without a token, the app uses
            a local demo profile so the full Member 1 flow still runs.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div>
            <h2>Register</h2>
            <p className="muted-text">Name, email, gender, and home country are saved to session.</p>
          </div>

          <label htmlFor="register-name">Name</label>
          <input
            id="register-name"
            type="text"
            value={form.name}
            onChange={(event) => updateField('name', event.target.value)}
            placeholder="Amina Traveler"
            autoComplete="name"
          />

          <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
            type="email"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder="name@example.com"
            autoComplete="email"
          />

          <label htmlFor="register-gender">Gender</label>
          <select
            id="register-gender"
            value={form.gender}
            onChange={(event) => updateField('gender', event.target.value)}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <label htmlFor="register-home">Home country</label>
          <input
            id="register-home"
            type="text"
            value={form.homeCountry}
            onChange={(event) => updateField('homeCountry', event.target.value)}
            placeholder="Palestine"
            autoComplete="country-name"
          />

          {error && <p className="form-message error-text">{error}</p>}
          {success && <p className="form-message success-text">{success}</p>}

          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create account'}
          </button>

          <p className="auth-switch">
            Already registered? <Link to="/login">Login</Link>
          </p>
        </form>
      </section>
    </main>
  )
}

export default Register
