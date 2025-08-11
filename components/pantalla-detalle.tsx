"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, Heart, Home, Grid3X3, ShoppingCart, User, Plus, Minus } from "lucide-react"

interface PantallaDetalleProps {
  mascota?: any
  onNavegar: (pantalla: "inicio" | "categorias" | "detalle") => void
}

export function PantallaDetalle({ mascota, onNavegar }: PantallaDetalleProps) {
  const [colorSeleccionado, setColorSeleccionado] = useState(0)
  const [cantidad, setCantidad] = useState(1)

  const mascotaDefault = {
    id: 1,
    nombre: "Luna Mimimi",
    precio: "$27.45",
    imagen: "🐕",
    descripcion: "Adorable compañero con luz y efectos de sonido para niños.",
    colores: ["from-teal-400 to-teal-500", "from-white to-gray-100", "from-purple-400 to-purple-500"],
    colorNames: ["Azul", "Blanco", "Morado"],
  }

  const mascotaActual = mascota || mascotaDefault

  const colores = [
    { name: "Verde", class: "bg-green-400", gradient: "from-green-400 to-green-500" },
    { name: "Blanco", class: "bg-white border-2 border-gray-200", gradient: "from-white to-gray-100" },
    { name: "Morado", class: "bg-purple-400", gradient: "from-purple-400 to-purple-500" },
  ]

  return (
    <div className="w-full max-w-sm mx-auto bg-slate-800 rounded-3xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center p-6 text-white">
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-slate-700 p-2"
          onClick={() => onNavegar("categorias")}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="sm" className="text-white hover:bg-slate-700 p-2">
          <Heart className="w-5 h-5" />
        </Button>
      </div>

      {/* Product Image */}
      <div className="px-6 mb-6">
        <Card className={`bg-gradient-to-br ${colores[colorSeleccionado].gradient} border-none rounded-2xl p-8`}>
          <div className="text-center">
            <div className="text-8xl mb-4">{mascotaActual.imagen}</div>
          </div>
        </Card>
      </div>

      {/* Product Info */}
      <div className="px-6 pb-24">
        <Badge className="bg-teal-500 text-white text-xs font-bold mb-3 px-3 py-1">ADOPCIÓN</Badge>
        <h1 className="text-white text-2xl font-bold mb-4">{mascotaActual.nombre}</h1>

        {/* Color Selection */}
        <div className="flex items-center gap-4 mb-6">
          {colores.map((color, index) => (
            <button
              key={index}
              className={`w-8 h-8 rounded-full ${color.class} ${
                colorSeleccionado === index ? "ring-2 ring-white ring-offset-2 ring-offset-slate-800" : ""
              } transition-all duration-300`}
              onClick={() => setColorSeleccionado(index)}
            />
          ))}

          {/* Quantity Selector */}
          <div className="flex items-center gap-2 ml-auto">
            <Button
              variant="outline"
              size="sm"
              className="w-8 h-8 rounded-full bg-slate-700 border-slate-600 text-white hover:bg-slate-600 p-0"
              onClick={() => setCantidad(Math.max(1, cantidad - 1))}
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="text-white font-semibold w-8 text-center">{cantidad}</span>
            <Button
              variant="outline"
              size="sm"
              className="w-8 h-8 rounded-full bg-slate-700 border-slate-600 text-white hover:bg-slate-600 p-0"
              onClick={() => setCantidad(cantidad + 1)}
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          {mascotaActual.descripcion ||
            "Adorable compañero perfecto para tu hogar. Con cuidados especiales y mucho amor para dar."}
        </p>

        {/* Add to Cart Button */}
        <Button className="w-full bg-red-500 hover:bg-red-600 text-white rounded-2xl py-4 font-semibold text-lg">
          Adoptar • {mascotaActual.precio}
        </Button>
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
