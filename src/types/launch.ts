// ====================================================================
// Modelos de datos (TypeScript)
// Definimos con interfaces y type alias la forma de los datos que
// devuelve la API publica Launch Library 2 de The Space Devs
// (https://thespacedevs.com/llapi). Solo tipamos los campos que la
// aplicacion realmente usa.
// ====================================================================

// La API devuelve las listas PAGINADAS con esta estructura.
// Usamos una interface GENERICA <T>: sirve para paginar cualquier recurso.
export interface RespuestaPaginada<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

// Estado del lanzamiento segun la API (Success, Failure, Go, TBD, etc.)
export interface EstadoAPI {
  id: number
  name: string
  abbrev: string
  description: string
}

export interface Lanzamiento {
  id: string // uuid
  name: string
  status: EstadoAPI
  net: string // fecha/hora del lanzamiento (No Earlier Than) en ISO
  image: {
    image_url: string
    thumbnail_url: string
  } | null
  failreason: string
  launch_service_provider: {
    name: string
    abbrev: string | null
    type: { name: string } | null
  }
  rocket: {
    configuration: {
      name: string
      full_name: string
    }
  }
  mission: {
    name: string
    type: string
    description: string
    orbit: { name: string; abbrev: string } | null
  } | null
  pad: {
    name: string
    map_url: string | null
    wiki_url: string | null
    location: {
      name: string
    }
  }
}

// Type Alias (igual que "DiaLaboral" en la guia): esta variable solo
// puede tomar uno de estos cuatro valores, ni uno mas.
export type EstadoFiltro = 'todos' | 'exitosos' | 'fallidos' | 'proximos'
