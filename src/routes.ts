// ====================================================================
// Configuracion de rutas (Vue Router)
// 1. Importamos los metodos y tipos necesarios desde vue-router
// 2. Importamos nuestra vista por defecto (HomeView)
// 3. Creamos un array de objetos que representan las rutas
// 4. Creamos y exportamos la instancia router
// ====================================================================
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from './views/HomeView.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/lanzamientos',
    name: 'lanzamientos',
    // lazy loading: la vista se descarga recien cuando el usuario navega a ella
    component: () => import('./views/LanzamientosView.vue'),
  },
  {
    // ruta dinamica: ":id" es un parametro que cambia segun el lanzamiento
    path: '/lanzamientos/:id',
    name: 'lanzamiento-detalle',
    component: () => import('./views/LanzamientoDetalleView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
