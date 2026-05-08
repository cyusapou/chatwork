import { defineStore } from 'pinia'
import { reactive } from 'vue'
import { users } from '@/data/users'

export const useUserStore = defineStore('users', {
  state: () => ({
    users: [...users],
    onlineStatuses: reactive({})
  }),

  getters: {
    getUserById: (state) => (id) => {
      return state.users.find(user => user.id === id)
    },
    isUserOnline: (state) => (id) => {
      return state.onlineStatuses[id] === true
    },
    onlineUsers: (state) => {
      return state.users.filter(user => state.onlineStatuses[user.id] === true)
    }
  },

  actions: {
    initializeStatuses() {
      this.users.forEach(user => {
        this.onlineStatuses[user.id] = user.status === 'online'
      })
    },

    toggleOnlineStatus(id) {
      if (this.onlineStatuses.hasOwnProperty(id)) {
        this.onlineStatuses[id] = !this.onlineStatuses[id]
      }
    },

    setOnlineStatus(id, isOnline) {
      this.onlineStatuses[id] = isOnline
    },

    getRandomUserIds(count = 1, excludeId = null) {
      const availableUsers = this.users.filter(user => user.id !== excludeId)
      const shuffled = [...availableUsers].sort(() => 0.5 - Math.random())
      return shuffled.slice(0, count).map(user => user.id)
    }
  }
})
