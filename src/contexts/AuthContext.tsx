import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

interface AuthUser {
  email: string
}

interface AuthContextType {
  user: AuthUser | null
  loading: boolean
  signOut: () => void
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true, signOut: () => {} })

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const authenticated = localStorage.getItem('admin_authenticated')
    if (authenticated === 'true') {
      setUser({ email: 'direncuy@gmail.com' })
    }
    setLoading(false)
  }, [])

  function signOut() {
    localStorage.removeItem('admin_authenticated')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
