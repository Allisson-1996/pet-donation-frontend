"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, Server, AlertTriangle, CheckCircle, XCircle, Cloud, Database, Wifi } from "lucide-react"
import { apiService } from "@/lib/api-service"

export function DebugPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<{
    status: string
    mode?: string
    url?: string
    timestamp?: string
  }>({ status: "checking" })
  const [isChecking, setIsChecking] = useState(false)
  const [testResults, setTestResults] = useState<string[]>([])

  const checkConnection = async () => {
    setIsChecking(true)
    try {
      const result = await apiService.healthCheck()
      setConnectionStatus({
        ...result,
        timestamp: new Date().toLocaleTimeString(),
      })
    } catch (error) {
      setConnectionStatus({
        status: "error",
        mode: "offline",
        url: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
        timestamp: new Date().toLocaleTimeString(),
      })
    } finally {
      setIsChecking(false)
    }
  }

  useEffect(() => {
    checkConnection()
  }, [])

  const testEndpoints = async () => {
    console.log("🧪 Probando endpoints de la API...")
    const results: string[] = []

    // Test health endpoint
    try {
      const health = await apiService.healthCheck()
      results.push(`✅ Health: ${health.status} (${health.mode || "unknown"})`)
    } catch (error) {
      results.push(`❌ Health: ${error}`)
    }

    // Test mascotas endpoint
    try {
      const mascotas = await apiService.getMascotas()
      results.push(`✅ Mascotas: ${mascotas.length} encontradas`)
      console.log("✅ Endpoint mascotas funcionando:", mascotas)
    } catch (error) {
      results.push(`❌ Mascotas: ${error}`)
      console.error("❌ Endpoint mascotas falló:", error)
    }

    // Test login endpoint
    try {
      await apiService.login("admin@petadopt.com", "admin123")
      results.push(`✅ Login: Credenciales demo funcionan`)
    } catch (error) {
      results.push(`❌ Login: ${error}`)
    }

    setTestResults(results)
  }

  const clearTestResults = () => {
    setTestResults([])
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

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 left-4 z-50 bg-gray-800 hover:bg-gray-700 text-white rounded-full w-12 h-12 p-0 shadow-lg"
        title="Panel de Debug"
      >
        🔧
      </Button>
    )
  }

  return (
    <Card className="fixed bottom-4 left-4 z-50 w-96 bg-white shadow-2xl rounded-2xl overflow-hidden max-h-[80vh] overflow-y-auto">
      <div className="bg-gray-800 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Server className="w-5 h-5" />
          <span className="font-semibold">Panel de Debug</span>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)} className="text-white hover:bg-gray-700 p-1">
          ✕
        </Button>
      </div>

      <div className="p-4 space-y-4">
        {/* Connection Status */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
            {connectionStatus.status === "ok" ? (
              <CheckCircle className="w-4 h-4 text-green-500" />
            ) : connectionStatus.status === "error" ? (
              <XCircle className="w-4 h-4 text-red-500" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-yellow-500" />
            )}
            Estado de Conexión
          </h3>
          <div className="space-y-2">
            <Badge
              className={`${
                connectionStatus.mode === "offline"
                  ? "bg-orange-500"
                  : connectionStatus.status === "ok"
                    ? "bg-green-500"
                    : connectionStatus.status === "error"
                      ? "bg-red-500"
                      : "bg-yellow-500"
              } text-white flex items-center gap-1 w-fit`}
            >
              {connectionStatus.mode === "offline" ? (
                <>
                  <Cloud className="w-3 h-3" />
                  Modo Demo
                </>
              ) : connectionStatus.status === "ok" ? (
                <>
                  <Database className="w-3 h-3" />
                  Conectado
                </>
              ) : connectionStatus.status === "error" ? (
                <>
                  <XCircle className="w-3 h-3" />
                  Desconectado
                </>
              ) : (
                <>
                  <RefreshCw className="w-3 h-3 animate-spin" />
                  Verificando...
                </>
              )}
            </Badge>
            {connectionStatus.url && <p className="text-xs text-gray-600 break-all">URL: {connectionStatus.url}</p>}
            {connectionStatus.timestamp && (
              <p className="text-xs text-gray-500">Última verificación: {connectionStatus.timestamp}</p>
            )}
          </div>
        </div>

        {/* Mode Info */}
        {connectionStatus.mode === "offline" && (
          <div className="bg-orange-50 p-3 rounded-xl border border-orange-200">
            <h4 className="font-medium text-orange-800 mb-2 flex items-center gap-2">
              <Cloud className="w-4 h-4" />
              Modo Demo Activo
            </h4>
            <p className="text-xs text-orange-700 mb-2">
              La aplicación está funcionando con datos de prueba porque no se puede conectar al backend.
            </p>
            <div className="text-xs text-orange-600">
              <p>• Datos de mascotas simulados</p>
              <p>• Login demo: admin@petadopt.com / admin123</p>
              <p>• Todas las funciones disponibles</p>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-2">
          <Button
            onClick={checkConnection}
            disabled={isChecking}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isChecking ? "animate-spin" : ""}`} />
            {isChecking ? "Verificando..." : "Verificar Conexión"}
          </Button>

          <Button
            onClick={forceReconnect}
            disabled={isChecking}
            variant="outline"
            className="w-full rounded-xl bg-transparent flex items-center gap-2"
          >
            <Wifi className="w-4 h-4" />
            Forzar Reconexión
          </Button>

          <Button onClick={testEndpoints} variant="outline" className="w-full rounded-xl bg-transparent">
            🧪 Probar Endpoints
          </Button>

          {testResults.length > 0 && (
            <Button onClick={clearTestResults} variant="ghost" className="w-full rounded-xl text-gray-600">
              Limpiar Resultados
            </Button>
          )}
        </div>

        {/* Test Results */}
        {testResults.length > 0 && (
          <div className="bg-gray-50 p-3 rounded-xl">
            <h4 className="font-medium text-gray-800 mb-2">Resultados de Prueba:</h4>
            <div className="space-y-1 text-xs">
              {testResults.map((result, index) => (
                <p key={index} className={result.startsWith("✅") ? "text-green-600" : "text-red-600"}>
                  {result}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Environment Info */}
        <div className="bg-gray-50 p-3 rounded-xl">
          <h4 className="font-medium text-gray-800 mb-2">Configuración:</h4>
          <div className="space-y-1 text-xs text-gray-600">
            <p>API URL: {process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api (por defecto)"}</p>
            <p>Entorno: {process.env.NODE_ENV || "development"}</p>
            <p>Token: {typeof window !== "undefined" && localStorage.getItem("token") ? "Presente" : "No presente"}</p>
            <p>Modo: {apiService.getMode()}</p>
          </div>
        </div>

        {/* Quick Fixes */}
        <div className="bg-blue-50 p-3 rounded-xl">
          <h4 className="font-medium text-blue-800 mb-2">Instrucciones:</h4>
          <div className="space-y-1 text-xs text-blue-700">
            <p>
              <strong>Para conectar con tu backend:</strong>
            </p>
            <p>1. Ejecuta tu servidor en puerto 3000</p>
            <p>2. Verifica que /api/health responda</p>
            <p>3. Configura CORS correctamente</p>
            <p>4. Haz clic en "Verificar Conexión"</p>
            <br />
            <p>
              <strong>Endpoints esperados:</strong>
            </p>
            <p>• GET /api/health</p>
            <p>• GET /api/mascotas</p>
            <p>• POST /api/usuarios/login</p>
            <br />
            <p>
              <strong>Modo Demo:</strong>
            </p>
            <p>• Funciona sin backend</p>
            <p>• Datos de prueba incluidos</p>
            <p>• Todas las funciones disponibles</p>
          </div>
        </div>
      </div>
    </Card>
  )
}
