import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './routes'
import App from './App.vue'

const app = createApp(App)

app.use(createPinia()) // registramos Pinia (estado global)
app.use(router) // registramos Vue Router (navegacion SPA)

app.mount('#app')
