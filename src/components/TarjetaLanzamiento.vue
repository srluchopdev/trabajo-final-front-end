<script setup lang="ts">
// ====================================================================
// Componente hijo: TarjetaLanzamiento
// Componente "tonto": no conoce el estado global ni la logica de
// negocio, solo recibe un lanzamiento por props y lo renderiza.
// Al hacer click navega a la ruta dinamica /lanzamientos/:id
// ====================================================================
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import type { Lanzamiento } from '../types/launch'

interface Props {
  lanzamiento: Lanzamiento
}

const props = defineProps<Props>()

// propiedad computada: texto y color del estado segun la API
const estado = computed(() => {
  const abbrev = props.lanzamiento.status.abbrev
  if (abbrev === 'Success')
    return { texto: 'EXITO', clases: 'text-thrust-400 border-thrust-400/40' }
  if (abbrev === 'Failure' || abbrev === 'Partial Failure')
    return { texto: 'FALLO', clases: 'text-abort-400 border-abort-400/40' }
  if (['Go', 'TBC', 'TBD', 'In Flight'].includes(abbrev))
    return { texto: 'PROXIMA', clases: 'text-space-300 border-space-300/40' }
  return { texto: abbrev.toUpperCase(), clases: 'text-space-300 border-space-300/40' }
})

// propiedad computada: fecha formateada en español
const fechaFormateada = computed(() =>
  new Date(props.lanzamiento.net).toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }),
)
</script>

<template>
  <RouterLink
    :to="`/lanzamientos/${lanzamiento.id}`"
    class="group flex items-center gap-4 rounded-2xl border border-space-700 bg-space-800 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-thrust-400/50"
  >
    <!-- foto de la mision (v-if / v-else para el caso sin imagen) -->
    <img
      v-if="lanzamiento.image"
      :src="lanzamiento.image.thumbnail_url"
      :alt="`Imagen de la mision ${lanzamiento.name}`"
      class="h-16 w-16 shrink-0 rounded-xl object-cover"
      loading="lazy"
    />
    <div
      v-else
      class="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-dashed border-space-700 font-tele text-[10px] text-space-300"
    >
      S/I
    </div>

    <div class="min-w-0 flex-1">
      <p class="truncate font-tele text-[10px] tracking-[0.2em] text-space-300 uppercase">
        {{ lanzamiento.launch_service_provider.abbrev ?? lanzamiento.launch_service_provider.name }}
        · {{ lanzamiento.rocket.configuration.name }}
      </p>
      <h3 class="truncate font-bold text-space-100 group-hover:text-thrust-400">
        {{ lanzamiento.name }}
      </h3>
      <p class="font-tele text-xs text-space-300">
        {{ fechaFormateada }} · {{ lanzamiento.pad.location.name }}
      </p>
    </div>

    <span
      :class="['shrink-0 rounded-full border px-3 py-1 font-tele text-[10px] tracking-widest', estado.clases]"
    >
      {{ estado.texto }}
    </span>
  </RouterLink>
</template>
