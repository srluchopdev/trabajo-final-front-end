<script setup lang="ts">
// Barra de navegacion: usa RouterLink en lugar de <a> para navegar
// entre vistas sin recargar la pagina (comportamiento SPA).
import { RouterLink } from 'vue-router'
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-space-700 bg-space-900/90 backdrop-blur">
    <nav class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
      <RouterLink to="/" class="flex items-baseline gap-2">
        <span class="font-tele text-xs tracking-[0.3em] text-thrust-400">MISSION</span>
        <span class="text-lg font-bold tracking-tight text-space-100">TRACKER</span>
      </RouterLink>

      <div class="flex items-center gap-6 text-sm">
        <RouterLink
          to="/"
          class="text-space-300 transition-colors hover:text-space-100"
          active-class="text-thrust-400"
          >Inicio</RouterLink
        >
        <RouterLink
          to="/lanzamientos"
          class="text-space-300 transition-colors hover:text-space-100"
          active-class="text-thrust-400"
          >Lanzamientos</RouterLink
        >
      </div>
    </nav>
  </header>
</template>
