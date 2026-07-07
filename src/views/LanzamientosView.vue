<script setup lang="ts">
// ====================================================================
// Vista: Lanzamientos ("/lanzamientos")
// Esta vista es el "padre": aloja los componentes hijos, escucha sus
// eventos (emit) y efectua la logica de aplicacion:
//   - pide los datos a la API a traves del store de Pinia
//   - filtra la lista con una propiedad computada
// ====================================================================
import { ref, computed, onMounted } from 'vue'
import { useLanzamientosStore } from '../stores/lanzamientosStore'
import BarraBusqueda from '../components/BarraBusqueda.vue'
import FiltroEstado from '../components/FiltroEstado.vue'
import TarjetaLanzamiento from '../components/TarjetaLanzamiento.vue'
import type { EstadoFiltro } from '../types/launch'

const store = useLanzamientosStore()

// variables reactivas que cambian con la interaccion del usuario
const textoBusqueda = ref<string>('')
const filtroActivo = ref<EstadoFiltro>('todos')

// 4 (checklist emit): escuchamos los eventos de los hijos y ejecutamos
// funciones que actualizan las variables reactivas del padre
const actualizarBusqueda = (texto: string): void => {
  textoBusqueda.value = texto
}
const actualizarFiltro = (filtro: EstadoFiltro): void => {
  filtroActivo.value = filtro
}

// Propiedad computada: se recalcula automaticamente cada vez que
// cambian sus dependencias (la lista, la busqueda o el filtro).
const lanzamientosFiltrados = computed(() => {
  let resultado = store.lanzamientos

  // filtro por estado (segun status.abbrev que informa la API)
  if (filtroActivo.value === 'exitosos') {
    resultado = resultado.filter((l) => l.status.abbrev === 'Success')
  } else if (filtroActivo.value === 'fallidos') {
    resultado = resultado.filter(
      (l) => l.status.abbrev === 'Failure' || l.status.abbrev === 'Partial Failure',
    )
  } else if (filtroActivo.value === 'proximos') {
    resultado = resultado.filter((l) =>
      ['Go', 'TBC', 'TBD', 'In Flight'].includes(l.status.abbrev),
    )
  }

  // filtro por texto de busqueda (insensible a mayusculas)
  const texto = textoBusqueda.value.trim().toLowerCase()
  if (texto.length > 0) {
    resultado = resultado.filter((l) => l.name.toLowerCase().includes(texto))
  }

  return resultado
})

onMounted(() => {
  store.fetchLanzamientos()
})
</script>

<template>
  <section class="mx-auto max-w-5xl px-6 py-10">
    <h1 class="text-3xl font-bold tracking-tight">Lanzamientos</h1>
    <p class="mt-1 font-tele text-xs tracking-[0.25em] text-space-300">
      {{ lanzamientosFiltrados.length }} MISIONES EN PANTALLA
    </p>

    <!-- componentes hijos: el padre escucha sus eventos -->
    <div class="mt-6 flex flex-col gap-4">
      <BarraBusqueda @cambio-busqueda="actualizarBusqueda" />
      <FiltroEstado :filtro-activo="filtroActivo" @cambio-filtro="actualizarFiltro" />
    </div>

    <!-- v-if / v-else-if / v-else: renderizado condicional segun el estado -->
    <div v-if="store.cargando" class="mt-16 text-center">
      <p class="font-tele text-sm tracking-[0.3em] text-thrust-400">CARGANDO TELEMETRIA...</p>
    </div>

    <div v-else-if="store.error" class="mt-16 rounded-2xl border border-abort-500/40 bg-abort-500/10 p-6 text-center">
      <p class="font-bold text-abort-400">No pudimos contactar a la API</p>
      <p class="mt-1 text-sm text-space-300">{{ store.error }}</p>
    </div>

    <div v-else-if="lanzamientosFiltrados.length === 0" class="mt-16 text-center text-space-300">
      <p>Ninguna mision coincide con la busqueda. Proba con otro nombre u otro filtro.</p>
    </div>

    <!-- v-for con :key para renderizar la lista -->
    <div v-else class="mt-8 grid gap-3">
      <TarjetaLanzamiento
        v-for="lanzamiento in lanzamientosFiltrados"
        :key="lanzamiento.id"
        :lanzamiento="lanzamiento"
      />
    </div>
  </section>
</template>
