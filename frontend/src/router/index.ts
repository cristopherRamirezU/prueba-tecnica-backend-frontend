import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import RecordsView from '../views/RecordsView.vue'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/login', component: LoginView },
  { path: '/', redirect: '/records' },
  {
    path: '/records',
    component: RecordsView,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    console.log('⛔ Bloqueado por guard, no hay token')
    return '/login'
  }

  if (to.path === '/login' && auth.isAuthenticated) {
    console.log('✅ Ya estás logueado, redirigiendo a /records')
    return '/records'
  }
})

export default router
