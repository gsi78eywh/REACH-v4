import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [user] = useState({ name: 'Kapitan Admin', email: 'admin@barangay.gov.ph', role: 'admin' })
  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
}