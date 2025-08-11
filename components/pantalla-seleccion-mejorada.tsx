"use client"

import { Button } from "@/components/ui/button"
import { HeaderCurvo } from "@/components/header-curvo"

interface PantallaSeleccionMejoradaProps {
  onNavegar: (pantalla: "bienvenida" | "seleccion" | "eventos") => void
}

export function PantallaSeleccionMejorada({ onNavegar }: PantallaSeleccionMejoradaProps) {
  const mascotas = [
    {
      id: 1,
      nombre: "Luna",
      descripcion:
        "Golden Retriever cariñosa que guía aventuras llenas de amor a través de infinitas dimensiones de felicidad.",
      emoji: "🐕",
      color: "from-blue-400 to-blue-500",
      monedas: 1240,
      destacada: false,
    },
    {
      id: 2,
      nombre: "Kenjiro",
      descripcion:
        "Explorador enigmático que guía aventuras en el metaverso a través de infinitas dimensiones digitales.",
      emoji: "🐱",
      color: "from-orange-400 to-orange-500",
      monedas: 1240,
      destacada: true,
    },
    {
      id: 3,
      nombre: "Buddy",
      descripcion: "Beagle aventurero que ama explorar nuevos mundos y hacer amigos en cada rincón.",
      emoji: "🐶",
      color: "from-green-400 to-green-500",
      monedas: 980,
      destacada: false,
    },
  ]

  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
      <HeaderCurvo titulo="Elige Tu Mascota Perfecta" usuario="Usuario" monedas={100} contentBackgroundColor="#ffffff">
        {/* Content */}
        <div className="px-4 sm:px-6 pt-2 pb-6 bg-white relative -mt-1 sm:-mt-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base sm:text-lg font-semibold text-gray-800">Explorar</h2>
            <Button variant="ghost" className="text-blue-600 text-sm font-medium hover:bg-blue-50">
              Ver Más
            </Button>
          </div>

          {/* Pet Cards Carousel */}
          <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-4 -mx-2 px-2 hide-scrollbar">
            {mascotas.map((mascota) => (
              <div
                key={mascota.id}
                className={`flex-shrink-0 w-44 sm:w-48 ${
                  mascota.destacada ? "transform scale-105" : ""
                } transition-all duration-300 hover:scale-110`}
              >
                <div
                  className={`bg-gradient-to-br ${mascota.color} rounded-3xl p-4 sm:p-6 text-center shadow-lg ${
                    mascota.destacada ? "ring-4 ring-blue-300 ring-opacity-50" : ""
                  } hover:shadow-xl transition-all duration-300`}
                >
                  <div className="text-5xl sm:text-6xl mb-3 sm:mb-4 transform hover:scale-110 transition-transform duration-300">
                    {mascota.emoji}
                  </div>
                </div>

                <div className="mt-3 sm:mt-4 text-center">
                  <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2">{mascota.nombre}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed mb-3 sm:mb-4 px-1 sm:px-2 line-clamp-3">
                    {mascota.descripcion}
                  </p>

                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 sm:px-6 py-2 font-semibold text-sm hover:scale-105 transition-all duration-300 shadow-md">
                    💰 {mascota.monedas.toLocaleString()}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </HeaderCurvo>
    </div>
  )
}
