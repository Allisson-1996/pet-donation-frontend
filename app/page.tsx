"use client"

import { useState } from "react"
import { LoginForm } from "@/components/login-form"
import { AdminPanelImproved } from "@/components/admin-panel-improved"
import { PantallaBienvenida3D } from "@/components/pantalla-bienvenida-3d"
import { PantallaSeleccion3D } from "@/components/pantalla-seleccion-3d"
import { PantallaEventos3D } from "@/components/pantalla-eventos-3d"
import { useAuth } from "@/contexts/auth-context"
import { DebugPanel } from "@/components/debug-panel"

export default function App() {
  const [pantallaActual, setPantallaActual] = useState<"bienvenida" | "seleccion" | "eventos" | "admin">("bienvenida")
  const [showLogin, setShowLogin] = useState(false)
  const { isAuthenticated, isLoading, user, error, clearError } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-spin">
              <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                <div className="text-2xl">🐕</div>
              </div>
            </div>
          </div>
          <div className="text-white text-3xl font-bold mb-2">ADOPTA UN AMIGO</div>
          <div className="text-blue-100 text-sm">Adoptar es un acto de amor que transforma vidas y</div>
        </div>
      </div>
    )
  }

  if (showLogin || (isAuthenticated && pantallaActual === "admin")) {
    if (isAuthenticated && pantallaActual === "admin") {
      return <AdminPanelImproved />
    }
    return (
      <LoginForm
        onSuccess={() => {
          setShowLogin(false)
          setPantallaActual("admin")
          clearError()
        }}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 p-2 sm:p-4 lg:p-8">
      {/* Admin Access Button - 3D Style */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={() => {
            setShowLogin(true)
            clearError()
          }}
          className="bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium hover:from-white/30 hover:to-white/20 transition-all duration-300 flex items-center gap-2 shadow-xl border border-white/20"
        >
          {isAuthenticated ? (
            <>
              <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-xs">
                👤
              </div>
              Panel Admin
            </>
          ) : (
            <>
              <div className="w-6 h-6 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center text-xs">
                🔐
              </div>
              Admin Login
            </>
          )}
        </button>
      </div>

      {/* Demo Mode Indicator - 3D Style */}
      {process.env.NODE_ENV === "development" && (
        <div className="absolute top-4 left-4 z-40">
          <div className="bg-gradient-to-r from-orange-500/90 to-red-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2 shadow-xl border border-orange-300/30">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            3D Demo Mode
          </div>
        </div>
      )}

      {/* Error global - 3D Style */}
      {error && (
        <div className="absolute top-20 right-4 z-50 max-w-sm">
          <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center justify-between backdrop-blur-sm border border-red-300/30">
            <span className="text-sm">{error}</span>
            <button onClick={clearError} className="ml-2 text-white hover:text-red-200 transition-colors">
              ✕
            </button>
          </div>
        </div>
      )}

      <div className="container mx-auto max-w-7xl">
        {/* Mobile View - Single Screen */}
        <div className="lg:hidden">
          <div className="flex justify-center">
            {pantallaActual === "bienvenida" && (
              <PantallaBienvenida3D onSiguiente={() => setPantallaActual("seleccion")} />
            )}
            {pantallaActual === "seleccion" && <PantallaSeleccion3D onNavegar={setPantallaActual} />}
            {pantallaActual === "eventos" && <PantallaEventos3D onNavegar={setPantallaActual} />}
          </div>
        </div>

        {/* Desktop/Tablet View - Three Screens */}
        <div className="hidden lg:flex gap-6 justify-center items-start">
          <PantallaBienvenida3D onSiguiente={() => setPantallaActual("seleccion")} />
          <PantallaSeleccion3D onNavegar={setPantallaActual} />
          <PantallaEventos3D onNavegar={setPantallaActual} />
        </div>
      </div>

      {/* Debug Panel - Solo en desarrollo */}
      {process.env.NODE_ENV === "development" && <DebugPanel />}
    </div>
  )
}
