import { useState } from 'react'
import { useAuth } from '../Api/auth/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const [userName, setUserName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    try {
      await login({ userName, password })
      navigate('/')
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <span className="hero-label">WELKOM TERUG</span>

        <h1>Inloggen</h1>
        <p className="auth-description">
          Log in op je account om toegang te krijgen tot je portfolio.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="userName">Gebruikersnaam</label>
            <input
              id="userName"
              autoComplete="username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Je gebruikersnaam"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="password">Wachtwoord</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Je wachtwoord"
              required
            />
          </div>

          {error && (
            <p className="feedback-error" role="alert">
              {error}
            </p>
          )}

          <button className="auth-submit" type="submit">
            Inloggen
          </button>
        </form>

        <p className="auth-footer">
          Nog geen account? <Link to="/register">Account aanmaken</Link>
        </p>
      </section>
    </main>
  )
}

export default Login