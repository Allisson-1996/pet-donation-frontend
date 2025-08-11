"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Wifi, WifiOff, RefreshCw, CloudOff, CheckCircle } from "lucide-react"
import { apiService } from "@/lib/api-service"

export function ConnectionStatus() {
  const [status, setStatus] = useState<{
    status: string
    mode?: string
    url?: string
    timestamp?: string
  }>({ status: "checking" })
  const [isChecking, setIsChecking] = useState(false)

  const checkConnection = async () => {
    setIsChecking(true)
    try {
      const result = await apiService.healthCheck()
      setStatus({
        ...result,
        timestamp: new Date().toLocaleTimeString(),
      })
    } catch (error) {
      setStatus({
        status: "error",
        mode: "offline",
        url: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
        timestamp: new Date().toLocaleTimeString(),
      })
    } finally {
      setIsChecking(false)
    }
  }

  const forceReconnect = async () => {
    setIsChecking(true)
    const success = await apiService.forceReconnect()
    if (success) {
      await checkConnection()
    } else {
      setIsChecking(false)
    }
  }

  useEffect(() => {
    checkConnection()
    // Verificar conexión cada 30 segundos
    const interval = setInterval(checkConnection, 30000)
    return () => clearInterval(interval)
  }, [])

  const getStatusConfig = () => {
    if (status.mode === "offline") {
      return {
        icon: <CloudOff className="w-3 h-3" />,
        text: "Modo Demo",
        className: "bg-orange-500 text-white",
        description: "Usando datos de prueba",
      }
    }

    switch (status.status) {
      case "ok":
        return {
          icon: <CheckCircle className="w-3 h-3" />,
          text: "Conectado",
          className: "bg-green-500 text-white",
          description: "Backend conectado",
        }
      case "error":
        return {
          icon: <WifiOff className="w-3 h-3" />,
          text: "Sin conexión",
          className: "bg-red-500 text-white",
          description: "Error de conexión",
        }
      default:
        return {
          icon: <RefreshCw className="w-3 h-3 animate-spin" />,
          text: "Verificando...",
          className: "bg-yellow-500 text-white",
          description: "Verificando estado",
        }
    }
  }

  const config = getStatusConfig()

  return (
    <div className="flex items-center gap-2">
      <Badge className={`${config.className} flex items-center gap-1 text-xs`} title={config.description}>
        {config.icon}
        {config.text}
      </Badge>
      {(status.status === "error" || status.mode === "offline") && (
        <Button
          variant="ghost"
          size="sm"
          onClick={forceReconnect}
          disabled={isChecking}
          className="h-6 px-2 text-xs text-white hover:bg-white/20"
          title="Intentar reconectar"
        >
          {isChecking ? <RefreshCw className="w-3 h-3 animate-spin" /> : <Wifi className="w-3 h-3" />}
        </Button>
      )}
    </div>
  )
}
