"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Star, ChevronDown, Heart } from "lucide-react"

interface PantallaDetalleMascotaProps {
  mascota?: any
  onNavegar: (pantalla: "detalle" | "inicio", mascota?: any) => void
}

export function PantallaDetalleMascota({ mascota, onNavegar }: PantallaDetalleMascotaProps) {
  const mascotaDefault = {
    id: 1,
    nombre: "Luna",
    tipo: "Golden Retriever",
    edad: "2 años",
    genero: "Hembra",
    tiempo: "En refugio 3 meses",
    imagen: "🐕",
    descripcion: "Adorable compañera lista para encontrar su hogar definitivo",
    calificacion: 4,
    color: "from-blue-400 via-blue-500 to-blue-600",
  }

  const mascotaActual = mascota || mascotaDefault

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`w-5 h-5 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <Card className="w-full max-w-sm mx-auto bg-gradient-to-b from-sky-400 to-blue-600 border-none shadow-2xl overflow-hidden rounded-3xl">
      {/* Header Image */}
      <div className="relative h-80 bg-gradient-to-b from-sky-300 to-blue-500 flex flex-col items-center justify-center text-white">
        {/* Decorative elements */}
        <div className="absolute top-6 left-6 text-white/60 text-lg">🐾</div>
        <div className="absolute top-8 right-8 text-white/60 text-lg">🦴</div>

        {/* Logo/Brand */}
        <div className="absolute top-6 left-1/2 transform -translate-x-1/2">
          <div className="text-white font-bold text-lg tracking-wider">
            PET<span className="text-yellow-300">ADOPT</span>
          </div>
        </div>

        {/* Main Pet Character */}
        <div className="text-8xl mb-4 transform hover:scale-110 transition-transform duration-300">
          {mascotaActual.imagen}
        </div>

        {/* Floating elements */}
        <div className="absolute bottom-20 left-8 text-white/40 text-2xl animate-bounce">🎾</div>
        <div className="absolute bottom-16 right-12 text-white/40 text-xl animate-pulse">❤️</div>
      </div>

      {/* Content */}
      <div className="bg-gradient-to-b from-blue-600 to-blue-700 text-white p-6 text-center">
        <h1 className="text-3xl font-bold mb-2">{mascotaActual.nombre}</h1>
        <p className="text-blue-100 mb-4">
          {mascotaActual.tipo} | {mascotaActual.edad} | {mascotaActual.tiempo}
        </p>

        {/* Rating */}
        <div className="flex justify-center items-center gap-1 mb-6">{renderStars(mascotaActual.calificacion)}</div>

        {/* Play Button */}
        <Button
          size="lg"
          className="w-16 h-16 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 mb-6 mx-auto flex items-center justify-center"
          onClick={() => onNavegar("inicio")}
        >
          <Heart className="w-6 h-6 text-white" />
        </Button>

        {/* Show More */}
        <Button variant="ghost" className="text-white hover:bg-white/10 flex items-center gap-2 mx-auto">
          Ver Más
          <ChevronDown className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  )
}
