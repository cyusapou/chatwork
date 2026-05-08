import { defineStore } from 'pinia'
import { useLocalStorage } from '@vueuse/core'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    isDark: useLocalStorage('kc_theme', false)
  }),

  getters: {
    currentTheme: (state) => state.isDark ? 'dark' : 'light'
  },

  actions: {
    toggleTheme() {
      this.isDark = !this.isDark
      this.applyTheme()
    },

    setTheme(theme) {
      this.isDark = theme === 'dark'
      this.applyTheme()
    },

    applyTheme() {
      const theme = this.isDark ? 'dark' : 'light'
      document.documentElement.setAttribute('data-theme', theme)
    },

    initializeTheme() {
      this.applyTheme()
    }
  }
})
