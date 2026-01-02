import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import About from "./pages/About.vue"
import Like from "./pages/Like.vue"
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
   {
    path: '/like',
    name: 'Like',
    component: Like
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
