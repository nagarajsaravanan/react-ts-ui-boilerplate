import { useCallback, type ReactNode } from 'react'
import { useLocalStorage } from '@/hooks'
import type { User } from '@/types/common.types'
import { AuthContext } from './auth.context'

const AUTH_USER_KEY = 'app_auth_user'
const AUTH_TOKEN_KEY = 'app_auth_token'

export interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser, removeUser] = useLocalStorage<User | null>(AUTH_USER_KEY, null)
  const [token, setToken, removeToken] = useLocalStorage<string | null>(AUTH_TOKEN_KEY, null)

  const login = useCallback(
    (nextUser: User, nextToken: string) => {
      setUser(nextUser)
      setToken(nextToken)
    },
    [setUser, setToken]
  )

  const logout = useCallback(() => {
    removeUser()
    removeToken()
  }, [removeUser, removeToken])

  const updateUser = useCallback(
    (updates: Partial<User>) => {
      setUser((prev) => (prev ? { ...prev, ...updates } : prev))
    },
    [setUser]
  )

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(user && token),
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
