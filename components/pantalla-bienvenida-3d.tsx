"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface PantallaBienvenida3DProps {
  onSiguiente: () => void
}

export function PantallaBienvenida3D({ onSiguiente }: PantallaBienvenida3DProps) {
  return (
    <div className="w-full max-w-sm mx-auto bg-gradient-to-b from-blue-500 via-blue-600 to-blue-700 rounded-3xl shadow-2xl overflow-hidden relative">
      {/* Status Bar */}
      <div className="flex justify-between items-center p-4 text-white text-sm font-medium">
        <span className="font-semibold">9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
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

      {/* Main Content */}
      <div className="px-8 pb-8 pt-4 text-center relative min-h-[600px] flex flex-col justify-between">
        {/* 3D Character */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative">
            {/* 3D Dog Character Placeholder */}
            <div className="w-64 h-80 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-orange-300 via-orange-400 to-orange-500 rounded-3xl shadow-2xl flex items-center justify-center">
                {/* 3D Dog Character */}
                <div className="text-8xl transform hover:scale-110 transition-transform duration-500">🐕</div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-white/20 rounded-full animate-bounce"></div>
              <div className="absolute -top-2 -right-6 w-6 h-6 bg-white/15 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-white/10 rounded-full animate-bounce delay-300"></div>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/5 to-white/10 rounded-3xl"></div>
            </div>
          </div>
        </div>

        {/* Text Content with Glassmorphism */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20 shadow-xl">
          <h1 className="text-2xl font-bold text-white mb-4 leading-tight">
            
            <br />
            PETADOPT 
          </h1>
          <p className="text-blue-100 text-sm leading-relaxed mb-6">
            ADOPTA NO COMPRES
            <br />
            ¡Una experiencia de adopción de mascotas segura e imaginativa

            <br />
            diseñada especialmente para familias amorosas!
          </p>

          {/* Action Button */}
          <Button
            onClick={onSiguiente}
            className="w-16 h-16 rounded-full bg-white text-blue-600 hover:bg-blue-50 shadow-xl hover:scale-110 transition-all duration-300 border-none flex items-center justify-center"
          >
            <ArrowRight className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  )
}
