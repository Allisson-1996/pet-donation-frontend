"use client"

import { Button } from "@/components/ui/button"

interface PantallaSeleccionProps {
  onNavegar: (pantalla: "bienvenida" | "seleccion" | "eventos") => void
}

export function PantallaSeleccion({ onNavegar }: PantallaSeleccionProps) {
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
      {/* Status Bar */}
      <div className="flex justify-between items-center p-4 bg-blue-600 text-white text-sm font-medium rounded-t-3xl">
        <span>9:41</span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs border-2 border-white overflow-hidden">
              🐕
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
          <div className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            <span className="text-yellow-600">💰</span>
            <span>100</span>
          </div>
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

      {/* Header with Organic Curve */}
      <div className="relative bg-blue-600 text-white px-6 pb-8">
        <h1 className="text-xl font-bold text-center mb-4">
          Elige Tu Mascota
          <br />
          Perfecta
        </h1>

        {/* Organic Wave SVG */}
        <div className="absolute bottom-0 left-0 right-0 h-8">
          <svg
            viewBox="0 0 400 40"
            className="w-full h-full"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,20 C100,5 150,35 200,20 C250,5 300,35 400,20 L400,40 L0,40 Z"
              fill="white"
              className="drop-shadow-sm"
            />
          </svg>
        </div>
      </div>

      {/* Content with proper spacing */}
      <div className="px-6 pt-4 pb-6 bg-white relative -mt-2">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Explorar</h2>
          <Button variant="ghost" className="text-blue-600 text-sm font-medium">
            Ver Más
          </Button>
        </div>

        {/* Pet Cards Carousel */}
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-2 px-2">
          {mascotas.map((mascota) => (
            <div
              key={mascota.id}
              className={`flex-shrink-0 w-48 ${
                mascota.destacada ? "transform scale-105" : ""
              } transition-all duration-300`}
            >
              <div
                className={`bg-gradient-to-br ${mascota.color} rounded-3xl p-6 text-center shadow-lg ${
                  mascota.destacada ? "ring-4 ring-blue-300" : ""
                }`}
              >
                <div className="text-6xl mb-4">{mascota.emoji}</div>
              </div>

              <div className="mt-4 text-center">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{mascota.nombre}</h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-4 px-2">{mascota.descripcion}</p>

                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-2 font-semibold">
                  💰 {mascota.monedas.toLocaleString()}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
