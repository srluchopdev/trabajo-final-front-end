# Mission Tracker 🚀

Trabajo Práctico Final — **Programación Front-End** — ITS Cipolletti
SPA que consume la **API pública Launch Library 2** de The Space Devs (`https://lldev.thespacedevs.com/2.3.0`) para mostrar lanzamientos espaciales pasados y próximos de todas las agencias del mundo, con búsqueda, filtros y vista de detalle por misión.

## Stack

- **Vue 3** (Composition API + `<script setup>`)
- **TypeScript** (interfaces, type alias, `Record<K,T>`)
- **Vite**
- **Vue Router** (rutas estáticas + ruta dinámica `/lanzamientos/:id`)
- **Pinia** (store con state / getters / actions)
- **Tailwind CSS v4** (plugin `@tailwindcss/vite`)

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrir `http://localhost:5173/`

Para verificar tipos y generar build de producción:

```bash
npm run build
```

## Rutas de la aplicación

| Ruta                  | Vista                        | Descripción                                  |
| --------------------- | ---------------------------- | -------------------------------------------- |
| `/`                   | `HomeView.vue`               | Portada + estadísticas (getters de Pinia)    |
| `/lanzamientos`       | `LanzamientosView.vue`       | Listado con búsqueda y filtros               |
| `/lanzamientos/:id`   | `LanzamientoDetalleView.vue` | Detalle de la misión + datos del cohete      |

## Estructura

```
src/
├── assets/main.css          # Tailwind + tokens de diseño
├── components/              # componentes "tontos" (props / emits)
│   ├── NavBar.vue
│   ├── BarraBusqueda.vue    # emit: cambio-busqueda
│   ├── FiltroEstado.vue     # props + emit: cambio-filtro
│   └── TarjetaLanzamiento.vue  # props: lanzamiento
├── stores/
│   └── lanzamientosStore.ts # Pinia: Promise.all a la API + cache
├── types/
│   └── launch.ts            # interfaces + type alias
├── views/                   # componentes de ruta
│   ├── HomeView.vue
│   ├── LanzamientosView.vue
│   └── LanzamientoDetalleView.vue
├── routes.ts                # configuración de Vue Router
├── App.vue                  # NavBar + <RouterView>
└── main.ts                  # createApp + use(pinia) + use(router)
```
