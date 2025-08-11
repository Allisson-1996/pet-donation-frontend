import express from "express"
// import bcrypt from "bcryptjs"
// import jwt from "jsonwebtoken"

const router = express.Router()

router.post("/register", async (req, res) => {
  try {
    console.log("👤 POST /api/usuarios/register - Registrando usuario:", req.body.email)

    const { email, nombre, telefono, clave } = req.body

    // Validar campos requeridos
    if (!email || !nombre || !clave) {
      return res.status(400).json({
        error: "Faltan campos requeridos: email, nombre, clave",
      })
    }

    // Aquí va tu lógica para registrar usuario
    // const hashedPassword = await bcrypt.hash(clave, 10)
    // const nuevoUsuario = await createUsuario({ email, nombre, telefono, clave: hashedPassword })

    // Datos de ejemplo para testing
    const nuevoUsuario = {
      _id: Date.now().toString(),
      email,
      nombre,
      telefono: telefono || null,
      // No devolver la clave
    }

    res.status(201).json(nuevoUsuario)
  } catch (error) {
    console.error("❌ Error registrando usuario:", error)
    res.status(500).json({ error: "Error al registrar usuario" })
  }
})

router.post("/login", async (req, res) => {
  try {
    console.log("🔐 POST /api/usuarios/login - Login:", req.body.email)

    const { email, clave } = req.body

    // Validar campos requeridos
    if (!email || !clave) {
      return res.status(400).json({
        error: "Email y clave son requeridos",
      })
    }

    // Aquí va tu lógica de autenticación
    // const usuario = await findUsuarioByEmail(email)
    // const isValidPassword = await bcrypt.compare(clave, usuario.clave)

    // Para testing, aceptar credenciales demo
    if (email === "admin@petadopt.com" && clave === "admin123") {
      // const token = jwt.sign({ userId: usuario._id }, process.env.JWT_SECRET, { expiresIn: '24h' })
      const token = "demo-jwt-token-" + Date.now()

      res.status(200).json({
        msg: "Login exitoso",
        token,
      })
    } else {
      res.status(400).json({ error: "Credenciales incorrectas" })
    }
  } catch (error) {
    console.error("❌ Error en login:", error)
    res.status(500).json({ error: "Error en el login" })
  }
})

router.get("/profile", async (req, res) => {
  try {
    console.log("👤 GET /api/usuarios/profile - Obteniendo perfil")

    // Aquí va tu lógica para verificar token y obtener usuario
    // const token = req.headers.authorization?.replace('Bearer ', '')
    // const decoded = jwt.verify(token, process.env.JWT_SECRET)
    // const usuario = await findUsuarioById(decoded.userId)

    // Datos de ejemplo para testing
    const usuario = {
      _id: "admin1",
      email: "admin@petadopt.com",
      nombre: "Administrador",
      telefono: "+1234567890",
    }

    res.status(200).json(usuario)
  } catch (error) {
    console.error("❌ Error obteniendo perfil:", error)
    res.status(401).json({ error: "Token inválido" })
  }
})

export default router
