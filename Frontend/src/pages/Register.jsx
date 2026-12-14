
import { useState } from 'react'
import { register } from '../Api/AuthApi'
import { Link } from 'react-router-dom'

function Register() {
  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    setMessage('')
    setError('')

    try {
      await register({ userName, email, password })

      setMessage('Account succesvol aangemaakt! Je kunt nu inloggen.')
      setUserName('')
      setEmail('')
      setPassword('')
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <span className="hero-label">WORD ONDERDEEL VAN MIJN PORTFOLIO</span>

        <h1>Account aanmaken</h1>
        <p className="auth-description">
          Maak een account aan om in te loggen op het portfolio.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="userName">Gebruikersnaam</label>
            <input
              id="userName"
              autoComplete="username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Kies een gebruikersnaam"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="email">E-mailadres</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="naam@voorbeeld.nl"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="password">Wachtwoord</label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Kies een wachtwoord"
              required
              minLength={8}
            />
          </div>

          <p className="password-hint">
            Je wachtwoord moet minimaal 8 tekens bevatten.
            Gebruik ook een hoofdletter, kleine letter, cijfer en speciaal teken.
          </p>

          {message && (
            <p className="feedback-message" role="status">
              {message}
            </p>
          )}

          {error && (
            <p className="feedback-error" role="alert">
              {error}
            </p>
          )}

          <button className="auth-submit" type="submit">
            Account aanmaken
          </button>
        </form>

        <p className="auth-footer">
          Heb je al een account? <Link to="/login">Inloggen</Link>
        </p>
      </section>
    </main>
  )
}

export default Register