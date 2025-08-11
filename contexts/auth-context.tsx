"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { apiService, type Usuario } from "@/lib/api-service"

interface AuthContextType {
  user: Usuario | null
  login: (email: string, password: string) => Promise<void>
  register: (userData: Omit<Usuario, "_id">) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  clearError: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const initAuth = async () => {
      if (apiService.isAuthenticated()) {
        try {
          const userData = await apiService.getProfile()
          setUser(userData)
        } catch (error: any) {
          console.error("Error al obtener perfil:", error)
          apiService.logout()
          setError("Sesión expirada. Por favor, inicia sesión nuevamente.")
        }
      }
      setIsLoading(false)
    }

    initAuth()
  }, [])

  const login = async (email: string, clave: string) => {
    try {
      setError(null)
      setIsLoading(true)
      await apiService.login(email, clave)
      const userData = await apiService.getProfile()
      setUser(userData)
    } catch (error: any) {
      setError(error.message || "Error al iniciar sesión")
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (userData: Omit<Usuario, "_id">) => {
    try {
      setError(null)
      setIsLoading(true)
      await apiService.register(userData)
      await login(userData.email, userData.clave!)
    } catch (error: any) {
      setError(error.message || "Error al registrar usuario")
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    apiService.logout()
    setUser(null)
    setError(null)
  }

  const clearError = () => {
    setError(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isLoading,
        error,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
