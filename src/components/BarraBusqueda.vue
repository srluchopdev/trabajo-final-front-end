<script setup lang="ts">
// ====================================================================
// Componente hijo: BarraBusqueda
// Responsabilidad: renderizar un input, vincularlo a una variable
// reactiva con v-model y AVISAR al padre cada vez que cambia (emit).
//
// Checklist de emit (igual que en la guia):
// 1. definimos el evento usando defineEmits
// 2. declaramos su nombre y carga util (payload)
// 3. emitimos el evento para que el padre lo escuche
// ====================================================================
import { ref } from 'vue'

// 1 y 2: definimos el evento "cambio-busqueda" cuya carga util es un string
const emit = defineEmits<{
  (e: 'cambio-busqueda', texto: string): void
}>()

// variable reactiva vinculada al input mediante v-model
const textoBusqueda = ref<string>('')

// 3: cada vez que el input cambia, avisamos al padre con el nuevo valor
const avisarCambio = (): void => {
  emit('cambio-busqueda', textoBusqueda.value)
}
</script>

<template>
  <div class="relative w-full">
    <span class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-tele text-xs text-space-300">
      &gt;_
    </span>
    <input
      v-model="textoBusqueda"
      @input="avisarCambio"
      type="text"
      placeholder="Buscar mision por nombre (ej: Starlink)"
      class="w-full rounded-xl border border-space-700 bg-space-800 py-3 pl-12 pr-4 text-sm text-space-100 placeholder-space-300/60 outline-none transition-all focus:border-thrust-400 focus:ring-2 focus:ring-thrust-400/30"
    />
  </div>
</template>
