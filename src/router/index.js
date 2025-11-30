import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView
    },
    {
      path: '/products',
      name: 'products',
      // route level code-splitting
      // this generates a separate chunk (ProductsView.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/ProductsView.vue')
    },
    {
      path: '/products/:id', // Dynamic segment for product ID
      name: 'product-detail',
      component: () => import('../views/ProductDetailView.vue')
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('../views/CheckoutView.vue')
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue')
    },
    {
      path: '/aneis',
      name: 'aneis',
      component: () => import('../views/AneisView.vue')
    },
    {
      path: '/pulseiras',
      name: 'pulseiras',
      component: () => import('../views/PulseirasView.vue')
    },
    {
      path: '/brincos',
      name: 'brincos',
      component: () => import('../views/BrincosView.vue')
    },
    {
      path: '/colares',
      name: 'colares',
      component: () => import('../views/ColaresView.vue')
    },
    {
      path: '/relogios',
      name: 'relogios',
      component: () => import('../views/RelogiosView.vue')
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('../views/CartView.vue')
    }
  ]
})

export default router
