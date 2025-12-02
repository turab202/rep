import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
  }, [token])

  const login = async (email, password) => {
    try {
      // Mock API call
      const response = await mockLoginAPI(email, password)
      setToken(response.token)
      setUser(response.user)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const register = async (userData) => {
    try {
      // Mock API call
      const response = await mockRegisterAPI(userData)
      setToken(response.token)
      setUser(response.user)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Mock API functions
async function mockLoginAPI(email, password) {
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  if (email === 'demo@example.com' && password === 'password') {
    return {
      token: 'mock-jwt-token-12345',
      user: {
        id: 1,
        name: 'Demo User',
        email: 'demo@example.com',
        role: 'user'
      }
    }
  }
  throw new Error('Invalid email or password')
}

async function mockRegisterAPI(userData) {
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  if (userData.email && userData.password) {
    return {
      token: 'mock-jwt-token-12345',
      user: {
        id: Date.now(),
        ...userData
      }
    }
  }
  throw new Error('Registration failed')
}