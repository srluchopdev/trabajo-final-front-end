# Mission Tracker — Documentación técnica

**Trabajo Práctico Final — Programación Front-End**
Tecnicatura Superior en Desarrollo de Software Full Stack — ITS Cipolletti

---

## 1. Objetivo

Desarrollar una Single-Page Application que integre los contenidos de la cursada (Vue 3 con Composition API, TypeScript, Vue Router, Pinia y Tailwind CSS) consumiendo una API pública. La aplicación muestra lanzamientos espaciales pasados y próximos de todas las agencias del mundo, con búsqueda por nombre, filtros por estado y una vista de detalle por misión.

## 2. API utilizada

**Launch Library 2 (The Space Devs)** — `https://lldev.thespacedevs.com/2.3.0`

API REST pública y de mantenimiento activo, sin necesidad de API key. Cubre lanzamientos de SpaceX, NASA, Roscosmos, CASC, Rocket Lab y otras agencias.

Endpoints consumidos:

- `GET /launches/previous/?limit=50` — últimos 50 lanzamientos.
- `GET /launches/upcoming/?limit=50` — próximos 50 lanzamientos.
- `GET /launches/:id/` — un lanzamiento puntual, usado por la ruta dinámica.

Las dos listas se solicitan en paralelo con `Promise.all`, de modo que el tiempo de carga es el de la petición más lenta y no la suma de ambas.

Se utiliza el endpoint de desarrollo (`lldev`), que The Space Devs ofrece sin límite de peticiones para proyectos en etapa de desarrollo. Para un despliegue en producción alcanza con cambiar la constante `API_BASE` del store al host `ll.thespacedevs.com` (plan gratuito limitado a 15 peticiones por hora).

Durante el desarrollo, la primera versión del proyecto consumía la API comunitaria de SpaceX (`api.spacexdata.com`). Ese proyecto fue archivado por sus mantenedores y presenta actualmente baja disponibilidad y problemas de CORS, por lo que se migró a Launch Library 2. La migración requirió modificar únicamente el archivo de tipos (`types/launch.ts`) y el store de Pinia; los componentes y las vistas quedaron prácticamente sin cambios, lo que valida la decisión de centralizar el acceso a datos en el store y mantener los componentes desacoplados de la fuente de datos.

## 3. Arquitectura

### 3.1 Estado global con Pinia

Las vistas Home y Lanzamientos necesitan los mismos datos, por lo que el fetch se centraliza en un store de Pinia (`stores/lanzamientosStore.ts`) y se ejecuta una sola vez: si los lanzamientos ya están en memoria, la acción retorna sin repetir la petición. Las estadísticas de la portada (`totalExitosas`, `totalFallidas`, `totalProximas`) se calculan con getters, que se recomputan automáticamente cuando cambia el state.

### 3.2 Ruta dinámica y deep linking

La vista de detalle (`/lanzamientos/:id`) obtiene el parámetro de la URL con `useRoute()` y resuelve el dato en dos niveles: primero busca el lanzamiento en el state (caso navegación desde el listado) y, si no está, lo solicita a la API con `GET /launches/:id/`. Esto permite que la ruta funcione también cuando el usuario ingresa directamente por URL.

### 3.3 Componentes desacoplados

Los componentes no conocen la API ni el estado global. `TarjetaLanzamiento` solo recibe datos por props; `BarraBusqueda` y `FiltroEstado` comunican los cambios al padre mediante eventos declarados con `defineEmits`. Toda la lógica de aplicación vive en la vista padre (`LanzamientosView`) y en el store, siguiendo el principio de responsabilidad única visto en la cursada.

### 3.4 Manejo de estados de la interfaz

El listado renderiza condicionalmente cuatro estados con `v-if / v-else-if / v-else`: carga, error de red, resultado vacío y lista de resultados. El estado de cada misión se deriva del campo `status.abbrev` de la API (`Success`, `Failure`, `Go`, `TBD`, etc.), tipado con la interface `EstadoAPI`.

### 3.5 Tipado

Además de interfaces para los recursos de la API, se define el type alias `EstadoFiltro` (unión de literales) para restringir los valores posibles del filtro, y la interface genérica `RespuestaPaginada<T>` que modela la envoltura de paginación común a todos los recursos de Launch Library 2 (`count`, `next`, `previous`, `results`).

### 3.6 Enrutamiento

Las rutas se configuran en `src/routes.ts` con `createRouter` y `createWebHistory`. Las vistas de listado y detalle se cargan con lazy loading (`component: () => import(...)`), lo que genera chunks de JavaScript separados que el navegador descarga recién al navegar a cada vista.

## 4. Contenidos de la cursada aplicados

| Contenido                              | Ubicación en el código                                                          |
| -------------------------------------- | ------------------------------------------------------------------------------- |
| `<script setup lang="ts">`             | Todos los componentes y vistas                                                   |
| Variables reactivas `ref` y `.value`   | `LanzamientosView.vue`, `BarraBusqueda.vue`, `LanzamientoDetalleView.vue`        |
| Propiedades computadas                 | `lanzamientosFiltrados` (listado); `estado` y `fechaFormateada` (tarjeta)        |
| Type alias de unión de literales       | `EstadoFiltro` en `types/launch.ts`                                              |
| `Record<K, T>`                         | Etiquetas de filtros en `FiltroEstado.vue`                                       |
| Interface genérica                     | `RespuestaPaginada<T>` en `types/launch.ts`                                      |
| `v-for` con `:key`                     | Listado de tarjetas y botones de filtro                                          |
| `v-if / v-else-if / v-else`            | Estados de carga, error, vacío y lista                                           |
| `v-model`                              | Input de búsqueda                                                                |
| `:class` condicional                   | Botones de filtro (activo / inactivo)                                            |
| `v-on` (`@click`, `@input`)            | Filtros y búsqueda                                                               |
| `defineProps` con interface            | `TarjetaLanzamiento.vue`, `FiltroEstado.vue`                                     |
| `defineEmits` tipado                   | `BarraBusqueda.vue`, `FiltroEstado.vue`                                          |
| Vue Router (rutas, vistas, `:id`)      | `routes.ts`, carpeta `views/`, `useRoute()` en el detalle                        |
| `RouterLink` / `RouterView`            | `NavBar.vue`, `TarjetaLanzamiento.vue` / `App.vue`                               |
| Lazy loading de vistas                 | `routes.ts`                                                                      |
| Pinia (state, getters, actions)        | `stores/lanzamientosStore.ts`                                                    |
| JavaScript asíncrono (`Promise.all`)   | Acción `fetchLanzamientos` del store                                             |
| Tailwind CSS v4 con plugin de Vite     | `vite.config.ts`, `assets/main.css`                                              |

## 5. Ejecución

```bash
npm ci
npm run dev
```

La verificación de tipos y el build de producción se ejecutan con `npm run build` (`vue-tsc` + Vite).
