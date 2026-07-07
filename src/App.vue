<script setup lang="ts">
// App.vue es solo un contenedor: aloja la barra de navegacion y el
// <RouterView>, que renderiza dinamicamente la vista de la ruta actual.
import NavBar from './components/NavBar.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen">
    <NavBar />
    <main>
      <RouterView />
    </main>
    <footer class="border-t border-space-700 py-6 text-center font-tele text-[10px] tracking-[0.25em] text-space-300">
      TP FINAL · PROGRAMACION FRONT-END · ITS CIPOLLETTI · DATOS: LAUNCH LIBRARY 2 (THE SPACE DEVS)
    </footer>
  </div>
</template>
