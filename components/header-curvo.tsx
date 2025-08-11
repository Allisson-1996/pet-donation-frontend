"use client"

import type React from "react"

import { Badge } from "@/components/ui/badge"

interface HeaderCurvoProps {
  titulo: string
  subtitulo?: string
  usuario?: string
  monedas?: number
  backgroundColor?: string
  contentBackgroundColor?: string
  children?: React.ReactNode
}

export function HeaderCurvo({
  titulo,
  subtitulo,
  usuario = "Usuario",
  monedas = 100,
  backgroundColor = "bg-blue-600",
  contentBackgroundColor = "#f9fafb",
  children,
}: HeaderCurvoProps) {
  return (
    <>
      {/* Status Bar */}
      <div
        className={`flex justify-between items-center p-3 sm:p-4 ${backgroundColor} text-white text-xs sm:text-sm font-medium rounded-t-3xl`}
      >
        <span className="font-semibold">9:41</span>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="w-6 sm:w-8 h-6 sm:h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs border-2 border-white overflow-hidden shadow-sm">
              🐕
            </div>
            {usuario !== "Usuario" && (
              <span className="text-xs sm:text-sm font-medium hidden sm:inline">{usuario}</span>
            )}
            {usuario === "Usuario" && (
              <div className="w-6 sm:w-8 h-6 sm:h-8 bg-blue-400/60 rounded-full flex items-center justify-center text-xs border-2 border-white/50 overflow-hidden">
                👤
              </div>
            )}
          </div>

          <div className="flex items-center gap-1">
            <div className="w-5 sm:w-6 h-5 sm:h-6 bg-blue-500 rounded-full flex items-center justify-center border border-white/30 shadow-sm">
              <span className="text-xs">🎮</span>
            </div>
          </div>

          <Badge className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 sm:px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <span className="text-yellow-600">💰</span>
            <span>{monedas}</span>
          </Badge>

          <div className="flex items-center gap-1">
            <div className="flex gap-0.5">
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
              <div className="w-1 h-1 bg-white rounded-full"></div>
            </div>
            <div className="w-5 sm:w-6 h-2 sm:h-3 border border-white rounded-sm relative ml-1">
              <div className="w-3 sm:w-4 h-0.5 sm:h-1 bg-white rounded-sm absolute top-0.5 left-0.5"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Header with Organic Curve */}
      <div className={`relative ${backgroundColor} text-white px-4 sm:px-6 pb-6 sm:pb-8`}>
        <div className="pt-2">
          <h1 className="text-lg sm:text-xl font-bold text-center sm:text-left mb-2 sm:mb-4">{titulo}</h1>
          {subtitulo && <p className="text-sm text-blue-100 text-center sm:text-left">{subtitulo}</p>}
        </div>

        {/* Organic Wave SVG - Responsive */}
        <div className="absolute bottom-0 left-0 right-0 h-6 sm:h-8">
          <svg
            viewBox="0 0 400 40"
            className="w-full h-full"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="wave-shadow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.1" />
              </filter>
            </defs>
            <path
              d="M0,20 C80,8 120,32 200,20 C280,8 320,32 400,20 L400,40 L0,40 Z"
              fill={contentBackgroundColor}
              filter="url(#wave-shadow)"
            />
          </svg>
        </div>
      </div>

      {children}
    </>
  )
}
