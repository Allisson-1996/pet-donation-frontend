"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Star, Home, MessageCircle, Settings, Grid3X3 } from "lucide-react"

interface PantallaEventos3DProps {
  onNavegar: (pantalla: "bienvenida" | "seleccion" | "eventos") => void
}

export function PantallaEventos3D({ onNavegar }: PantallaEventos3DProps) {
  return (
    <div className="w-full max-w-sm mx-auto bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700 rounded-3xl shadow-2xl overflow-hidden">
      {/* Status Bar */}
      <div className="flex justify-between items-center p-4 text-white text-sm font-medium">
        <span className="font-semibold">9:41</span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-xs border-2 border-white overflow-hidden">
              🐕
            </div>
            <span className="text-sm font-medium">Kenjiro</span>
          </div>
          <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center border border-white/30">
            <span className="text-xs">🎮</span>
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

      {/* Header */}
      <div className="text-center text-white px-6 pb-6">
        <h1 className="text-xl font-bold"> EVENTOS DE ADOCIÒN PETADOPT </h1>
      </div>

      {/* Organic Wave */}
      <div className="relative">
        <svg viewBox="0 0 400 40" className="w-full h-8" preserveAspectRatio="none">
          <path
            d="M0,20 C100,5 150,35 200,20 C250,5 300,35 400,20 L400,40 L0,40 Z"
            fill="white"
            className="drop-shadow-sm"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="bg-white px-6 pt-4 pb-20 min-h-[500px]">
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search Events"
            className="pl-12 pr-12 py-3 bg-gray-50 border-gray-200 rounded-2xl text-sm"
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
          <h2 className="text-lg font-semibold text-gray-800">EVENTOS POPULARES</h2>
          <Button variant="ghost" className="text-blue-600 text-sm font-medium">
            Ver Mas
          </Button>
        </div>

        {/* Event Cards */}
        <div className="space-y-4">
          {/* Main Event Card - 3D Style */}
          <div className="bg-gradient-to-br from-red-400 via-pink-500 to-purple-600 rounded-3xl overflow-hidden shadow-2xl relative">
            {/* 3D Circus Scene */}
            <div className="h-40 relative flex items-center justify-center overflow-hidden">
              {/* 3D Circus Elements */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-purple-600"></div>

              {/* Floating 3D elements */}
              <div className="absolute top-4 left-4 text-2xl animate-bounce">🐩 </div>
              <div className="absolute top-6 right-6 text-xl animate-pulse">🎈</div>
              <div className="absolute bottom-4 left-6 text-lg animate-bounce delay-300">🎠</div>
              <div className="absolute bottom-6 right-8 text-xl animate-spin slow">😸</div>

              {/* Main 3D Circus */}
              <div className="text-6xl z-10 transform hover:scale-110 transition-transform duration-300">🎪</div>

              {/* Rating Badge */}
              <div className="absolute top-4 right-4 z-20">
                <Badge className="bg-white/20 text-white text-xs font-semibold backdrop-blur-sm border border-white/30">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  4.2
                </Badge>
              </div>

              {/* Glassmorphism overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>

            <div className="p-4 bg-white">
              <h3 className="text-lg font-bold text-gray-800 mb-2">PETADOPT</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                 ofrece numerosos eventos en los cuales puedes rescatra una vida 
              </p>
              <div className="flex justify-between items-center">
                <Badge className="bg-yellow-100 text-yellow-800 text-sm font-semibold px-3 py-1 rounded-full">
                  🐶
                </Badge>
                <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full px-6 py-2 font-semibold text-sm hover:scale-105 transition-all duration-300 shadow-lg">
                  Join Now
                </Button>
              </div>
            </div>
          </div>

          {/* Secondary Event Card - 3D Style */}
          <div className="bg-gradient-to-br from-green-400 to-blue-500 rounded-3xl overflow-hidden shadow-xl">
            <div className="h-24 relative flex items-center justify-center">
              <div className="text-3xl transform hover:scale-110 transition-transform duration-300">🏕️</div>
              <div className="absolute top-2 right-3">
                <Badge className="bg-white/20 text-white text-xs font-semibold backdrop-blur-sm border border-white/30">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  4.8
                </Badge>
              </div>
            </div>
            <div className="p-3 bg-white">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold text-gray-800 text-sm">lista de mascotas</h4>
                  <p className="text-xs text-gray-600">dame tù mano y te dare mi garrita🐕</p>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded-full">
                  🐰
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation - 3D Style */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-full px-6 py-3 flex items-center justify-between shadow-2xl backdrop-blur-sm border border-blue-400/30">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-300 hover:scale-110"
            onClick={() => onNavegar("bienvenida")}
          >
            <Home className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-300 hover:scale-110"
          >
            <MessageCircle className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-300 hover:scale-110"
          >
            <Settings className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 p-2 rounded-full transition-all duration-300 hover:scale-110"
          >
            <Grid3X3 className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
