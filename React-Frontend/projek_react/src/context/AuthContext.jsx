import React, { createContext, useState, useContext, useEffect } from 'react'
import { adminUser } from '../data/books'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in from localStorage
    const savedUser = localStorage.getItem('bookCatalog_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = (credentials) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (credentials.email === adminUser.email && credentials.password === adminUser.password) {
          const userData = { ...adminUser }
          setUser(userData)
          localStorage.setItem('bookCatalog_user', JSON.stringify(userData))
          resolve({ success: true })
        } else {
          resolve({ success: false, error: 'Invalid credentials' })
        }
      }, 1000) // Simulate API call
    })
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('bookCatalog_user')
  }

  const value = {
    user,
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}