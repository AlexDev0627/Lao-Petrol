import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { ScrollSmoother, ScrollTrigger } from '@/plugins/gsap'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/contacto',
    name: 'Contact',
    component: () => import('@/views/ContactView.vue'),
    meta: { title: 'Contacto - LAO PETROL 13' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    // Si hay un hash (ej. /#servicios), ir a esa sección
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 80 }
    }
    // Siempre arriba al instante (evita savedPosition y conflictos con ScrollSmoother)
    return { top: 0, behavior: 'auto' }
  },
})

router.afterEach((to) => {
  const smoother = ScrollSmoother.get()

  // Si no hay hash, fuerza el scroll a 0 en ScrollSmoother
  if (!to.hash) {
    if (smoother) {
      smoother.scrollTo(0, false)
    } else {
      window.scrollTo(0, 0)
    }
  }

  // Recalcula alturas para las animaciones de la nueva vista
  setTimeout(() => {
    ScrollTrigger.refresh()
  }, 150)
})

export default router