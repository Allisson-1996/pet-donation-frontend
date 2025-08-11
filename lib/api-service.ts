import { mockMascotas, mockUsuario } from "./mock-data"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api"

export interface Usuario {
  _id?: string
  email: string
  nombre: string
  telefono?: string
  clave?: string
}

export interface Mascota {
  _id?: string
  nombre: string
  tipo: string
  raza: string
  edad: number
  descripcion: string
  adoptado: boolean
  imagen?: string
  createdAt?: string
  updatedAt?: string
}

export interface LoginResponse {
  msg: string
  token: string
}

export interface ApiError {
  error: string
}

class ApiService {
  private isOfflineMode = true // Empezar en modo offline por defecto
  private offlineData = [...mockMascotas]

  constructor() {
    // Intentar determinar el modo al inicializar
    this.initializeMode()
  }

  private async initializeMode() {
    try {
      // Intentar una conexión rápida al inicializar
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 3000) // 3 segundos timeout

      const response = await fetch(`${API_BASE_URL}/health`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log("✅ Backend conectado:", data)
      this.isOfflineMode = false
    } catch (error) {
      console.error("⚠️ Backend no disponible, usando modo offline:", error)
      this.isOfflineMode = true
    }
  }

  private getAuthHeaders() {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    }
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<T> {
    // Si ya estamos en modo offline, ir directamente al manejo offline
    if (this.isOfflineMode) {
      console.log(`🔄 Usando modo offline para: ${endpoint}`)
      return this.handleOfflineRequest<T>(endpoint, options)
    }

    try {
      console.log(`🔄 Petición API: ${options?.method || "GET"} ${API_BASE_URL}${endpoint}`)

      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 segundos timeout

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: this.getAuthHeaders(),
        signal: controller.signal,
        ...options,
      })

      clearTimeout(timeoutId)

      // Verificar si la respuesta es exitosa
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: `HTTP ${response.status}` }))
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log(`✅ Respuesta API exitosa:`, data)
      this.isOfflineMode = false
      return data
    } catch (error) {
      console.error("❌ Error en petición API:", error)

      // Cambiar a modo offline automáticamente cuando hay errores de conexión
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          console.warn("🔄 Timeout de petición, cambiando a modo offline")
        } else if (error.message.includes("fetch") || error.message.includes("Failed to fetch")) {
          console.warn("🔄 Error de red, cambiando a modo offline")
        } else {
          console.warn("🔄 Error de API, cambiando a modo offline:", error.message)
        }
      }

      this.isOfflineMode = true
      return this.handleOfflineRequest<T>(endpoint, options)
    }
  }

  private async handleOfflineRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
    console.log(`🔄 Petición offline: ${options?.method || "GET"} ${endpoint}`)

    // Simular delay de red
    await new Promise((resolve) => setTimeout(resolve, 500))

    const method = options?.method || "GET"

    if (endpoint === "/mascotas") {
      if (method === "GET") {
        console.log(`✅ Devolviendo ${this.offlineData.length} mascotas desde datos offline`)
        return this.offlineData as T
      }
      if (method === "POST") {
        const newMascota = JSON.parse(options?.body as string)
        const mascota: Mascota = {
          ...newMascota,
          _id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        this.offlineData.push(mascota)
        console.log(`✅ Mascota creada en modo offline:`, mascota)
        return mascota as T
      }
    }

    if (endpoint.startsWith("/mascotas/")) {
      const id = endpoint.split("/")[2]
      const index = this.offlineData.findIndex((m) => m._id === id)

      if (method === "PUT" && index !== -1) {
        const updates = JSON.parse(options?.body as string)
        this.offlineData[index] = {
          ...this.offlineData[index],
          ...updates,
          updatedAt: new Date().toISOString(),
        }
        console.log(`✅ Mascota actualizada en modo offline:`, this.offlineData[index])
        return this.offlineData[index] as T
      }

      if (method === "DELETE" && index !== -1) {
        const deleted = this.offlineData.splice(index, 1)[0]
        console.log(`✅ Mascota eliminada en modo offline:`, deleted)
        return {} as T
      }

      if (method === "GET" && index !== -1) {
        console.log(`✅ Mascota encontrada en modo offline:`, this.offlineData[index])
        return this.offlineData[index] as T
      }
    }

    if (endpoint === "/usuarios/login") {
      const { email, clave } = JSON.parse(options?.body as string)
      if (email === "admin@petadopt.com" && clave === "admin123") {
        const token = "offline-token-" + Date.now()
        if (typeof window !== "undefined") {
          localStorage.setItem("token", token)
        }
        console.log(`✅ Login exitoso en modo offline`)
        return { msg: "Login exitoso (modo offline)", token } as T
      }
      throw new Error("Credenciales incorrectas")
    }

    if (endpoint === "/usuarios/register") {
      const userData = JSON.parse(options?.body as string)
      const newUser = { ...userData, _id: Date.now().toString() }
      console.log(`✅ Usuario registrado en modo offline:`, newUser)
      return newUser as T
    }

    if (endpoint === "/usuarios/profile") {
      console.log(`✅ Devolviendo perfil en modo offline:`, mockUsuario)
      return mockUsuario as T
    }

    console.warn(`⚠️ Endpoint ${endpoint} no disponible en modo offline`)
    throw new Error(`Endpoint ${endpoint} no disponible en modo offline`)
  }

  // Autenticación
  async register(usuario: Omit<Usuario, "_id">): Promise<Usuario> {
    return this.request<Usuario>("/usuarios/register", {
      method: "POST",
      body: JSON.stringify(usuario),
    })
  }

  async login(email: string, clave: string): Promise<LoginResponse> {
    const response = await this.request<LoginResponse>("/usuarios/login", {
      method: "POST",
      body: JSON.stringify({ email, clave }),
    })

    if (response.token && typeof window !== "undefined") {
      localStorage.setItem("token", response.token)
    }

    return response
  }

  async getProfile(): Promise<Usuario> {
    return this.request<Usuario>("/usuarios/profile")
  }

  logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token")
    }
  }

  isAuthenticated(): boolean {
    if (typeof window === "undefined") return false
    const token = localStorage.getItem("token")
    if (!token) return false

    // En modo offline, aceptar tokens offline
    if (token.startsWith("offline-token-") || token.startsWith("demo-jwt-token-")) return true

    try {
      // Verificar si el token no ha expirado (básico)
      const payload = JSON.parse(atob(token.split(".")[1]))
      const now = Date.now() / 1000
      return payload.exp > now
    } catch {
      return false
    }
  }

  // Mascotas CRUD
  async getMascotas(): Promise<Mascota[]> {
    return this.request<Mascota[]>("/mascotas")
  }

  async getMascota(id: string): Promise<Mascota> {
    return this.request<Mascota>(`/mascotas/${id}`)
  }

  async createMascota(mascota: Omit<Mascota, "_id" | "createdAt" | "updatedAt">): Promise<Mascota> {
    return this.request<Mascota>("/mascotas", {
      method: "POST",
      body: JSON.stringify(mascota),
    })
  }

  async updateMascota(
    id: string,
    mascota: Partial<Omit<Mascota, "_id" | "createdAt" | "updatedAt">>,
  ): Promise<Mascota> {
    return this.request<Mascota>(`/mascotas/${id}`, {
      method: "PUT",
      body: JSON.stringify(mascota),
    })
  }

  async deleteMascota(id: string): Promise<void> {
    return this.request<void>(`/mascotas/${id}`, {
      method: "DELETE",
    })
  }

  // Método para verificar conexión con el backend
  async healthCheck(): Promise<{ status: string; url?: string; mode?: string }> {
    try {
      console.log(`🏥 Health Check: ${API_BASE_URL}/health`)
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000)

      const response = await fetch(`${API_BASE_URL}/health`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      this.isOfflineMode = false
      return { status: "ok", url: API_BASE_URL, mode: "online", ...data }
    } catch (error) {
      console.error("❌ Error en health check:", error)
      this.isOfflineMode = true
      return { status: "error", url: API_BASE_URL, mode: "offline" }
    }
  }

  getMode(): "online" | "offline" {
    return this.isOfflineMode ? "offline" : "online"
  }

  // Método para forzar reconexión
  async forceReconnect(): Promise<boolean> {
    console.log("🔄 Intentando reconectar...")
    try {
      const result = await this.healthCheck()
      if (result.status === "ok") {
        console.log("✅ Reconexión exitosa")
        return true
      }
      return false
    } catch (error) {
      console.error("❌ Error en reconexión:", error)
      return false
    }
  }
}

export const apiService = new ApiService()
