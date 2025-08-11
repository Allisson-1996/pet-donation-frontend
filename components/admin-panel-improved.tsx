"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Search, LogOut, PawPrint, Heart, MapPin, AlertCircle } from "lucide-react"
import { apiService, type Mascota } from "@/lib/api-service"
import { useAuth } from "@/contexts/auth-context"
import { ConnectionStatus } from "@/components/connection-status"

export function AdminPanelImproved() {
  const [mascotas, setMascotas] = useState<Mascota[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [editingMascota, setEditingMascota] = useState<Mascota | null>(null)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { user, logout } = useAuth()

  const [formData, setFormData] = useState({
    nombre: "",
    tipo: "",
    raza: "",
    edad: 0,
    descripcion: "",
    adoptado: false,
  })

  useEffect(() => {
    loadMascotas()
  }, [])

  const loadMascotas = async () => {
    try {
      setIsLoading(true)
      setError("")
      const data = await apiService.getMascotas()
      setMascotas(data)
    } catch (err: any) {
      setError(err.message || "Error al cargar mascotas")
      console.error("Error loading mascotas:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      if (editingMascota) {
        await apiService.updateMascota(editingMascota._id!, formData)
      } else {
        await apiService.createMascota(formData)
      }

      resetForm()
      await loadMascotas()
    } catch (err: any) {
      setError(err.message || "Error al guardar mascota")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (mascota: Mascota) => {
    setEditingMascota(mascota)
    setFormData({
      nombre: mascota.nombre,
      tipo: mascota.tipo,
      raza: mascota.raza,
      edad: mascota.edad,
      descripcion: mascota.descripcion,
      adoptado: mascota.adoptado,
    })
    setShowForm(true)
    setError("")
  }

  const handleDelete = async (id: string, nombre: string) => {
    if (confirm(`¿Estás seguro de eliminar a ${nombre}? Esta acción no se puede deshacer.`)) {
      try {
        setError("")
        await apiService.deleteMascota(id)
        await loadMascotas()
      } catch (err: any) {
        setError(err.message || "Error al eliminar mascota")
      }
    }
  }

  const resetForm = () => {
    setFormData({
      nombre: "",
      tipo: "",
      raza: "",
      edad: 0,
      descripcion: "",
      adoptado: false,
    })
    setEditingMascota(null)
    setShowForm(false)
    setError("")
  }

  const filteredMascotas = mascotas.filter(
    (mascota) =>
      mascota.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mascota.tipo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      mascota.raza.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (showForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-300 via-blue-400 to-blue-500 p-4">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold">{editingMascota ? "Editar Mascota" : "Nueva Mascota"}</h1>
                <div className="flex items-center gap-4">
                  <ConnectionStatus />
                  <Button variant="ghost" onClick={resetForm} className="text-white hover:bg-white/20">
                    ✕
                  </Button>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="text"
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className="rounded-2xl"
                      placeholder="Ej: Luna, Max, Mimi..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tipo <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.tipo}
                      onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Seleccionar tipo</option>
                      <option value="Perro">🐕 Perro</option>
                      <option value="Gato">🐱 Gato</option>
                      <option value="Conejo">🐰 Conejo</option>
                      <option value="Ave">🐦 Ave</option>
                      <option value="Otro">🐾 Otro</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Raza <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="text"
                      value={formData.raza}
                      onChange={(e) => setFormData({ ...formData, raza: e.target.value })}
                      className="rounded-2xl"
                      placeholder="Ej: Golden Retriever, Persa..."
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Edad (años) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      min="0"
                      max="30"
                      step="0.1"
                      value={formData.edad}
                      onChange={(e) => setFormData({ ...formData, edad: Number.parseFloat(e.target.value) })}
                      className="rounded-2xl"
                      placeholder="Ej: 2.5"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.descripcion}
                    onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                    placeholder="Describe la personalidad, características especiales, cuidados necesarios..."
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">{formData.descripcion.length}/500 caracteres</p>
                </div>

                <div className="flex items-center p-4 bg-gray-50 rounded-2xl">
                  <input
                    type="checkbox"
                    id="adoptado"
                    checked={formData.adoptado}
                    onChange={(e) => setFormData({ ...formData, adoptado: e.target.checked })}
                    className="mr-3 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <label htmlFor="adoptado" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    Mascota ya adoptada
                  </label>
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-2xl text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 rounded-2xl font-semibold"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        {editingMascota ? "Actualizando..." : "Creando..."}
                      </div>
                    ) : (
                      `${editingMascota ? "Actualizar" : "Crear"} Mascota`
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetForm}
                    disabled={isSubmitting}
                    className="px-6 py-3 rounded-2xl bg-transparent"
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-300 via-blue-400 to-blue-500 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <Card className="bg-white rounded-3xl shadow-2xl mb-6">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-3xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <PawPrint className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Panel de Administración</h1>
                  <p className="text-blue-100">Bienvenido, {user?.nombre}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <ConnectionStatus />
                <Button
                  variant="ghost"
                  onClick={logout}
                  className="text-white hover:bg-white/20 flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Salir
                </Button>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Buscar mascotas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 py-3 rounded-2xl border-gray-200"
                />
              </div>
              <Button
                onClick={() => setShowForm(true)}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-2xl font-semibold flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Nueva Mascota
              </Button>
            </div>
          </div>
        </Card>

        {/* Error global */}
        {error && (
          <Card className="bg-red-50 border-red-200 mb-6">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-red-600">
                <AlertCircle className="w-5 h-5" />
                <span>{error}</span>
              </div>
              <Button variant="ghost" onClick={() => setError("")} className="text-red-600 hover:bg-red-100">
                ✕
              </Button>
            </div>
          </Card>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card className="bg-white rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <PawPrint className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Total Mascotas</p>
                <p className="text-2xl font-bold text-gray-800">{mascotas.length}</p>
              </div>
            </div>
          </Card>
          <Card className="bg-white rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Adoptadas</p>
                <p className="text-2xl font-bold text-gray-800">{mascotas.filter((m) => m.adoptado).length}</p>
              </div>
            </div>
          </Card>
          <Card className="bg-white rounded-2xl p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Disponibles</p>
                <p className="text-2xl font-bold text-gray-800">{mascotas.filter((m) => !m.adoptado).length}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Mascotas Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Cargando mascotas...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMascotas.map((mascota) => (
              <Card
                key={mascota._id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="h-48 bg-gradient-to-br from-blue-200 to-purple-200 flex items-center justify-center relative">
                  <div className="text-6xl">
                    {mascota.tipo === "Perro"
                      ? "🐕"
                      : mascota.tipo === "Gato"
                        ? "🐱"
                        : mascota.tipo === "Conejo"
                          ? "🐰"
                          : mascota.tipo === "Ave"
                            ? "🐦"
                            : "🐾"}
                  </div>
                  <Badge
                    className={`absolute top-3 right-3 ${
                      mascota.adoptado ? "bg-green-500" : "bg-orange-500"
                    } text-white`}
                  >
                    {mascota.adoptado ? "Adoptado" : "Disponible"}
                  </Badge>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{mascota.nombre}</h3>
                  <div className="space-y-1 text-sm text-gray-600 mb-4">
                    <p>
                      <span className="font-medium">Tipo:</span> {mascota.tipo}
                    </p>
                    <p>
                      <span className="font-medium">Raza:</span> {mascota.raza}
                    </p>
                    <p>
                      <span className="font-medium">Edad:</span> {mascota.edad} años
                    </p>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{mascota.descripcion}</p>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(mascota)}
                      className="flex-1 rounded-xl"
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(mascota._id!, mascota.nombre)}
                      className="flex-1 rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Eliminar
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {filteredMascotas.length === 0 && !isLoading && (
          <Card className="bg-white rounded-2xl p-12 text-center">
            <PawPrint className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No hay mascotas</h3>
            <p className="text-gray-500 mb-6">
              {searchTerm ? "No se encontraron mascotas con ese criterio" : "Aún no has agregado mascotas"}
            </p>
            <Button
              onClick={() => setShowForm(true)}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-2xl"
            >
              <Plus className="w-5 h-5 mr-2" />
              Agregar Primera Mascota
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}
