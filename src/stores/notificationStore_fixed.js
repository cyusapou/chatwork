import { defineStore } from 'pinia'

export const useNotificationStore = defineStore('notifications', {
  state: () => ({
    notificationPermission: 'default'
  }),

  actions: {
    async requestPermission() {
      if ('Notification' in window) {
        this.notificationPermission = await Notification.requestPermission()
      } else {
        this.notificationPermission = 'denied'
      }
      return this.notificationPermission
    },

    sendNotification({ title, body, tag = null, icon = null }) {
      // Only send push notification if user is not focused on window
      if (document.hidden && this.notificationPermission === 'granted') {
        try {
          new Notification(title, {
            body,
            icon: icon || '/favicon.ico',
            badge: icon || '/favicon.ico',
            tag: tag || title // Use tag to group notifications
          })
        } catch (error) {
          console.error('Failed to send notification:', error)
        }
      }
    },

    // Legacy method for backward compatibility (no-op)
    addToast({ title, body, type = 'info', icon = null } = {}) {
      this.sendNotification({ title, body, icon })
      return { id: Date.now(), title, body, type }
    },

    removeToast(id) {
      // Legacy method - no-op
    },

    clearAllToasts() {
      // Legacy method - no-op
    }
  }
})

