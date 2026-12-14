
import { createContext, useContext, useEffect, useState } from 'react'
import { getCurrentUser, login as loginApi, logout as logoutApi } from '../AuthApi.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function checkUser() {
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    checkUser()
  }, [])

  async function login(userData) {
    await loginApi(userData)
    const currentUser = await getCurrentUser()
    setUser(currentUser)
  }

  async function logout() {
    await logoutApi()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
