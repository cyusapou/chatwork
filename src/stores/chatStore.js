import { defineStore } from 'pinia'
import { reactive } from 'vue'
import { useAuthStore } from './authStore'

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: reactive({}),
    activeUserId: null,
    unreadCounts: reactive({}),
    typingUsers: reactive(new Set())
  }),

  getters: {
    activeConversation: (state) => {
      return state.activeUserId ? state.conversations[state.activeUserId] || [] : []
    },
    unreadCount: (state) => (userId) => {
      return state.unreadCounts[userId] || 0
    },
    isTyping: (state) => (userId) => {
      return state.typingUsers.has(userId)
    },
    lastMessage: (state) => (userId) => {
      const messages = state.conversations[userId] || []
      return messages[messages.length - 1] || null
    }
  },

  actions: {
    sendMessage(toId, text) {
      const authStore = useAuthStore()
      if (!authStore.currentUser) return

      if (!this.conversations[toId]) {
        this.conversations[toId] = []
      }

      const message = {
        id: Date.now(),
        text,
        fromId: authStore.currentUser.id,
        toId,
        timestamp: new Date(),
        status: 'sent'
      }

      this.conversations[toId].push(message)
      return message
    },

    receiveMessage(fromId, text) {
      if (!this.conversations[fromId]) {
        this.conversations[fromId] = []
      }

      const message = {
        id: Date.now(),
        text,
        fromId,
        toId: null,
        timestamp: new Date(),
        status: 'received'
      }

      this.conversations[fromId].push(message)
      
      if (this.activeUserId !== fromId) {
        this.unreadCounts[fromId] = (this.unreadCounts[fromId] || 0) + 1
      }

      return message
    },

    markAsRead(userId) {
      this.unreadCounts[userId] = 0
      
      const messages = this.conversations[userId] || []
      messages.forEach(message => {
        if (message.status === 'sent') {
          message.status = 'read'
        }
      })
    },

    setTyping(userId, isTyping) {
      if (isTyping) {
        this.typingUsers.add(userId)
      } else {
        this.typingUsers.delete(userId)
      }
    },

    setActiveConversation(userId) {
      this.activeUserId = userId
      this.markAsRead(userId)
    },

    getConversation(userId) {
      return this.conversations[userId] || []
    }
  }
})
