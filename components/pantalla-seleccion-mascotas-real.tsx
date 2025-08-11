"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Heart, MapPin, Calendar } from "lucide-react"
import Image from "next/image"
import { apiService, type Mascota } from "@/lib/api-service"

interface PantallaSeleccionMascotasRealProps {
  onNavegar: (pantalla: "bienvenida" | "seleccion" | "eventos") => void
}

export function PantallaSeleccionMascotasReal({ onNavegar }: PantallaSeleccionMascotasRealProps) {
  const [mascotaActual, setMascotaActual] = useState(0)
  const [mascotas, setMascotas] = useState<Mascota[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  // Imágenes por defecto según el tipo
  const getImagenPorTipo = (tipo: string) => {
    switch (tipo.toLowerCase()) {
      case "perro":
        return "/images/golden-puppy-1.jpg"
      case "gato":
        return "/images/cat-1.jpg"
      default:
        return "/images/golden-puppy-2.jpg"
    }
  }

  const getColorPorTipo = (tipo: string) => {
    switch (tipo.toLowerCase()) {
      case "perro":
        return "from-orange-200 via-orange-300 to-peach-300"
      case "gato":
        return "from-pink-200 via-rose-300 to-purple-300"
      case "conejo":
        return "from-emerald-200 via-green-300 to-teal-300"
      case "ave":
        return "from-sky-200 via-blue-300 to-indigo-300"
      default:
        return "from-gray-200 via-gray-300 to-slate-300"
    }
  }

  const getEmojiPorTipo = (tipo: string) => {
    switch (tipo.toLowerCase()) {
      case "perro":
        return "🐕"
      case "gato":
        return "🐱"
      case "conejo":
        return "🐰"
      case "ave":
        return "🐦"
      default:
        return "🐾"
    }
  }

  useEffect(() => {
    loadMascotas()
  }, [])

  const loadMascotas = async () => {
    try {
      setIsLoading(true)
      setError("")

      console.log("🔄 Cargando mascotas...")
      const data = await apiService.getMascotas()
      console.log("✅ Mascotas cargadas:", data)

      // Filtrar solo mascotas disponibles para adopción
      const mascotasDisponibles = data.filter((mascota) => !mascota.adoptado)
      setMascotas(mascotasDisponibles)

      console.log(`📊 ${mascotasDisponibles.length} mascotas disponibles de ${data.length} totales`)

      // Si estamos en modo offline, mostrar un mensaje informativo
      if (apiService.getMode() === "offline") {
        console.log("ℹ️ Funcionando en modo demo con datos de prueba")
      }
    } catch (err: any) {
      console.error("❌ Error cargando mascotas:", err)

      // En lugar de mostrar error, intentar cargar datos de prueba directamente
      console.log("🔄 Intentando cargar datos de prueba...")

      try {
        // Importar datos mock directamente como fallback
        const { mockMascotas } = await import("@/lib/mock-data")
        const mascotasDisponibles = mockMascotas.filter((mascota) => !mascota.adoptado)
        setMascotas(mascotasDisponibles)
        console.log(`✅ Cargados ${mascotasDisponibles.length} mascotas de prueba`)
      } catch (fallbackError) {
        console.error("❌ Error cargando datos de prueba:", fallbackError)
        setError("No se pudieron cargar las mascotas. Intenta recargar la página.")
      }
    } finally {
      setIsLoading(false)
    }
  }

  // Auto-slider solo si hay mascotas
  useEffect(() => {
    if (mascotas.length > 1) {
      const interval = setInterval(() => {
        setMascotaActual((prev) => (prev + 1) % mascotas.length)
      }, 4000)
      return () => clearInterval(interval)
    }
  }, [mascotas.length])

  const siguienteMascota = () => {
    if (mascotas.length > 0) {
      setMascotaActual((prev) => (prev + 1) % mascotas.length)
    }
  }

  const anteriorMascota = () => {
    if (mascotas.length > 0) {
      setMascotaActual((prev) => (prev - 1 + mascotas.length) % mascotas.length)
    }
  }

  const handleAdoptar = async (mascota: Mascota) => {
    // Aquí podrías implementar la lógica de adopción
    alert(`¡Gracias por tu interés en adoptar a ${mascota.nombre}! Pronto nos pondremos en contacto contigo.`)
  }

  if (isLoading) {
    return (
      <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center p-4 bg-blue-600 text-white text-sm font-medium rounded-t-3xl">
          <span>9:41</span>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full animate-pulse"></div>
            <Badge className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">💰 100</Badge>
          </div>
        </div>
        <div className="p-8 text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando mascotas...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center p-4 bg-blue-600 text-white text-sm font-medium rounded-t-3xl">
          <span>9:41</span>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
            <Badge className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">💰 100</Badge>
          </div>
        </div>
        <div className="p-8 text-center">
          <div className="text-6xl mb-4">😿</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Error al cargar</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <Button onClick={loadMascotas} className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-2">
            Reintentar
          </Button>
        </div>
      </div>
    )
  }

  if (mascotas.length === 0) {
    return (
      <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center p-4 bg-blue-600 text-white text-sm font-medium rounded-t-3xl">
          <span>9:41</span>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
            <Badge className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">💰 100</Badge>
          </div>
        </div>
        <div className="p-8 text-center">
          <div className="text-6xl mb-4">🐾</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No hay mascotas disponibles</h3>
          <p className="text-gray-600 mb-4">Todas nuestras mascotas han encontrado un hogar feliz</p>
          <Button onClick={loadMascotas} className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-2">
            Actualizar
          </Button>
        </div>
      </div>
    )
  }

  const mascotaActiva = mascotas[mascotaActual]

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
      {/* Header exacto al mockup */}
      <div className="flex justify-between items-center p-4 bg-blue-600 text-white text-sm font-medium rounded-t-3xl">
        <span>9:41</span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs border-2 border-white overflow-hidden">
              <Image src="/images/golden-puppy-1.jpg" alt="Usuario" width={32} height={32} className="object-cover" />
            </div>
            <div className="w-8 h-8 bg-blue-400/60 rounded-full flex items-center justify-center text-xs border-2 border-white/50 overflow-hidden">
              👤
            </div>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center border border-white/30">
              <span className="text-xs">🎮</span>
            </div>
          </div>
          <Badge className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">💰 100</Badge>
          <div className="flex items-center gap-1">
            <div className="flex gap-0.5">
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
            </div>
            <div className="w-6 h-3 border border-white rounded-sm relative ml-1">
              <div className="w-4 h-1 bg-white rounded-sm absolute top-0.5 left-0.5"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Header con curva */}
      <div className="relative bg-blue-600 text-white px-6 pb-8">
        <h1 className="text-xl font-bold text-center mb-4">
          Elige Tu Mascota
          <br />
          Perfecta
        </h1>

        {/* Curva orgánica */}
        <div className="absolute bottom-0 left-0 right-0 h-8">
          <svg viewBox="0 0 400 40" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0,20 C100,5 150,35 200,20 C250,5 300,35 400,20 L400,40 L0,40 Z" fill="white" />
          </svg>
        </div>
      </div>

      {/* Content ampliado */}
      <div className="px-4 pt-4 pb-6 bg-white relative -mt-2 min-h-[600px]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-800">Explorar</h2>
          <Button variant="ghost" className="text-blue-600 text-sm font-medium" onClick={loadMascotas}>
            Actualizar
          </Button>
        </div>

        {/* Slider de Mascotas - Ampliado */}
        <div className="relative -mx-6 px-6">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${mascotaActual * 100}%)` }}
            >
              {mascotas.map((mascota, index) => (
                <div key={mascota._id} className="w-full flex-shrink-0 px-2">
                  {/* Tarjeta principal más grande */}
                  <div
                    className={`bg-gradient-to-br ${getColorPorTipo(mascota.tipo)} rounded-3xl p-8 text-center shadow-xl mb-6 relative overflow-hidden`}
                  >
                    {/* Elementos decorativos */}
                    <div className="absolute top-4 left-4 w-8 h-8 bg-white/20 rounded-full"></div>
                    <div className="absolute top-6 right-6 w-6 h-6 bg-white/15 rounded-full"></div>
                    <div className="absolute bottom-4 left-6 w-4 h-4 bg-white/10 rounded-full"></div>

                    {/* Badge de estado */}
                    <Badge className="absolute top-4 right-4 bg-green-500 text-white text-xs">Disponible</Badge>

                    {/* Imagen de mascota más grande */}
                    <div className="w-40 h-40 mx-auto rounded-3xl overflow-hidden mb-6 shadow-2xl ring-4 ring-white/30">
                      <Image
                        src={mascota.imagen || getImagenPorTipo(mascota.tipo)}
                        alt={mascota.nombre}
                        width={160}
                        height={160}
                        className="object-cover w-full h-full hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          // Fallback a emoji si la imagen falla
                          const target = e.target as HTMLImageElement
                          target.style.display = "none"
                          const parent = target.parentElement
                          if (parent) {
                            parent.innerHTML = `<div class="w-full h-full flex items-center justify-center text-6xl bg-white/20 rounded-3xl">${getEmojiPorTipo(mascota.tipo)}</div>`
                          }
                        }}
                      />
                    </div>

                    {/* Glassmorphism overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent pointer-events-none"></div>
                  </div>

                  {/* Información de la mascota */}
                  <div className="text-center px-2">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">{mascota.nombre}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 px-2 line-clamp-3">
                      {mascota.descripcion}
                    </p>

                    {/* Información adicional */}
                    <div className="grid grid-cols-3 gap-2 mb-4 text-sm text-gray-500 bg-gray-50 rounded-2xl p-3">
                      <div className="text-center">
                        <div className="font-semibold text-gray-700 flex items-center justify-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Edad
                        </div>
                        <div>{mascota.edad} años</div>
                      </div>
                      <div className="text-center border-x border-gray-300">
                        <div className="font-semibold text-gray-700">Tipo</div>
                        <div>{mascota.tipo}</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-gray-700">Raza</div>
                        <div className="text-xs">{mascota.raza}</div>
                      </div>
                    </div>

                    {/* Botones de acción */}
                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        className="flex-1 rounded-full border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
                        onClick={() => {
                          // Agregar a favoritos
                          alert(`${mascota.nombre} agregado a favoritos ❤️`)
                        }}
                      >
                        <Heart className="w-4 h-4 mr-1" />
                        Favorito
                      </Button>
                      <Button
                        className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                        onClick={() => handleAdoptar(mascota)}
                      >
                        Adoptar
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controles del slider mejorados */}
          {mascotas.length > 1 && (
            <>
              <Button
                variant="outline"
                size="sm"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border-white/50 p-0 shadow-lg hover:bg-white hover:scale-110 transition-all duration-300"
                onClick={anteriorMascota}
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border-white/50 p-0 shadow-lg hover:bg-white hover:scale-110 transition-all duration-300"
                onClick={siguienteMascota}
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </Button>

              {/* Indicadores mejorados */}
              <div className="flex justify-center gap-3 mt-6">
                {mascotas.map((_, index) => (
                  <button
                    key={index}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      index === mascotaActual ? "bg-blue-600 w-8 shadow-md" : "bg-gray-300 w-2 hover:bg-gray-400"
                    }`}
                    onClick={() => setMascotaActual(index)}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Información adicional */}
        <div className="mt-6 p-4 bg-blue-50 rounded-2xl">
          <div className="flex items-center gap-2 text-blue-800 mb-2">
            <MapPin className="w-4 h-4" />
            <span className="font-semibold text-sm">Información de Adopción</span>
          </div>
          <p className="text-blue-700 text-xs">
            Todas nuestras mascotas están vacunadas, desparasitadas y listas para encontrar su hogar definitivo.
          </p>
        </div>
      </div>
    </div>
  )
}
