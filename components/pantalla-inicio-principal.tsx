"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Home, Bookmark, Search, Bell, Settings, Download, Play, Star } from "lucide-react"

interface PantallaInicioPrincipalProps {
  onNavegar: (pantalla: "detalle" | "inicio", mascota?: any) => void
}

export function PantallaInicioPrincipal({ onNavegar }: PantallaInicioPrincipalProps) {
  const refugios = [
    { nombre: "Refugio Central", logo: "🏠" },
    { nombre: "Rescate Animal", logo: "🐾" },
    { nombre: "Hogar Feliz", logo: "❤️" },
  ]

  const mascotasNuevas = [
    {
      id: 1,
      nombre: "Milo",
      tiempo: "2 semanas",
      calificacion: 9.5,
      imagen: "🐱",
      color: "from-orange-400 to-orange-500",
    },
    {
      id: 2,
      nombre: "Bella",
      tiempo: "1 mes",
      calificacion: 9.5,
      imagen: "🐶",
      color: "from-purple-400 to-purple-500",
    },
  ]

  return (
    <Card className="w-full max-w-sm mx-auto bg-white/95 backdrop-blur-sm border-none shadow-2xl overflow-hidden rounded-3xl">
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
          <span className="text-white text-sm">👤</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-blue-600 font-bold text-lg">PetAdopt+</span>
        </div>
        <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 p-2">
          <Download className="w-5 h-5" />
        </Button>
      </div>

      {/* Featured Content */}
      <div className="px-6 mb-6">
        <Card className="bg-gradient-to-r from-blue-500 to-blue-600 border-none text-white p-4 rounded-2xl relative overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="text-4xl">🐕</div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1">Luna</h3>
              <p className="text-blue-100 text-sm">Golden Retriever • 2 años</p>
            </div>
          </div>
          <Button
            size="sm"
            className="absolute bottom-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm p-0"
            onClick={() => onNavegar("detalle", { nombre: "Luna", imagen: "🐕" })}
          >
            <Play className="w-4 h-4 text-white" />
          </Button>
        </Card>
      </div>

      {/* Channels Section */}
      <div className="px-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-gray-800 font-semibold">Refugios</h3>
          <Button variant="ghost" className="text-blue-600 text-sm">
            Ver todo
          </Button>
        </div>
        <div className="flex gap-3">
          {refugios.map((refugio, index) => (
            <Card
              key={index}
              className="flex-1 bg-gray-50 border-gray-200 p-4 rounded-2xl text-center hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <div className="text-2xl mb-2">{refugio.logo}</div>
              <p className="text-xs text-gray-600 font-medium">{refugio.nombre}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* New Section */}
      <div className="px-6 pb-24">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-gray-800 font-semibold">Nuevos</h3>
          <Button variant="ghost" className="text-blue-600 text-sm">
            Ver todo
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {mascotasNuevas.map((mascota) => (
            <Card
              key={mascota.id}
              className="bg-white border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
              onClick={() => onNavegar("detalle", mascota)}
            >
              <div className={`h-24 bg-gradient-to-br ${mascota.color} flex items-center justify-center`}>
                <div className="text-3xl">{mascota.imagen}</div>
              </div>
              <div className="p-3">
                <h4 className="font-semibold text-gray-800 text-sm mb-1">{mascota.nombre}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600">{mascota.tiempo}</span>
                  <div className="flex items-center gap-1">
                    <Button size="sm" className="w-6 h-6 rounded-full bg-blue-600 hover:bg-blue-700 p-0">
                      <Play className="w-3 h-3 text-white" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-sm font-bold text-gray-800">{mascota.calificacion}</span>
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-white rounded-full px-6 py-3 flex items-center justify-between shadow-lg border border-gray-100">
          <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 p-2">
            <Home className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 p-2">
            <Bookmark className="w-5 h-5" />
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full w-12 h-12">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 p-2">
            <Bell className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-100 p-2">
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
