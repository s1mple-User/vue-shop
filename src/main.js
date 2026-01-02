import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import router from './router';
import AOS from 'aos'
import 'aos/dist/aos.css'
import { createPinia } from 'pinia'

AOS.init({
  duration: 800,
  once: true,
})

const app = createApp(App)
app.use(createPinia()).use(router)
app.mount('#app');
