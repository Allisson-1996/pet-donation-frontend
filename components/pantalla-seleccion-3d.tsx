"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface PantallaSeleccion3DProps {
  onNavegar: (pantalla: "bienvenida" | "seleccion" | "eventos") => void
}

export function PantallaSeleccion3D({ onNavegar }: PantallaSeleccion3DProps) {
  const [mascotaActual, setMascotaActual] = useState(0)

  const mascotas = [
    {
      id: 1,
      nombre: "Luna",
      descripcion: "Enigmatic explorer guiding adoption adventures through endless dimensions of love.",
      tipo: "Golden Retriever",
      edad: "2 years",
      imagen: "/images/golden-puppy-1.jpg",
      color: "from-orange-400 via-orange-500 to-orange-600",
      monedas: 1240,
      emoji: "🐕",
    },
    {
      id: 2,
      nombre: "Kenjiro",
      descripcion: "Mysterious companion leading families through infinite realms of happiness.",
      tipo: "Persian Cat",
      edad: "1 year",
      imagen: "/images/cat-1.jpg",
      color: "from-purple-400 via-purple-500 to-purple-600",
      monedas: 1560,
      emoji: "🐱",
    },
    {
      id: 3,
      nombre: "Buddy",
      descripcion: "Adventurous spirit guiding hearts through magical journeys of companionship.",
      tipo: "Beagle Mix",
      edad: "3 years",
      imagen: "/images/dog-2.jpg",
      color: "from-green-400 via-green-500 to-green-600",
      monedas: 980,
      emoji: "🐶",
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
    <div className="w-full max-w-sm mx-auto bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700 rounded-3xl shadow-2xl overflow-hidden">
      {/* Status Bar */}
      <div className="flex justify-between items-center p-4 text-white text-sm font-medium">
        <span className="font-semibold">9:41</span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-xs border-2 border-white overflow-hidden">
              🐕
            </div>
            <div className="w-8 h-8 bg-blue-300/60 rounded-full flex items-center justify-center text-xs border-2 border-white/50 overflow-hidden">
              👤
            </div>
          </div>
          <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center border border-white/30">
            <span className="text-xs">🎮</span>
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

      {/* Header */}
      <div className="text-center text-white px-6 pb-6">
        <h1 className="text-xl font-bold mb-2">Elige tu Compañero</h1>
        <h1 className="text-xl font-bold">🐶</h1>
      </div>

      {/* Organic Wave */}
      <div className="relative">
        <svg viewBox="0 0 400 40" className="w-full h-8" preserveAspectRatio="none">
          <path
            d="M0,20 C100,5 150,35 200,20 C250,5 300,35 400,20 L400,40 L0,40 Z"
            fill="white"
            className="drop-shadow-sm"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="bg-white px-6 pt-2 pb-6 min-h-[500px]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-800">Explorar</h2>
          <Button variant="ghost" className="text-blue-600 text-sm font-medium">
            Ver Mas
          </Button>
        </div>

        {/* Pet Cards Carousel */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${mascotaActual * 100}%)` }}
            >
              {mascotas.map((mascota, index) => (
                <div key={mascota.id} className="w-full flex-shrink-0 px-2">
                  {/* 3D Pet Card */}
                  <div
                    className={`bg-gradient-to-br ${mascota.color} rounded-3xl p-8 text-center shadow-2xl mb-6 relative overflow-hidden`}
                  >
                    {/* Floating decorative elements */}
                    <div className="absolute top-4 left-4 w-6 h-6 bg-white/20 rounded-full animate-bounce"></div>
                    <div className="absolute top-6 right-6 w-4 h-4 bg-white/15 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-4 left-6 w-3 h-3 bg-white/10 rounded-full animate-bounce delay-300"></div>

                    {/* 3D Pet Character */}
                    <div className="w-32 h-40 mx-auto mb-4 relative">
                      <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm border border-white/20 flex items-center justify-center">
                        <div className="text-6xl transform hover:scale-110 transition-transform duration-500">
                          {mascota.emoji}
                        </div>
                      </div>

                      {/* Glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-white/10 rounded-3xl"></div>
                    </div>

                    {/* Glassmorphism overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none rounded-3xl"></div>
                  </div>

                  {/* Pet Info */}
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{mascota.nombre}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 px-2">{mascota.descripcion}</p>

                    {/* Coin Button */}
                    <Button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-yellow-900 rounded-full px-8 py-3 font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                      💰 {mascota.monedas.toLocaleString()}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Controls */}
          <Button
            variant="outline"
            size="sm"
            className="absolute left-2 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border-white/50 p-0 shadow-lg hover:bg-white hover:scale-110 transition-all duration-300"
            onClick={anteriorMascota}
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border-white/50 p-0 shadow-lg hover:bg-white hover:scale-110 transition-all duration-300"
            onClick={siguienteMascota}
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </Button>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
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
