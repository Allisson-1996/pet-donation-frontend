"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, Heart, Home, Grid3X3, ShoppingCart, User } from "lucide-react"

interface PantallaCategoriaProps {
  onNavegar: (pantalla: "inicio" | "categorias" | "detalle", mascota?: any) => void
}

export function PantallaCategorias({ onNavegar }: PantallaCategoriaProps) {
  const mascotas = [
    {
      id: 1,
      nombre: "Luna Mimimi",
      precio: "$27.45",
      imagen: "🐕",
      color: "from-blue-400 to-blue-500",
    },
    {
      id: 2,
      nombre: "Gato Mimimi",
      precio: "$27.45",
      imagen: "🐱",
      color: "from-pink-400 to-pink-500",
    },
    {
      id: 3,
      nombre: "Perro Mimimi",
      precio: "$",
      imagen: "🐶",
      color: "from-orange-300 to-orange-400",
    },
    {
      id: 4,
      nombre: "Conejo Mimimi",
      precio: "",
      imagen: "🐰",
      color: "from-purple-400 to-purple-500",
    },
    {
      id: 5,
      nombre: "Pájaro Mimimi",
      precio: "$",
      imagen: "🐦",
      color: "from-yellow-400 to-yellow-500",
    },
  ]

  return (
    <div className="w-full max-w-sm mx-auto bg-slate-800 rounded-3xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center p-6 text-white">
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-slate-700 p-2"
          onClick={() => onNavegar("inicio")}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-semibold">Mascotas</h1>
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
          <span className="text-slate-800 text-sm">😊</span>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-24">
        <div className="grid grid-cols-2 gap-4">
          {mascotas.map((mascota, index) => (
            <Card
              key={mascota.id}
              className={`bg-white border-none rounded-2xl overflow-hidden cursor-pointer hover:scale-105 transition-all duration-300 ${
                index === 2 ? "col-span-2" : ""
              }`}
              onClick={() => onNavegar("detalle", mascota)}
            >
              <div className="relative">
                <div
                  className={`${
                    index === 2 ? "h-32" : "h-24"
                  } bg-gradient-to-br ${mascota.color} flex items-center justify-center`}
                >
                  <div className={`${index === 2 ? "text-5xl" : "text-3xl"}`}>{mascota.imagen}</div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute top-2 right-2 text-slate-600 hover:text-red-500 p-1"
                >
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-800 text-sm mb-1">{mascota.nombre}</h3>
                <p className="text-red-500 font-bold text-sm">{mascota.precio}</p>
              </div>
            </Card>
          ))}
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
