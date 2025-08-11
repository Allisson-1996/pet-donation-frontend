import "dotenv/config"
import express from "express"
import cors from "cors"
import routesMascotas from "./routes/mascotasR.js"
import routesUsuarios from "./routes/usuariosR.js"
import bodyParser from "body-parser"
import dbClient from "./config/dbClient.js"
import swaggerUI from "swagger-ui-express"
import fs from "fs"

const app = express()

// Configuración CORS más permisiva para desarrollo
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001", "http://127.0.0.1:3000", "http://127.0.0.1:3001"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  }),
)

// Middleware para parsing
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// Health check endpoint (CRÍTICO para el frontend)
app.get("/api/health", (req, res) => {
  console.log("🏥 Health check requested")
  res.json({
    status: "ok",
    message: "PETADOPT API is running",
    timestamp: new Date().toISOString(),
    mode: "online",
  })
})

// Swagger documentation
try {
  const swaggerDocumentation = JSON.parse(fs.readFileSync("./swagger.json", "utf-8"))
  app.use("/doc", swaggerUI.serve, swaggerUI.setup(swaggerDocumentation))
  console.log("📚 Swagger documentation loaded")
} catch (error) {
  console.warn("⚠️ No se pudo cargar swagger.json:", error.message)
}

// IMPORTANTE: Mapear las rutas correctamente
// Tu backend usa /pets y /users, pero el frontend espera /api/mascotas y /api/usuarios

// Opción 1: Cambiar las rutas del backend (RECOMENDADO)
app.use("/api/mascotas", routesMascotas) // Cambiar de /pets a /api/mascotas
app.use("/api/usuarios", routesUsuarios) // Cambiar de /users a /api/usuarios

// Opción 2: Mantener compatibilidad con ambas rutas
app.use("/pets", routesMascotas) // Mantener rutas originales
app.use("/users", routesUsuarios) // Mantener rutas originales

// Middleware de logging para debug
app.use((req, res, next) => {
  console.log(`📡 ${req.method} ${req.path}`)
  next()
})

// Middleware para manejar rutas no encontradas
app.use("*", (req, res) => {
  console.log(`❌ Ruta no encontrada: ${req.method} ${req.originalUrl}`)
  res.status(404).json({
    error: "Endpoint no encontrado",
    path: req.originalUrl,
    method: req.method,
    availableEndpoints: [
      "GET /api/health",
      "GET /api/mascotas",
      "POST /api/mascotas",
      "GET /api/mascotas/:id",
      "PUT /api/mascotas/:id",
      "DELETE /api/mascotas/:id",
      "POST /api/usuarios/register",
      "POST /api/usuarios/login",
      "GET /api/usuarios/profile",
    ],
  })
})

// Middleware global de manejo de errores
app.use((error, req, res, next) => {
  console.error("❌ Error del servidor:", error)
  res.status(500).json({
    error: "Error interno del servidor",
    message: process.env.NODE_ENV === "development" ? error.message : "Algo salió mal",
  })
})

// Iniciar servidor
const startServer = async () => {
  try {
    // Verificar conexión a la base de datos
    if (dbClient && typeof dbClient.conectar === "function") {
      await dbClient.conectar()
      console.log("✅ Base de datos conectada")
    } else {
      console.warn("⚠️ dbClient no disponible, continuando sin DB")
    }

    const PORT = process.env.PORT || 3000

    app.listen(PORT, () => {
      console.log(`🚀 Servidor PETADOPT activo en puerto ${PORT}`)
      console.log(`📚 Documentación: http://localhost:${PORT}/doc`)
      console.log(`🏥 Health check: http://localhost:${PORT}/api/health`)
      console.log(`🐾 API Mascotas: http://localhost:${PORT}/api/mascotas`)
      console.log(`👤 API Usuarios: http://localhost:${PORT}/api/usuarios`)
      console.log(``)
      console.log(`🔧 Rutas de compatibilidad:`)
      console.log(`   http://localhost:${PORT}/pets (original)`)
      console.log(`   http://localhost:${PORT}/users (original)`)
    })
  } catch (error) {
    console.error("❌ Error al iniciar el servidor:", error)
    process.exit(1)
  }
}

// Manejo de cierre graceful
process.on("SIGINT", async () => {
  console.log("\n🔄 Cerrando servidor...")
  try {
    if (dbClient && typeof dbClient.cerrarConexion === "function") {
      await dbClient.cerrarConexion()
      console.log("✅ Base de datos desconectada")
    }
    process.exit(0)
  } catch (error) {
    console.error("❌ Error al cerrar la base de datos:", error)
    process.exit(1)
  }
})

// Iniciar el servidor
startServer()
