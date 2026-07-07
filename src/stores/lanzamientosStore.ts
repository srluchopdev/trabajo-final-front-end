// ====================================================================
// Store de Pinia: estado global de la aplicacion
// Centraliza el consumo de la API publica Launch Library 2
// (The Space Devs) para que cualquier vista o componente acceda a los
// mismos datos sin repetir peticiones fetch.
//
// Estructura clasica de un store de Pinia:
//   - state:   las variables reactivas globales
//   - getters: valores calculados a partir del state (como computed)
//   - actions: funciones que modifican el state (aca hacemos los fetch)
//
// NOTA sobre la URL base: usamos el endpoint de DESARROLLO (lldev) que
// The Space Devs ofrece sin limite de peticiones para proyectos en
// desarrollo. Para produccion basta cambiar "lldev" por "ll"
// (limitado a 15 peticiones/hora en el plan gratuito).
// ====================================================================
import { defineStore } from 'pinia'
import type { Lanzamiento, RespuestaPaginada } from '../types/launch'

const API_BASE = 'https://lldev.thespacedevs.com/2.3.0'

// funcion auxiliar: pide una lista paginada y devuelve solo los resultados
async function pedirLista(url: string): Promise<Lanzamiento[]> {
  const respuesta = await fetch(url)
  if (!respuesta.ok) {
    throw new Error(`La API respondio con estado ${respuesta.status}`)
  }
  const datos: RespuestaPaginada<Lanzamiento> = await respuesta.json()
  return datos.results
}

export const useLanzamientosStore = defineStore('lanzamientos', {
  // ---------------- STATE ----------------
  state: () => ({
    lanzamientos: [] as Lanzamiento[],
    cargando: false,
    error: null as string | null,
  }),

  // ---------------- GETTERS ----------------
  getters: {
    totalMisiones: (state) => state.lanzamientos.length,
    totalExitosas: (state) =>
      state.lanzamientos.filter((l) => l.status.abbrev === 'Success').length,
    totalFallidas: (state) =>
      state.lanzamientos.filter(
        (l) => l.status.abbrev === 'Failure' || l.status.abbrev === 'Partial Failure',
      ).length,
    totalProximas: (state) =>
      state.lanzamientos.filter((l) =>
        ['Go', 'TBC', 'TBD', 'In Flight'].includes(l.status.abbrev),
      ).length,
  },

  // ---------------- ACTIONS ----------------
  actions: {
    // Trae los ultimos 50 lanzamientos pasados Y los proximos 50, en
    // PARALELO con Promise.all (mas rapido que dos await consecutivos).
    // Si ya estan en memoria no vuelve a pedirlos (cache simple).
    async fetchLanzamientos() {
      if (this.lanzamientos.length > 0) return

      this.cargando = true
      this.error = null
      try {
        const [pasados, proximos] = await Promise.all([
          pedirLista(`${API_BASE}/launches/previous/?limit=50`),
          pedirLista(`${API_BASE}/launches/upcoming/?limit=50`),
        ])
        // proximos ordenados del mas cercano al mas lejano;
        // pasados ya vienen del mas reciente al mas antiguo
        this.lanzamientos = [...proximos, ...pasados]
      } catch (e) {
        this.error =
          e instanceof Error ? e.message : 'Error desconocido al consultar la API'
      } finally {
        this.cargando = false
      }
    },

    // Devuelve un lanzamiento puntual. Primero busca en el state
    // (si ya cargamos la lista) y si no lo encuentra lo pide a la API.
    // Esto permite que la ruta dinamica funcione aunque el usuario
    // entre directo por URL (deep link) sin pasar por el listado.
    async obtenerLanzamiento(id: string): Promise<Lanzamiento | null> {
      const enMemoria = this.lanzamientos.find((l) => l.id === id)
      if (enMemoria) return enMemoria

      try {
        const respuesta = await fetch(`${API_BASE}/launches/${id}/`)
        if (!respuesta.ok) return null
        return (await respuesta.json()) as Lanzamiento
      } catch {
        return null
      }
    },
  },
})
