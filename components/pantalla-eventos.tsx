"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Star, Home, MessageCircle, Settings, Grid3X3 } from "lucide-react"
import Image from "next/image"

interface PantallaEventosProps {
  onNavegar: (pantalla: "bienvenida" | "seleccion" | "eventos") => void
}

export function PantallaEventos({ onNavegar }: PantallaEventosProps) {
  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
      {/* Header exacto al mockup */}
      <div className="flex justify-between items-center p-4 bg-blue-600 text-white text-sm font-medium rounded-t-3xl">
        <span>9:41</span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs border-2 border-white overflow-hidden">
              <Image src="/images/golden-puppy-2.jpg" alt="Kenjiro" width={32} height={32} className="object-cover" />
            </div>
            <span className="text-sm font-medium">Kenjiro</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center border border-white/30">
              <span className="text-xs">🎮</span>
            </div>
          </div>
          <Badge className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">💰</Badge>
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
        <h1 className="text-xl font-bold mb-4">Eventos de Mascotas</h1>

        {/* Curva orgánica */}
        <div className="absolute bottom-0 left-0 right-0 h-8">
          <svg viewBox="0 0 400 40" className="w-full h-full" preserveAspectRatio="none">
            <path d="M0,20 C100,5 150,35 200,20 C250,5 300,35 400,20 L400,40 L0,40 Z" fill="#f9fafb" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pt-4 pb-20 bg-gray-50 relative -mt-2">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Buscar Eventos"
            className="pl-12 pr-12 py-3 bg-white border-gray-200 rounded-2xl text-sm"
          />
          <Button
            size="sm"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 rounded-xl w-8 h-8 p-0"
          >
            <Grid3X3 className="w-4 h-4" />
          </Button>
        </div>

        {/* Popular Events Section */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Eventos Populares</h2>
          <Button variant="ghost" className="text-blue-600 text-sm font-medium">
            Ver Más
          </Button>
        </div>

        {/* Event Cards con imágenes reales */}
        <div className="space-y-4">
          {/* Main Event Card */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
            <div className="h-40 relative">
              <Image src="/images/golden-puppy-1.jpg" alt="Feria de Adopción" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/80 to-transparent"></div>
              <div className="absolute top-4 right-4">
                <Badge className="bg-white/20 text-white text-xs font-semibold backdrop-blur-sm">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  4.2
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="text-lg font-bold">Feria de Adopción</h3>
              </div>
            </div>

            <div className="p-4">
              <p className="text-sm text-gray-600 mb-4">
                Adéntrate en un mundo maravilloso donde podrás conocer a tu compañero perfecto.
              </p>
              <div className="flex justify-between items-center">
                <Badge className="bg-yellow-100 text-yellow-800 text-sm font-semibold px-3 py-1 rounded-full">
                  💰 
                </Badge>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 py-2 font-semibold">
                  Unirse Ahora
                </Button>
              </div>
            </div>
          </div>

          {/* Secondary Event Card */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
            <div className="h-32 relative">
              <Image src="/images/cat-1.jpg" alt="Cuidado de Mascotas" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-green-600/80 to-transparent"></div>
              <div className="absolute top-3 right-3">
                <Badge className="bg-white/20 text-white text-xs font-semibold backdrop-blur-sm">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  4.8
                </Badge>
              </div>
            </div>

            <div className="p-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-800">Cuidado Felino</h4>
                  <p className="text-xs text-gray-600">Aprende sobre gatos</p>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded-full">
                  💰
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-blue-600 rounded-full px-6 py-3 flex items-center justify-between shadow-lg">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-blue-500 p-2 rounded-full"
            onClick={() => onNavegar("bienvenida")}
          >
            <Home className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-blue-500 p-2 rounded-full">
            <MessageCircle className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-blue-500 p-2 rounded-full">
            <Settings className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-blue-500 p-2 rounded-full">
            <Grid3X3 className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
