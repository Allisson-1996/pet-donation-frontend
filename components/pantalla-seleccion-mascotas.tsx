"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

interface PantallaSeleccionMascotasProps {
  onNavegar: (pantalla: "bienvenida" | "seleccion" | "eventos") => void
}

export function PantallaSeleccionMascotas({ onNavegar }: PantallaSeleccionMascotasProps) {
  const [mascotaActual, setMascotaActual] = useState(0)

  const mascotas = [
    {
      id: 1,
      nombre: "Luna",
      descripcion: "Golden Retriever cariñosa que busca un hogar lleno de amor y aventuras infinitas.",
      imagen: "/images/golden-puppy-1.jpg",
      edad: "8 meses",
      ubicacion: "Refugio Central",
      color: "from-orange-200 via-orange-300 to-peach-300",
      monedas: 1240,
    },
    {
      id: 2,
      nombre: "Max",
      descripcion: "Compañero leal y juguetón, perfecto para familias activas que aman la diversión.",
      imagen: "/images/golden-puppy-2.jpg",
      edad: "1 año",
      ubicacion: "Casa de Acogida",
      color: "from-sky-200 via-blue-300 to-indigo-300",
      monedas: 1560,
    },
    {
      id: 3,
      nombre: "Mimi",
      descripcion: "Gatita elegante y cariñosa que busca un hogar tranquilo donde ser mimada.",
      imagen: "/images/cat-1.jpg",
      edad: "6 meses",
      ubicacion: "Rescate Felino",
      color: "from-pink-200 via-rose-300 to-purple-300",
      monedas: 980,
    },
    {
      id: 4,
      nombre: "Buddy",
      descripcion: "Perro energético y amigable, ideal para aventuras al aire libre y juegos.",
      imagen: "/images/dog-2.jpg",
      edad: "2 años",
      ubicacion: "Refugio Norte",
      color: "from-emerald-200 via-green-300 to-teal-300",
      monedas: 1320,
    },
  ]

  // Auto-slider
  useEffect(() => {
    const interval = setInterval(() => {
      setMascotaActual((prev) => (prev + 1) % mascotas.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [mascotas.length])

  const siguienteMascota = () => {
    setMascotaActual((prev) => (prev + 1) % mascotas.length)
  }

  const anteriorMascota = () => {
    setMascotaActual((prev) => (prev - 1 + mascotas.length) % mascotas.length)
  }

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
          <Badge className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">💰 </Badge>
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
          <Button variant="ghost" className="text-blue-600 text-sm font-medium">
            Ver Más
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
                <div key={mascota.id} className="w-full flex-shrink-0 px-2">
                  {/* Tarjeta principal más grande */}
                  <div
                    className={`bg-gradient-to-br ${mascota.color} rounded-3xl p-8 text-center shadow-xl mb-6 relative overflow-hidden`}
                  >
                    {/* Elementos decorativos */}
                    <div className="absolute top-4 left-4 w-8 h-8 bg-white/20 rounded-full"></div>
                    <div className="absolute top-6 right-6 w-6 h-6 bg-white/15 rounded-full"></div>
                    <div className="absolute bottom-4 left-6 w-4 h-4 bg-white/10 rounded-full"></div>

                    {/* Imagen de mascota más grande */}
                    <div className="w-40 h-40 mx-auto rounded-3xl overflow-hidden mb-6 shadow-2xl ring-4 ring-white/30">
                      <Image
                        src={mascota.imagen || "/placeholder.svg"}
                        alt={mascota.nombre}
                        width={160}
                        height={160}
                        className="object-cover w-full h-full hover:scale-110 transition-transform duration-500"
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
                    <div className="flex justify-between items-center mb-4 text-sm text-gray-500 bg-gray-50 rounded-2xl p-3">
                      <div className="text-center">
                        <div className="font-semibold text-gray-700">Edad</div>
                        <div>{mascota.edad}</div>
                      </div>
                      <div className="w-px h-8 bg-gray-300"></div>
                      <div className="text-center">
                        <div className="font-semibold text-gray-700">Ubicación</div>
                        <div className="text-xs">{mascota.ubicacion}</div>
                      </div>
                    </div>

                    {/* Botón de adopción mejorado */}
                    <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full px-8 py-3 font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                      💰 {mascota.monedas.toLocaleString()}
                      <span className="ml-2 text-sm opacity-90">Adoptar</span>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controles del slider mejorados */}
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
        </div>
      </div>
    </div>
  )
}
