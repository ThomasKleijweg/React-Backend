const API_URL = '/Account'

// Registreren van een nieuwe gebruiker
export async function register(userData) {
  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
    credentials: 'include',
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      data?.title || data?.message || 'Registreren is mislukt.'
    )
  }

  return data
}

// Inloggen van een gebruiker
export async function login(userData) {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error('Gebruikersnaam of wachtwoord is onjuist.')
  }

  return response.json().catch(() => null)
}

// Uitloggen van een gebruiker
export async function logout() {
  const response = await fetch(`${API_URL}/logout`, {
    method: 'POST',
    credentials: 'include',
  })

  if (!response.ok) {
    throw new Error('Uitloggen is mislukt.')
  }

  return response.json().catch(() => null)
}

// Controleren wie momenteel is ingelogd
export async function getCurrentUser() {
  const response = await fetch(`${API_URL}/me`, {
    credentials: 'include',
  })

  if (response.status === 401) {
    return null
  }

  if (!response.ok) {
    throw new Error('Gebruiker ophalen is mislukt.')
  }

  return response.json()
}
