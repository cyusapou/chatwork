import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'

const PRESET_USERS = [
  { id: 1, email: 'akima@dev.rw',  password: 'pass123', name: 'Akima Dev' },
  { id: 2, email: 'claude@dev.rw', password: 'pass123', name: 'Claude Kigali' },
  { id: 3, email: 'docks@dev.rw',  password: 'pass123', name: 'DOCKS Corp' },
]

export const useAuthStore = defineStore('auth', {
  state: () => ({
    currentUser: useLocalStorage('kc_user', null),
    isAuthenticated: false,
    users: [...PRESET_USERS]
  }),

  getters: {
    user: (state) => state.currentUser,
    isLoggedIn: (state) => state.isAuthenticated && !!state.currentUser
  },

  actions: {
    login(email, password) {
      const user = this.users.find(u => u.email === email && u.password === password)
      if (user) {
        this.currentUser = { id: user.id, name: user.name, email: user.email }
        this.isAuthenticated = true
        return true
      }
      return false
    },

    register(name, email, password) {
      const existingUser = this.users.find(u => u.email === email)
      if (existingUser) {
        return false
      }
      
      const newUser = {
        id: Date.now(),
        name,
        email,
        password
      }
      
      this.users.push(newUser)
      this.currentUser = { id: newUser.id, name: newUser.name, email: newUser.email }
      this.isAuthenticated = true
      return true
    },

    logout() {
      this.currentUser = null
      this.isAuthenticated = false
    }
  }
})
