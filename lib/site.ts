// Número de WhatsApp de la asesora (formato internacional sin "+", con código de país 51 = Perú).
// Cambia este valor por el número real de la asesora.
export const WHATSAPP_NUMBER = "51999888777"

export const ADVISOR = {
  name: "Daiann",
  role: "Asesora Inmobiliaria",
  company: "Emanuel Inmobiliaria",
  phone: "+51 999 888 777",
  email: "contacto@emanuelinmobiliaria.pe",
}

export type Project = {
  id: string
  name: string
  tagline: string
  status: "Entregado" | "En desarrollo"
  statusDetail: string
  delivery: string
  lotSize: string
  image: string
  imageAlt: string
  description: string
  highlights: string[]
  featured: boolean
}

export const PROJECTS: Project[] = [
  {
    id: "sumaq-wasi",
    name: "Sumaq Wasi",
    tagline: "Tu casa de campo lista para disfrutar",
    status: "Entregado",
    statusDetail: "Entrega inmediata",
    delivery: "Listo para compra inmediata",
    lotSize: "Desde 200 m²",
    image: "/images/sumaq-wasi-1.jpg",
    imageAlt:
      "Vista aérea de una casa de campo en el proyecto Sumaq Wasi con techos de teja, jardines y áreas verdes",
    description:
      "Un proyecto consolidado y entregado, rodeado de amplias áreas verdes y campos de cultivo. Lotes y casas de campo listas para habitar, ideales para quienes buscan estrenar su segundo hogar de inmediato.",
    highlights: [
      "Entrega inmediata, listo para habitar",
      "Casas con techos de teja y jardines maduros",
      "Entorno campestre con áreas verdes",
      "Cercado perimetral y acceso independiente",
    ],
    featured: true,
  },
  {
    id: "fina-estampa",
    name: "Fina Estampa",
    tagline: "Elegancia campestre para toda la familia",
    status: "Entregado",
    statusDetail: "Entrega inmediata",
    delivery: "Listo para compra inmediata",
    lotSize: "Desde 200 m²",
    image: "/images/fina-estampa-1.png",
    imageAlt:
      "Casa de campo entregada del proyecto Fina Estampa con jardín amplio, piscina y palmeras",
    description:
      "Casas de campo terminadas con acabados de primera, amplios jardines y piscina. Un proyecto entregado pensado para el descanso familiar, con la tranquilidad de una comunidad ya consolidada.",
    highlights: [
      "Entrega inmediata, listo para habitar",
      "Amplios jardines y áreas de piscina",
      "Acabados de primera calidad",
      "Comunidad campestre consolidada",
    ],
    featured: true,
  },
  {
    id: "anqari",
    name: "Anqari Ciudadela Club",
    tagline: "La ciudadela campestre del futuro",
    status: "En desarrollo",
    statusDetail: "Entrega 2029",
    delivery: "Entrega proyectada para 2029",
    lotSize: "Desde 200 m²",
    image: "/images/anqari-1.png",
    imageAlt:
      "Render arquitectónico del masterplan de Anqari Ciudadela Club con lotes, avenidas arboladas y club central",
    description:
      "Nuestro proyecto más ambicioso: una ciudadela club con lotes amplios, avenidas arboladas, club central, piscinas y áreas comunes. Reserva hoy con precios de preventa y asegura tu lote en la comunidad campestre más completa.",
    highlights: [
      "Entrega proyectada para 2029",
      "Club central con piscinas y áreas deportivas",
      "Avenidas arboladas y parques comunes",
      "Precios de preventa por tiempo limitado",
    ],
    featured: false,
  },
]
