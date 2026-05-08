import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import ChatView from '@/views/ChatView.vue'

const routes = [
  { 
    path: '/',         
    redirect: '/chat' 
  },
  { 
    path: '/login',    
    component: LoginView, 
    meta: { guest: true } 
  },
  { 
    path: '/register', 
    component: RegisterView, 
    meta: { guest: true } 
  },
  { 
    path: '/chat',     
    component: ChatView, 
    meta: { requiresAuth: true } 
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if (to.meta.guest && authStore.isAuthenticated) {
    next('/chat')
  } else {
    next()
  }
})

export default router
