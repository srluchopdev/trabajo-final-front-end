<script setup lang="ts">
// ====================================================================
// Componente hijo: FiltroEstado
// Recibe por PROPS cual es el filtro activo (comunicacion padre -> hijo)
// y EMITE un evento cuando el usuario elige otro (comunicacion hijo -> padre).
// ====================================================================
import type { EstadoFiltro } from '../types/launch'

// 1: definimos que propiedades recibira el componente usando una interface
interface Props {
  filtroActivo: EstadoFiltro
}

// 2: llamamos a defineProps iniciandolo como una variable
const props = defineProps<Props>()

// definimos el evento que avisa al padre el filtro elegido
const emit = defineEmits<{
  (e: 'cambio-filtro', filtro: EstadoFiltro): void
}>()

// Record<K, T> (igual que el cronograma de la guia): mapeamos cada
// valor posible del filtro a la etiqueta que se muestra en pantalla.
const etiquetas: Record<EstadoFiltro, string> = {
  todos: 'Todas',
  exitosos: 'Exitosas',
  fallidos: 'Fallidas',
  proximos: 'Proximas',
}

// lista de filtros derivada de las claves del Record
const filtros = Object.keys(etiquetas) as EstadoFiltro[]

const seleccionar = (filtro: EstadoFiltro): void => {
  emit('cambio-filtro', filtro)
}
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <!-- v-for para iterar la lista de filtros, :key obligatoria -->
    <button
      v-for="filtro in filtros"
      :key="filtro"
      @click="seleccionar(filtro)"
      :class="[
        'rounded-full px-5 py-2 font-tele text-xs uppercase tracking-wider transition-all duration-200',
        props.filtroActivo === filtro
          ? 'bg-thrust-500 text-space-950 shadow-lg shadow-thrust-500/20'
          : 'border border-space-700 bg-space-800 text-space-300 hover:border-thrust-400/50 hover:text-space-100',
      ]"
    >
      {{ etiquetas[filtro] }}
    </button>
  </div>
</template>
