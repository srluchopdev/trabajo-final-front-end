<script setup lang="ts">
// ====================================================================
// Vista: Home ("/")
// Presenta la aplicacion y muestra estadisticas globales calculadas
// por los getters del store de Pinia.
// ====================================================================
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useLanzamientosStore } from '../stores/lanzamientosStore'

const store = useLanzamientosStore()

// onMounted: hook del ciclo de vida, se ejecuta cuando el componente
// ya esta montado en el DOM. Es el lugar tipico para pedir datos a una API.
onMounted(() => {
  store.fetchLanzamientos()
})
</script>

<template>
  <section class="mx-auto max-w-5xl px-6 py-16">
    <p class="font-tele text-xs tracking-[0.35em] text-thrust-400">
      TELEMETRIA EN VIVO // LAUNCH LIBRARY 2 · THE SPACE DEVS
    </p>
    <h1 class="mt-4 max-w-2xl text-4xl font-bold leading-tight tracking-tight md:text-5xl">
      Lanzamientos espaciales de
      <span class="text-thrust-400">todas las agencias</span> del mundo
    </h1>
    <p class="mt-4 max-w-xl text-space-300">
      SpaceX, NASA, Roscosmos, Rocket Lab, CASC y mas. Aplicacion SPA
      desarrollada con Vue 3, TypeScript, Vue Router, Pinia y Tailwind CSS que
      consume la API REST publica Launch Library 2 en tiempo real.
    </p>

    <RouterLink
      to="/lanzamientos"
      class="mt-8 inline-block rounded-full bg-thrust-500 px-8 py-3 font-tele text-sm tracking-wider text-space-950 transition-all hover:bg-thrust-400"
    >
      VER LANZAMIENTOS →
    </RouterLink>

    <!-- panel de estadisticas alimentado por los getters de Pinia -->
    <div v-if="!store.cargando && store.totalMisiones > 0" class="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
      <div class="rounded-2xl border border-space-700 bg-space-800 p-6">
        <p class="font-tele text-3xl font-semibold text-space-100">{{ store.totalMisiones }}</p>
        <p class="mt-1 font-tele text-[10px] tracking-[0.2em] text-space-300">MISIONES</p>
      </div>
      <div class="rounded-2xl border border-space-700 bg-space-800 p-6">
        <p class="font-tele text-3xl font-semibold text-thrust-400">{{ store.totalExitosas }}</p>
        <p class="mt-1 font-tele text-[10px] tracking-[0.2em] text-space-300">EXITOSAS</p>
      </div>
      <div class="rounded-2xl border border-space-700 bg-space-800 p-6">
        <p class="font-tele text-3xl font-semibold text-abort-400">{{ store.totalFallidas }}</p>
        <p class="mt-1 font-tele text-[10px] tracking-[0.2em] text-space-300">FALLIDAS</p>
      </div>
      <div class="rounded-2xl border border-space-700 bg-space-800 p-6">
        <p class="font-tele text-3xl font-semibold text-space-100">{{ store.totalProximas }}</p>
        <p class="mt-1 font-tele text-[10px] tracking-[0.2em] text-space-300">PROXIMAS</p>
      </div>
    </div>
  </section>
</template>
