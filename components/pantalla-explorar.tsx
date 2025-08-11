"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, MapPin, Phone, Mail } from "lucide-react"

interface PantallaExplorarProps {
  onNavegar: (pantalla: "bienvenida" | "explorar" | "eventos") => void
}

export function PantallaExplorar({ onNavegar }: PantallaExplorarProps) {
  const mascotas = [
    {
      id: 1,
      nombre: "Luna",
      tipo: "Golden Retriever",
      edad: "2 años",
      ubicacion: "Refugio Local",
      descripcion: "Muy cariñosa y juguetona",
      emoji: "🐕",
      color: "from-orange-300 to-orange-400",
      monedas: 1240,
    },
    {
      id: 2,
      nombre: "Milo",
      tipo: "Gato Atigrado",
      edad: "1 año",
      ubicacion: "Centro de Rescate",
      descripcion: "Tranquilo y mimoso",
      emoji: "🐱",
      color: "from-green-300 to-green-400",
      monedas: 980,
    },
    {
      id: 3,
      nombre: "Buddy",
      tipo: "Beagle Mestizo",
      edad: "3 años",
      ubicacion: "Casa de Acogida",
      descripcion: "Energético y leal",
      emoji: "🐶",
      color: "from-purple-300 to-purple-400",
      monedas: 1560,
    },
  ]

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Card className="w-full bg-white border-none shadow-2xl overflow-hidden">
        {/* Barra de Estado */}
        <div className="flex justify-between items-center p-3 sm:p-4 bg-blue-600 text-white text-xs sm:text-sm">
          <span className="font-medium">9:41</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-5 sm:w-6 h-5 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs">
                🐕
              </div>
              <div className="w-5 sm:w-6 h-5 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs">
                👤
              </div>
            </div>
            <Badge className="bg-yellow-400 text-yellow-900 text-xs">💰</Badge>
          </div>
        </div>

        {/* Encabezado */}
        <div className="bg-blue-600 text-white px-4 sm:px-6 pb-4 sm:pb-6">
          <h1 className="text-lg sm:text-xl font-bold mb-2">Encuentra Tu Mascota Perfecta</h1>
        </div>

        {/* Contenido */}
        <div className="p-4 sm:p-6 bg-gray-50 min-h-96">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
            <h2 className="text-base sm:text-lg font-semibold text-gray-800">Mascotas Disponibles</h2>
            <Button variant="ghost" className="text-blue-600 text-sm self-end sm:self-auto">
              Ver Más
            </Button>
          </div>

          {/* Tarjetas de Mascotas */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-20">
            {mascotas.map((mascota) => (
              <Card
                key={mascota.id}
                className="p-4 bg-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${mascota.color} rounded-2xl flex items-center justify-center text-2xl shadow-md`}
                    >
                      {mascota.emoji}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{mascota.nombre}</h3>
                      <p className="text-sm text-gray-600">{mascota.tipo}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                        <MapPin className="w-3 h-3" />
                        {mascota.ubicacion}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs text-gray-600">{mascota.descripcion}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-gray-600">Edad: {mascota.edad}</span>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Heart className="w-4 h-4 mr-1" />
                        Adoptar
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Información de Contacto */}
          <Card className="p-4 sm:p-6 bg-blue-50 border-blue-200 mb-20">
            <h3 className="text-lg font-semibold text-blue-800 mb-4">¿Necesitas Ayuda?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-800">Teléfono</p>
                  <p className="text-sm text-gray-600">+57 3107244993</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-800">Email</p>
                  <p className="text-sm text-gray-600">adopcion@mascotas.com</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Navegación Inferior */}
          <div className="fixed bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 z-50">
            <div className="bg-blue-600 rounded-full px-4 sm:px-6 py-2 sm:py-3 flex items-center gap-2 sm:gap-4 shadow-lg">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-blue-500 p-2"
                onClick={() => onNavegar("bienvenida")}
                title="Inicio"
              >
                🏠
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-blue-500 p-2" title="Buscar">
                🔍
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-blue-500 p-2"
                onClick={() => onNavegar("eventos")}
                title="Eventos"
              >
                📅
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-blue-500 p-2" title="Configuración">
                ⚙️
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
