"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Star, Home, MessageCircle, Settings, Grid3X3 } from "lucide-react"
import { HeaderCurvo } from "@/components/header-curvo"

interface PantallaEventosMejoradaProps {
  onNavegar: (pantalla: "bienvenida" | "seleccion" | "eventos") => void
}

export function PantallaEventosMejorada({ onNavegar }: PantallaEventosMejoradaProps) {
  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
      <HeaderCurvo titulo="Eventos de Mascotas" usuario="Kenjiro" monedas={100} contentBackgroundColor="#f9fafb">
        {/* Content */}
        <div className="px-4 sm:px-6 pt-2 pb-20 bg-gray-50 relative -mt-1 sm:-mt-2">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Buscar Eventos"
              className="pl-12 pr-12 py-3 bg-white border-gray-200 rounded-2xl text-sm shadow-sm hover:shadow-md transition-shadow duration-300"
            />
            <Button
              size="sm"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 rounded-xl w-8 h-8 p-0 shadow-sm hover:scale-105 transition-all duration-300"
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
          </div>

          {/* Popular Events Section */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base sm:text-lg font-semibold text-gray-800">Eventos Populares</h2>
            <Button variant="ghost" className="text-blue-600 text-sm font-medium hover:bg-blue-50">
              Ver Más
            </Button>
          </div>

          {/* Event Cards */}
          <div className="space-y-4">
            {/* Main Event Card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="h-32 sm:h-40 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 relative flex items-center justify-center overflow-hidden">
                {/* 3D Circus/Carnival Scene */}
                <div className="text-5xl sm:text-6xl z-10 transform hover:scale-110 transition-transform duration-300">
                  🎪
                </div>
                <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-20">
                  <Badge className="bg-white/20 text-white text-xs font-semibold backdrop-blur-sm border border-white/30">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    4.2
                  </Badge>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-4 sm:top-6 left-4 sm:left-6 text-xl sm:text-2xl animate-bounce">🎈</div>
                <div className="absolute bottom-4 sm:bottom-6 right-6 sm:right-8 text-xl sm:text-2xl animate-pulse">
                  🎠
                </div>
                <div className="absolute top-6 sm:top-8 right-8 sm:right-12 text-lg sm:text-xl animate-spin">🎯</div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
              </div>

              <div className="p-4">
                <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2">Feria de Adopción</h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  Adéntrate en un mundo de eventos de adopcion
                </p>

                <div className="flex justify-between items-center">
                  <Badge className="bg-yellow-100 text-yellow-800 text-sm font-semibold px-3 py-1 rounded-full shadow-sm">
                    💰 570
                  </Badge>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-4 sm:px-6 py-2 font-semibold text-sm hover:scale-105 transition-all duration-300 shadow-md">
                    Unirse Ahora
                  </Button>
                </div>
              </div>
            </div>

            {/* Secondary Event Card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="h-24 sm:h-32 bg-gradient-to-br from-green-400 to-blue-500 relative flex items-center justify-center">
                <div className="text-3xl sm:text-4xl transform hover:scale-110 transition-transform duration-300">
                  🏕️
                </div>
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                  <Badge className="bg-white/20 text-white text-xs font-semibold backdrop-blur-sm border border-white/30">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    4.8
                  </Badge>
                </div>
              </div>

              <div className="p-3 sm:p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm sm:text-base">lista de alimentos</h4>
                    <p className="text-xs text-gray-600">Aqui puedes encontrar alimentos que los animales domestigados si pueden consumir</p>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded-full shadow-sm">
                    💰 
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </HeaderCurvo>

      {/* Bottom Navigation */}
      <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
        <div className="bg-blue-600 rounded-full px-4 sm:px-6 py-2 sm:py-3 flex items-center justify-between shadow-lg backdrop-blur-sm">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-blue-500 p-2 rounded-full transition-all duration-300 hover:scale-110"
            onClick={() => onNavegar("bienvenida")}
          >
            <Home className="w-4 sm:w-5 h-4 sm:h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-blue-500 p-2 rounded-full transition-all duration-300 hover:scale-110"
          >
            <MessageCircle className="w-4 sm:w-5 h-4 sm:h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-blue-500 p-2 rounded-full transition-all duration-300 hover:scale-110"
          >
            <Settings className="w-4 sm:w-5 h-4 sm:h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-blue-500 p-2 rounded-full transition-all duration-300 hover:scale-110"
          >
            <Grid3X3 className="w-4 sm:w-5 h-4 sm:h-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
