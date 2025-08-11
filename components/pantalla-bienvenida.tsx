"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

interface PantallaBienvenidaProps {
  onSiguiente: () => void
}

export function PantallaBienvenida({ onSiguiente }: PantallaBienvenidaProps) {
  return (
    <div className="w-full max-w-sm mx-auto bg-gradient-to-b from-blue-600 to-blue-700 rounded-3xl shadow-2xl overflow-hidden relative">
      {/* Status Bar - Exacto al mockup */}
      <div className="flex justify-between items-center p-4 text-white text-sm font-medium">
        <span>9:41</span>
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
      <div className="px-8 pb-8 pt-4 text-center relative">
        {/* Real Pet Image */}
        <div className="mb-8 relative">
          <div className="w-48 h-64 mx-auto relative rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/images/golden-puppy-1.jpg"
              alt="Adorable Golden Retriever"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
          </div>
        </div>

        {/* Glassmorphism Card */}
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 mb-8 border border-white/20">
          <h1 className="text-2xl font-bold text-white mb-2 leading-tight">PETADOPT</h1>
          <p className="text-blue-100 text-sm mb-4 font-medium">Adopción de mascotas</p>
          <p className="text-blue-100 text-sm leading-relaxed">
            Experiencia segura e imaginativa
            <br />
            de adopción diseñada
            <br />
            ¡especialmente para conectar corazones!
          </p>
        </div>

        {/* Action Button */}
        <Button
          onClick={onSiguiente}
          className="w-14 h-14 rounded-full bg-white text-blue-600 hover:bg-blue-50 shadow-lg hover:scale-110 transition-all duration-300 border-none"
        >
          <ArrowRight className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}
