import type { Mascota, Usuario } from "./api-service"

export const mockMascotas: Mascota[] = [
  {
    _id: "1",
    nombre: "Luna",
    tipo: "Perro",
    raza: "Golden Retriever",
    edad: 2,
    descripcion:
      "Luna es una perra muy cariñosa y juguetona. Le encanta correr en el parque y jugar con niños. Está completamente vacunada y lista para encontrar su hogar definitivo.",
    adoptado: false,
    imagen: "/images/golden-puppy-1.jpg",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    _id: "2",
    nombre: "Max",
    tipo: "Perro",
    raza: "Labrador",
    edad: 1,
    descripcion:
      "Max es un cachorro energético y muy inteligente. Le gusta aprender trucos nuevos y es perfecto para familias activas. Muy sociable con otros perros.",
    adoptado: false,
    imagen: "/images/golden-puppy-2.jpg",
    createdAt: "2024-01-16T10:00:00Z",
    updatedAt: "2024-01-16T10:00:00Z",
  },
  {
    _id: "3",
    nombre: "Mimi",
    tipo: "Gato",
    raza: "Persa",
    edad: 3,
    descripcion:
      "Mimi es una gata muy elegante y tranquila. Le gusta tomar siestas al sol y ser mimada. Perfecta para personas que buscan una compañía relajante.",
    adoptado: false,
    imagen: "/images/cat-1.jpg",
    createdAt: "2024-01-17T10:00:00Z",
    updatedAt: "2024-01-17T10:00:00Z",
  },
  {
    _id: "4",
    nombre: "Buddy",
    tipo: "Perro",
    raza: "Beagle",
    edad: 4,
    descripcion:
      "Buddy es un perro muy leal y protector. Excelente con niños y muy obediente. Ha sido entrenado en comandos básicos y camina muy bien con correa.",
    adoptado: false,
    imagen: "/images/dog-2.jpg",
    createdAt: "2024-01-18T10:00:00Z",
    updatedAt: "2024-01-18T10:00:00Z",
  },
  {
    _id: "5",
    nombre: "Coco",
    tipo: "Conejo",
    raza: "Holland Lop",
    edad: 1,
    descripcion:
      "Coco es un conejito muy dulce y juguetón. Le encanta saltar y explorar. Es perfecto para apartamentos y muy fácil de cuidar.",
    adoptado: true,
    createdAt: "2024-01-19T10:00:00Z",
    updatedAt: "2024-01-20T10:00:00Z",
  },
]

export const mockUsuario: Usuario = {
  _id: "admin1",
  email: "admin@petadopt.com",
  nombre: "Administrador",
  telefono: "+1234567890",
}
