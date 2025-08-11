const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

export interface Mascota {
  id: string
  nombre: string
  especie: string
  raza: string
  edad: number
  descripcion: string
  ubicacion: string
  imagenes: string[]
  estado: "disponible" | "adoptada" | "pendiente"
  contacto?: {
    telefono: string
    email: string
    refugio: string
  }
}

export interface Evento {
  id: string
  titulo: string
  descripcion: string
  fecha: string
  ubicacion: string
  maxParticipantes: number
  participantesActuales: number
  precio?: number
  categoria: "adopcion" | "entrenamiento" | "salud" | "educacion"
}

export interface Usuario {
  id: string
  nombre: string
  email: string
  telefono?: string
  direccion?: string
  mascotasFavoritas: string[]
}

class ServicioAPI {
  private async solicitud<T>(endpoint: string, opciones?: RequestInit): Promise<T> {
    const respuesta = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...opciones?.headers,
      },
      ...opciones,
    })

    if (!respuesta.ok) {
      throw new Error(`Error de API: ${respuesta.statusText}`)
    }

    return respuesta.json()
  }

  // Endpoints de mascotas
  async obtenerMascotas(): Promise<Mascota[]> {
    return this.solicitud<Mascota[]>("/mascotas")
  }

  async obtenerMascotaPorId(id: string): Promise<Mascota> {
    return this.solicitud<Mascota>(`/mascotas/${id}`)
  }

  async crearMascota(mascota: Omit<Mascota, "id">): Promise<Mascota> {
    return this.solicitud<Mascota>("/mascotas", {
      method: "POST",
      body: JSON.stringify(mascota),
    })
  }

  async actualizarMascota(id: string, mascota: Partial<Mascota>): Promise<Mascota> {
    return this.solicitud<Mascota>(`/mascotas/${id}`, {
      method: "PUT",
      body: JSON.stringify(mascota),
    })
  }

  async eliminarMascota(id: string): Promise<void> {
    return this.solicitud<void>(`/mascotas/${id}`, {
      method: "DELETE",
    })
  }

  // Endpoints de eventos
  async obtenerEventos(): Promise<Evento[]> {
    return this.solicitud<Evento[]>("/eventos")
  }

  async obtenerEventoPorId(id: string): Promise<Evento> {
    return this.solicitud<Evento>(`/eventos/${id}`)
  }

  async crearEvento(evento: Omit<Evento, "id">): Promise<Evento> {
    return this.solicitud<Evento>("/eventos", {
      method: "POST",
      body: JSON.stringify(evento),
    })
  }

  async unirseAEvento(eventoId: string): Promise<void> {
    return this.solicitud<void>(`/eventos/${eventoId}/unirse`, {
      method: "POST",
    })
  }

  // Endpoints de usuarios
  async obtenerUsuario(id: string): Promise<Usuario> {
    return this.solicitud<Usuario>(`/usuarios/${id}`)
  }

  async agregarMascotaFavorita(usuarioId: string, mascotaId: string): Promise<void> {
    return this.solicitud<void>(`/usuarios/${usuarioId}/favoritas`, {
      method: "POST",
      body: JSON.stringify({ mascotaId }),
    })
  }

  async quitarMascotaFavorita(usuarioId: string, mascotaId: string): Promise<void> {
    return this.solicitud<void>(`/usuarios/${usuarioId}/favoritas/${mascotaId}`, {
      method: "DELETE",
    })
  }
}

export const servicioAPI = new ServicioAPI()
