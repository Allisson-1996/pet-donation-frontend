"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Home, Grid3X3, ShoppingCart, User, Heart } from "lucide-react"

interface PantallaInicioProps {
  onNavegar: (pantalla: "inicio" | "categorias" | "detalle", mascota?: any) => void
}

export function PantallaInicio({ onNavegar }: PantallaInicioProps) {
  const categorias = ["Perros", "Gatos", "Aves", "Conejos"]

  const mascotasDestacadas = [
    {
      id: 1,
      nombre: "Luna",
      tipo: "Golden Retriever",
      imagen: "🐕",
      precio: "Adopción",
      categoria: "Perros",
      color: "from-pink-400 to-purple-500",
    },
    {
      id: 2,
      nombre: "Mimi",
      tipo: "Gato Persa",
      imagen: "🐱",
      precio: "Adopción",
      categoria: "Gatos",
      color: "from-teal-400 to-blue-500",
    },
  ]

  return (
    <div className="w-full max-w-sm mx-auto bg-slate-800 rounded-3xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center p-6 text-white">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
            <span className="text-slate-800 font-bold text-sm">🐾</span>
          </div>
          <span className="text-xl font-bold">PetHome</span>
        </div>
        <Button variant="ghost" size="sm" className="text-white hover:bg-slate-700 p-2">
          <Search className="w-5 h-5" />
        </Button>
      </div>

      {/* Featured Card */}
      <div className="px-6 mb-6">
        <Card className="bg-gradient-to-r from-pink-500 to-purple-600 border-none text-white p-6 rounded-2xl relative overflow-hidden">
          <Badge className="bg-yellow-400 text-yellow-900 text-xs font-bold mb-3">DESTACADO</Badge>
          <h2 className="text-2xl font-bold mb-2">Adopta un Amigo</h2>
          <p className="text-pink-100 text-sm mb-4">
            Encuentra tu compañero perfecto
            <br />
            ¡y cambia una vida para siempre!
          </p>
          <div className="absolute -right-4 -bottom-4 text-6xl opacity-20">🐕</div>
        </Card>
      </div>

      {/* Categories */}
      <div className="px-6 mb-6">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">Elige la mejor 🐾 para ti</h3>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categorias.map((categoria) => (
            <Button
              key={categoria}
              variant="outline"
              size="sm"
              className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600 rounded-full px-4 py-2 whitespace-nowrap"
              onClick={() => onNavegar("categorias")}
            >
              {categoria}
            </Button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="px-6 pb-24">
        <div className="grid grid-cols-2 gap-4">
          {mascotasDestacadas.map((mascota) => (
            <Card
              key={mascota.id}
              className="bg-slate-700 border-slate-600 p-4 rounded-2xl cursor-pointer hover:bg-slate-600 transition-all duration-300"
              onClick={() => onNavegar("detalle", mascota)}
            >
              <div className={`bg-gradient-to-br ${mascota.color} rounded-xl p-4 mb-3 text-center`}>
                <div className="text-3xl mb-2">{mascota.imagen}</div>
              </div>
              <h4 className="text-white font-semibold text-sm mb-1">{mascota.nombre}</h4>
              <p className="text-slate-400 text-xs mb-2">{mascota.tipo}</p>
              <div className="flex justify-between items-center">
                <span className="text-teal-400 font-bold text-sm">{mascota.precio}</span>
                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white p-1">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}

          {/* Special Card */}
          <Card className="bg-teal-600 border-none p-4 rounded-2xl text-white col-span-2">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🦉</div>
              <div className="flex-1">
                <h4 className="font-semibold mb-1">Cuidados</h4>
                <p className="text-teal-100 text-xs">Consejos para tu mascota</p>
              </div>
            </div>
          </Card>

          {/* Product of the day */}
          <Card className="bg-gradient-to-br from-yellow-400 to-orange-500 border-none p-4 rounded-2xl text-white">
            <h4 className="font-bold text-sm mb-1">Mascota del día</h4>
            <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full inline-block mb-2">Ver Más</div>
          </Card>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-white rounded-full px-6 py-3 flex items-center justify-between shadow-lg">
          <Button variant="ghost" size="sm" className="text-slate-600 hover:bg-slate-100 p-2">
            <Home className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-slate-600 hover:bg-slate-100 p-2">
            <Grid3X3 className="w-5 h-5" />
          </Button>
          <Button size="sm" className="bg-pink-500 hover:bg-pink-600 text-white rounded-full w-12 h-12">
            <ShoppingCart className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-slate-600 hover:bg-slate-100 p-2">
            <Heart className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-slate-600 hover:bg-slate-100 p-2">
            <div className="w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </Button>
        </div>
      </div>
    </div>
  )
}
