"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

interface WelcomeScreenProps {
  onNext: () => void
}

export function WelcomeScreen({ onNext }: WelcomeScreenProps) {
  return (
    <Card className="w-full max-w-sm mx-auto bg-gradient-to-b from-blue-500 to-blue-600 border-none shadow-2xl overflow-hidden">
      {/* Status Bar */}
      <div className="flex justify-between items-center p-4 text-white text-sm">
        <span className="font-medium">9:41</span>
        <div className="flex items-center gap-1">
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white rounded-full"></div>
            <div className="w-1 h-1 bg-white rounded-full"></div>
          </div>
          <div className="w-6 h-3 border border-white rounded-sm">
            <div className="w-4 h-1 bg-white rounded-sm m-0.5"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-8 pt-4 text-center">
        {/* Pet Character Illustration */}
        <div className="mb-8 relative">
          <div className="w-48 h-48 mx-auto bg-gradient-to-br from-orange-300 to-orange-400 rounded-3xl flex items-center justify-center shadow-lg">
            <div className="text-6xl">🐕</div>
          </div>
        </div>

        {/* Title and Description */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-4 leading-tight">
            encuentra a tu mejor compañero
            <br />
            
          </h1>
          <p className="text-blue-100 text-sm leading-relaxed px-4">
            adopcion de mascota segura y amorosa
            <br />
            experiencia diseñada para conectar
            <br />
            corazones y hogares
          </p>
        </div>

        {/* Action Button */}
        <Button onClick={onNext} className="w-12 h-12 rounded-full bg-white text-blue-600 hover:bg-blue-50 shadow-lg">
          <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </Card>
  )
}
