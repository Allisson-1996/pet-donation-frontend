import swaggerAutogen from "swagger-autogen"

const outputFile = "./swagger.json"
const endPointsFiles = ["./index.js"] // Cambiado de app.js a index.js

const doc = {
  info: {
    title: "PETADOPT API - Adopción de Mascotas",
    description: "API completa para la gestión de mascotas y usuarios en la plataforma PETADOPT",
    version: "1.0.0",
    contact: {
      name: "PETADOPT Team",
      email: "admin@petadopt.com",
    },
  },
  host: "localhost:3000", // Cambiado de 5100 a 3000
  basePath: "/api", // Agregado basePath para las rutas /api
  schemes: ["http", "https"],
  consumes: ["application/json"],
  produces: ["application/json"],
  securityDefinitions: {
    bearerAuth: {
      type: "apiKey",
      name: "Authorization",
      in: "header",
      description: "JWT token. Formato: Bearer {token}",
    },
  },
  definitions: {
    Mascota: {
      type: "object",
      required: ["nombre", "tipo", "raza", "edad", "descripcion"],
      properties: {
        _id: {
          type: "string",
          description: "ID único de la mascota",
        },
        nombre: {
          type: "string",
          example: "Luna",
          description: "Nombre de la mascota",
        },
        tipo: {
          type: "string",
          enum: ["Perro", "Gato", "Conejo", "Ave", "Otro"],
          example: "Perro",
          description: "Tipo de mascota",
        },
        raza: {
          type: "string",
          example: "Golden Retriever",
          description: "Raza de la mascota",
        },
        edad: {
          type: "number",
          example: 2,
          description: "Edad en años",
        },
        descripcion: {
          type: "string",
          example: "Mascota muy cariñosa y juguetona",
          description: "Descripción detallada de la mascota",
        },
        adoptado: {
          type: "boolean",
          example: false,
          description: "Estado de adopción",
        },
        imagen: {
          type: "string",
          example: "/images/luna.jpg",
          description: "URL de la imagen de la mascota",
        },
        createdAt: {
          type: "string",
          format: "date-time",
          description: "Fecha de creación",
        },
        updatedAt: {
          type: "string",
          format: "date-time",
          description: "Fecha de última actualización",
        },
      },
    },
    Usuario: {
      type: "object",
      required: ["email", "nombre", "clave"],
      properties: {
        _id: {
          type: "string",
          description: "ID único del usuario",
        },
        email: {
          type: "string",
          format: "email",
          example: "usuario@petadopt.com",
          description: "Email del usuario",
        },
        nombre: {
          type: "string",
          example: "Juan Pérez",
          description: "Nombre completo del usuario",
        },
        telefono: {
          type: "string",
          example: "+1234567890",
          description: "Teléfono del usuario (opcional)",
        },
        clave: {
          type: "string",
          example: "password123",
          description: "Contraseña del usuario",
        },
      },
    },
    LoginRequest: {
      type: "object",
      required: ["email", "clave"],
      properties: {
        email: {
          type: "string",
          format: "email",
          example: "admin@petadopt.com",
        },
        clave: {
          type: "string",
          example: "admin123",
        },
      },
    },
    LoginResponse: {
      type: "object",
      properties: {
        msg: {
          type: "string",
          example: "Login exitoso",
        },
        token: {
          type: "string",
          example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        },
      },
    },
    Error: {
      type: "object",
      properties: {
        error: {
          type: "string",
          example: "Mensaje de error",
        },
      },
    },
    HealthCheck: {
      type: "object",
      properties: {
        status: {
          type: "string",
          example: "ok",
        },
        message: {
          type: "string",
          example: "PETADOPT API is running",
        },
        timestamp: {
          type: "string",
          format: "date-time",
        },
        mode: {
          type: "string",
          example: "online",
        },
      },
    },
  },
}

// Generar la documentación
swaggerAutogen()(outputFile, endPointsFiles, doc).then(() => {
  console.log("✅ Documentación Swagger generada exitosamente")
  console.log("📚 Archivo: ./swagger.json")
  console.log("🌐 Disponible en: http://localhost:3000/doc")
})
