<script setup lang="ts">
// ====================================================================
// Vista: Detalle de lanzamiento ("/lanzamientos/:id")
// Ruta DINAMICA: leemos el parametro :id de la URL con useRoute()
// y pedimos ese lanzamiento puntual a traves del store.
// ====================================================================
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useLanzamientosStore } from '../stores/lanzamientosStore'
import type { Lanzamiento } from '../types/launch'

const route = useRoute()
const store = useLanzamientosStore()

const lanzamiento = ref<Lanzamiento | null>(null)
const cargando = ref<boolean>(true)

const fechaFormateada = computed(() => {
  if (!lanzamiento.value) return ''
  return new Date(lanzamiento.value.net).toLocaleDateString('es-AR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
})

// computed que traduce el estado de la API a nuestro badge
const estado = computed(() => {
  if (!lanzamiento.value) return null
  const abbrev = lanzamiento.value.status.abbrev
  if (abbrev === 'Success')
    return { texto: 'MISION EXITOSA', clases: 'border-thrust-400/40 text-thrust-400' }
  if (abbrev === 'Failure' || abbrev === 'Partial Failure')
    return { texto: 'MISION FALLIDA', clases: 'border-abort-400/40 text-abort-400' }
  return {
    texto: lanzamiento.value.status.name.toUpperCase(),
    clases: 'border-space-300/40 text-space-300',
  }
})

onMounted(async () => {
  // el parametro de la ruta llega como string
  const id = route.params.id as string
  lanzamiento.value = await store.obtenerLanzamiento(id)
  cargando.value = false
})
</script>

<template>
  <section class="mx-auto max-w-3xl px-6 py-10">
    <RouterLink
      to="/lanzamientos"
      class="font-tele text-xs tracking-widest text-space-300 transition-colors hover:text-thrust-400"
    >
      ← VOLVER AL LISTADO
    </RouterLink>

    <div v-if="cargando" class="mt-16 text-center">
      <p class="font-tele text-sm tracking-[0.3em] text-thrust-400">CARGANDO MISION...</p>
    </div>

    <div v-else-if="!lanzamiento" class="mt-16 text-center text-space-300">
      <p class="font-bold text-abort-400">Mision no encontrada</p>
      <p class="mt-1 text-sm">El id de la URL no corresponde a ningun lanzamiento.</p>
    </div>

    <article v-else class="mt-8">
      <img
        v-if="lanzamiento.image"
        :src="lanzamiento.image.image_url"
        :alt="`Imagen de la mision ${lanzamiento.name}`"
        class="h-64 w-full rounded-2xl border border-space-700 object-cover"
      />

      <div class="mt-6">
        <p class="font-tele text-xs tracking-[0.3em] text-space-300 uppercase">
          {{ lanzamiento.launch_service_provider.name }}
        </p>
        <h1 class="mt-1 text-3xl font-bold tracking-tight md:text-4xl">
          {{ lanzamiento.name }}
        </h1>
        <p class="mt-2 font-tele text-sm capitalize text-space-300">{{ fechaFormateada }} hs</p>

        <span
          v-if="estado"
          :class="['mt-3 inline-block rounded-full border px-4 py-1 font-tele text-xs tracking-widest', estado.clases]"
        >
          {{ estado.texto }}
        </span>
      </div>

      <!-- informe de la mision -->
      <div class="mt-8 rounded-2xl border border-space-700 bg-space-800 p-6">
        <h2 class="font-tele text-xs tracking-[0.25em] text-thrust-400">INFORME DE MISION</h2>
        <p v-if="lanzamiento.mission" class="mt-3 leading-relaxed text-space-100">
          {{ lanzamiento.mission.description }}
        </p>
        <p v-else class="mt-3 text-space-300">La API no publico detalles para esta mision.</p>

        <div v-if="lanzamiento.mission" class="mt-4 flex flex-wrap gap-6 font-tele text-sm">
          <p><span class="text-space-300">TIPO </span>{{ lanzamiento.mission.type }}</p>
          <p v-if="lanzamiento.mission.orbit">
            <span class="text-space-300">ORBITA </span>{{ lanzamiento.mission.orbit.name }}
          </p>
        </div>

        <!-- si la mision fallo, mostramos el motivo que informa la API -->
        <div
          v-if="lanzamiento.failreason"
          class="mt-4 rounded-xl border border-abort-500/30 bg-abort-500/10 p-4"
        >
          <p class="font-tele text-[10px] tracking-[0.25em] text-abort-400">CAUSA DEL FALLO</p>
          <p class="mt-2 text-sm text-space-100">{{ lanzamiento.failreason }}</p>
        </div>
      </div>

      <!-- vehiculo y base de lanzamiento -->
      <div class="mt-4 grid gap-4 md:grid-cols-2">
        <div class="rounded-2xl border border-space-700 bg-space-800 p-6">
          <h2 class="font-tele text-xs tracking-[0.25em] text-thrust-400">VEHICULO</h2>
          <p class="mt-3 text-xl font-bold">{{ lanzamiento.rocket.configuration.full_name }}</p>
        </div>
        <div class="rounded-2xl border border-space-700 bg-space-800 p-6">
          <h2 class="font-tele text-xs tracking-[0.25em] text-thrust-400">PLATAFORMA</h2>
          <p class="mt-3 font-bold">{{ lanzamiento.pad.name }}</p>
          <p class="mt-1 text-sm text-space-300">{{ lanzamiento.pad.location.name }}</p>
        </div>
      </div>

      <div class="mt-6 flex gap-4">
        <a
          v-if="lanzamiento.pad.map_url"
          :href="lanzamiento.pad.map_url"
          target="_blank"
          rel="noopener"
          class="rounded-full bg-thrust-500 px-6 py-2 font-tele text-xs tracking-wider text-space-950 transition-colors hover:bg-thrust-400"
          >VER PLATAFORMA EN MAPA</a
        >
        <a
          v-if="lanzamiento.pad.wiki_url"
          :href="lanzamiento.pad.wiki_url"
          target="_blank"
          rel="noopener"
          class="rounded-full border border-space-700 px-6 py-2 font-tele text-xs tracking-wider text-space-300 transition-colors hover:border-thrust-400/50 hover:text-space-100"
          >WIKIPEDIA</a
        >
      </div>
    </article>
  </section>
</template>
